// The Visual Studio Code window on the home page. A scripted look-alike: nothing connects to an org.
(()=>{'use strict';
const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const FILES=[
{dir:'',name:'README.md',view:'readme',code:`# Quote to approval
A sample project: a discount needs approval, the approved quote goes to the ERP.
Made-up data. Nothing here runs against a real org.`},
{dir:'classes',name:'QuoteApprovalService.cls',code:`/**
 * @description Approves a quote and resends a failed one. The trigger
 *              publishes the approval event.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuoteApprovalService {
    @AuraEnabled
    public static void approve(Id quoteId) {
        if (!FeatureManagement.checkPermission('Approve_Quotes')) {
            throw new AuraHandledException('You cannot approve quotes.');
        }
        try {
            update as user new Quote(Id = quoteId, Status = 'Approved');
        } catch (DmlException e) {
            throw new AuraHandledException('The quote could not be approved.');
        }
    }

    /** Sends a quote to the ERP again after every attempt failed. */
    @AuraEnabled
    public static void retry(Id quoteId) {
        if (!FeatureManagement.checkPermission('Approve_Quotes')) {
            throw new AuraHandledException('You cannot resend quotes.');
        }
        // Record access first; the status fields are read in system mode.
        QuoteSelector.forReview(quoteId);
        Quote q = QuoteSelector.tracking(quoteId);
        if (q.Status != QuoteDomain.STATUS_APPROVED || q.ERP_Status__c != 'Failed') {
            throw new AuraHandledException('There is nothing to resend.');
        }
        update as system new Quote(Id = quoteId, ERP_Status__c = 'Pending');
        QuoteBulkHandler.publish(new List<Quote>{ q });
    }
}`},
{dir:'classes',name:'QuoteReviewController.cls',code:`/**
 * @description Everything the review panel shows about one quote.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-26
 */
public with sharing class QuoteReviewController {
    private static final Set<String> CLOSED = new Set<String>{
        'Approved', 'Rejected', 'Denied', 'Accepted'
    };

    public class Step {
        @AuraEnabled public String label;
        @AuraEnabled public String state;
        @AuraEnabled public String words;
        Step(String label, String state, String words) {
            this.label = label;
            this.state = state;
            this.words = words;
        }
    }

    public class Review {
        @AuraEnabled public String quoteNumber;
        @AuraEnabled public String accountName;
        @AuraEnabled public String email;
        @AuraEnabled public Decimal total;
        @AuraEnabled public Decimal discount;
        @AuraEnabled public Decimal discountLimit;
        @AuraEnabled public Boolean overLimit;
        @AuraEnabled public Boolean canApprove;
        @AuraEnabled public Boolean canSend;
        @AuraEnabled public Boolean canRetry;
        @AuraEnabled public Boolean sending;
        @AuraEnabled public Boolean failed;
        @AuraEnabled public String errorMessage;
        @AuraEnabled public Id errorLogId;
        @AuraEnabled public List<Step> steps;
    }

    @AuraEnabled(cacheable=true)
    public static Review getReview(Id quoteId) {
        Quote q = QuoteSelector.forReview(quoteId);
        Quote sent = QuoteSelector.tracking(quoteId);
        Boolean approver = FeatureManagement.checkPermission('Approve_Quotes');
        Boolean approved = q.Status == QuoteDomain.STATUS_APPROVED;

        Review view = new Review();
        view.quoteNumber = q.QuoteNumber;
        view.accountName = q.Opportunity?.Account?.Name;
        view.email = q.Email;
        view.total = q.GrandTotal;
        view.discount = q.Discount ?? 0;
        view.discountLimit = QuoteConfig.discountLimit();
        view.overLimit = view.discount > view.discountLimit;
        view.canApprove = approver && !CLOSED.contains(q.Status);
        view.canSend = approver && approved;
        view.failed = approved && sent.ERP_Status__c == 'Failed';
        view.sending = approved && sent.ERP_Status__c == 'Pending';
        view.canRetry = approver && view.failed;
        if (view.failed && approver) {
            for (Error_Log__c log : ErrorLogSelector.latest(quoteId)) {
                view.errorLogId = log.Id;
                view.errorMessage = log.Message__c;
            }
        }
        view.steps = steps(q.Status, sent);
        return view;
    }

    @TestVisible
    private static List<Step> steps(String status, Quote sent) {
        Boolean rejected = status == 'Rejected' || status == 'Denied';
        Boolean approved = status == QuoteDomain.STATUS_APPROVED;
        Step approval = rejected
            ? new Step('Approval', 'stopped', 'rejected')
            : approved
                ? new Step('Approval', 'done', 'approved')
                : new Step('Approval', 'current', 'waiting for review');
        Step erp = new Step('Sent to ERP', 'waiting', 'not started');
        if (approved && sent.ERP_Status__c == 'Sent') {
            erp = new Step('Sent to ERP', 'done', 'sent');
        } else if (approved && sent.ERP_Status__c == 'Failed') {
            erp = new Step('Sent to ERP', 'stopped', 'failed');
        } else if (approved && sent.ERP_Status__c == 'Pending') {
            erp = new Step('Sent to ERP', 'current', 'sending');
        }
        Step email = sent.PDF_Emailed_On__c == null
            ? new Step('Emailed', 'waiting', 'not sent')
            : new Step('Emailed', 'done', 'sent');
        return new List<Step>{
            new Step('Prepared', 'done', 'done'), approval, erp, email
        };
    }
}`},
{dir:'classes',name:'QuoteBulkHandler.cls',code:`/**
 * @description Bulk safe: the same number of queries for any batch size.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuoteBulkHandler {
    /** Blocks approval without the permission, on the button or by edit. */
    public static void guardApproval(
        List<Quote> quotes, Map<Id, SObject> oldById
    ) {
        List<Quote> approved = QuoteDomain.newlyApproved(quotes, oldById);
        if (approved.isEmpty()) {
            return;
        }
        Boolean allowed = FeatureManagement.checkPermission('Approve_Quotes');
        for (Quote q : approved) {
            if (allowed) {
                q.ERP_Status__c = 'Pending';
            } else {
                q.addError('You cannot approve quotes.');
            }
        }
    }

    /** The ERP is told through an event, so the user does not wait. */
    public static void publishApproved(
        List<Quote> quotes, Map<Id, SObject> oldById
    ) {
        publish(QuoteDomain.newlyApproved(quotes, oldById));
    }

    public static void publish(List<Quote> quotes) {
        List<Quote_Approved__e> events = new List<Quote_Approved__e>();
        for (Quote q : quotes) {
            events.add(new Quote_Approved__e(Quote_Id__c = q.Id));
        }
        if (events.isEmpty()) {
            return;
        }
        for (Database.SaveResult result : EventBus.publish(events)) {
            if (!result.isSuccess()) {
                ErrorLogger.error(
                    'QuoteApproved', result.getErrors()[0].getMessage(), null, 0
                );
            }
        }
    }

    /**
     * Sets or clears the flag on each affected opportunity, from all of its
     * quotes. The flag is derived, so it is written in system mode.
     */
    public static void reviewDiscounts(List<Quote> quotes) {
        Set<Id> opportunityIds = new Set<Id>();
        for (Quote q : quotes) {
            opportunityIds.add(q.OpportunityId);
        }
        opportunityIds.remove(null);
        if (opportunityIds.isEmpty()) {
            return;
        }
        Set<Id> overLimit = QuoteSelector.opportunitiesOverDiscount(
            opportunityIds, QuoteConfig.discountLimit()
        );
        List<Opportunity> changed = new List<Opportunity>();
        for (Opportunity opp : OpportunitySelector.byIds(opportunityIds)) {
            Boolean needed = overLimit.contains(opp.Id);
            if (opp.Discount_Review_Needed__c != needed) {
                opp.Discount_Review_Needed__c = needed;
                changed.add(opp);
            }
        }
        update as system changed;
    }
}`},
{dir:'classes',name:'QuoteDomain.cls',code:`/**
 * @description Quote rules on records in memory: no queries, no DML.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuoteDomain {
    public static final String STATUS_APPROVED = 'Approved';

    /** Quotes that become Approved in this change, by any route. */
    public static List<Quote> newlyApproved(
        List<Quote> quotes, Map<Id, SObject> oldById
    ) {
        List<Quote> approved = new List<Quote>();
        for (Quote q : quotes) {
            Quote before = (Quote) oldById?.get(q.Id);
            if (q.Status == STATUS_APPROVED && before?.Status != STATUS_APPROVED) {
                approved.add(q);
            }
        }
        return approved;
    }

    /** Quotes whose discount is new or different. */
    public static List<Quote> withChangedDiscount(
        List<Quote> quotes, Map<Id, SObject> oldById
    ) {
        List<Quote> changed = new List<Quote>();
        for (Quote q : quotes) {
            Quote before = (Quote) oldById?.get(q.Id);
            if (q.Discount != before?.Discount) {
                changed.add(q);
            }
        }
        return changed;
    }
}`},
{dir:'classes',name:'QuoteSelector.cls',code:`/**
 * @description Every Quote query in one place. Each method says whose access
 *              applies.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public inherited sharing class QuoteSelector {
    /** For the ERP job, which runs as the Automated Process user. */
    public static Quote forSync(Id quoteId) {
        return [
            SELECT Id, QuoteNumber, GrandTotal
            FROM Quote WHERE Id = :quoteId
            WITH SYSTEM_MODE
        ];
    }

    public static Set<Id> opportunitiesOverDiscount(
        Set<Id> opportunityIds, Decimal limitPercent
    ) {
        Set<Id> found = new Set<Id>();
        for (Quote q : [
            SELECT OpportunityId FROM Quote
            WHERE OpportunityId IN :opportunityIds AND Discount > :limitPercent
            WITH SYSTEM_MODE
        ]) {
            found.add(q.OpportunityId);
        }
        return found;
    }

    /** What the reviewer may see of the quote. */
    public static Quote forReview(Id quoteId) {
        return [
            SELECT Id, QuoteNumber, Name, Status, GrandTotal, Discount, Email,
                Opportunity.Account.Name
            FROM Quote WHERE Id = :quoteId
            WITH USER_MODE
        ];
    }

    /** Fields the automation writes. Call only after a user mode read. */
    public static Quote tracking(Id quoteId) {
        return [
            SELECT Id, Status, ERP_Status__c, PDF_Emailed_On__c
            FROM Quote WHERE Id = :quoteId
            WITH SYSTEM_MODE
        ];
    }

    public static Quote forEmail(Id quoteId) {
        return [
            SELECT Id, QuoteNumber, Status, Email
            FROM Quote WHERE Id = :quoteId
            WITH USER_MODE
        ];
    }

    public static List<Quote> forContact(Id contactId) {
        return [
            SELECT Id, QuoteNumber, Name, Status, GrandTotal, ExpirationDate
            FROM Quote WHERE ContactId = :contactId
            WITH USER_MODE
            ORDER BY CreatedDate DESC
            LIMIT 100
        ];
    }

    public static List<Quote> byNumbers(Set<String> quoteNumbers) {
        return [
            SELECT QuoteNumber, Status
            FROM Quote WHERE QuoteNumber IN :quoteNumbers
            WITH USER_MODE
        ];
    }
}`},
{dir:'classes',name:'OpportunitySelector.cls',code:`/**
 * @description Opportunity queries.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public inherited sharing class OpportunitySelector {
    public static List<Opportunity> byIds(Set<Id> opportunityIds) {
        return [
            SELECT Id, Discount_Review_Needed__c FROM Opportunity
            WHERE Id IN :opportunityIds
            WITH SYSTEM_MODE
        ];
    }
}`},
{dir:'classes',name:'ErrorLogSelector.cls',code:`/**
 * @description Error log queries. System mode: the caller checks access to
 *              the quote and the permission first.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-26
 */
public inherited sharing class ErrorLogSelector {
    public static List<Error_Log__c> latest(Id quoteId) {
        return [
            SELECT Id, Message__c FROM Error_Log__c
            WHERE Quote__c = :quoteId
            WITH SYSTEM_MODE
            ORDER BY CreatedDate DESC
            LIMIT 1
        ];
    }
}`},
{dir:'classes',name:'QuoteConfig.cls',code:`/**
 * @description Limits an admin can change in Custom Metadata, with safe
 *              defaults.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuoteConfig {
    @TestVisible
    private static Quote_Setting__mdt setting =
        Quote_Setting__mdt.getInstance('Default');

    public static Decimal discountLimit() {
        return setting?.Discount_Limit__c ?? 15;
    }

    public static Integer maxAttempts() {
        return setting?.Max_Attempts__c?.intValue() ?? 3;
    }
}`},
{dir:'classes',name:'QuotePortalController.cls',code:`/**
 * @description What a customer sees in the portal: their own quotes only.
 *              Price and PDF appear once a quote is approved.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuotePortalController {
    private static final Set<String> APPROVED = new Set<String>{
        'Approved', 'Presented', 'Accepted'
    };

    @TestVisible private static Id testContactId;

    public class Step {
        @AuraEnabled public String label;
        @AuraEnabled public String state;
        Step(String label, String state) {
            this.label = label;
            this.state = state;
        }
    }

    public class PortalQuote {
        @AuraEnabled public Id id;
        @AuraEnabled public String quoteNumber;
        @AuraEnabled public String name;
        @AuraEnabled public Decimal total;
        @AuraEnabled public Date expires;
        @AuraEnabled public Boolean canDownload;
        @AuraEnabled public List<Step> steps;
    }

    @AuraEnabled(cacheable=true)
    public static List<PortalQuote> getMyQuotes() {
        List<PortalQuote> result = new List<PortalQuote>();
        Id contactId = contactId();
        if (contactId == null) {
            return result;
        }
        for (Quote q : QuoteSelector.forContact(contactId)) {
            PortalQuote row = new PortalQuote();
            row.id = q.Id;
            row.quoteNumber = q.QuoteNumber;
            row.name = q.Name;
            row.canDownload = APPROVED.contains(q.Status);
            row.total = row.canDownload ? q.GrandTotal : null;
            row.expires = q.ExpirationDate;
            row.steps = steps(q.Status);
            result.add(row);
        }
        return result;
    }

    /** @return the PDF as base64, only for the caller's approved quote */
    @AuraEnabled
    public static String downloadPdf(Id quoteId) {
        for (PortalQuote row : getMyQuotes()) {
            if (row.id == quoteId && row.canDownload) {
                return EncodingUtil.base64Encode(
                    QuotePdfService.render(quoteId)
                );
            }
        }
        throw new AuraHandledException('This quote is not available.');
    }

    @TestVisible
    private static List<Step> steps(String status) {
        Boolean rejected = status == 'Rejected' || status == 'Denied';
        Boolean approved = APPROVED.contains(status);
        Boolean accepted = status == 'Accepted';
        return new List<Step>{
            new Step('Prepared', 'done'),
            new Step(
                'Approval',
                rejected ? 'stopped' : approved ? 'done' : 'current'
            ),
            new Step(
                'Accepted',
                accepted ? 'done' : approved ? 'current' : 'waiting'
            )
        };
    }

    private static Id contactId() {
        if (testContactId != null) {
            return testContactId;
        }
        return [
            SELECT ContactId FROM User
            WHERE Id = :UserInfo.getUserId()
            WITH USER_MODE
        ].ContactId;
    }
}`},
{dir:'classes',name:'ErpQuoteJob.cls',code:`/**
 * @description Sends one quote per run, then chains the rest. Retries with a
 *              growing delay.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public without sharing class ErpQuoteJob
        implements Queueable, Database.AllowsCallouts {
    private final List<Id> quoteIds;
    private final Integer attempt;

    public ErpQuoteJob(List<Id> quoteIds, Integer attempt) {
        this.quoteIds = quoteIds;
        this.attempt = attempt;
    }

    public void execute(QueueableContext context) {
        // No context when a test calls execute directly.
        if (context != null) {
            System.attachFinalizer(new ErpQuoteFinalizer(quoteIds, attempt));
        }
        try {
            ErpQuoteService.send(quoteIds[0]);
            ErpStatus.record(quoteIds[0], 'Sent');
        } catch (Exception e) {
            if (attempt < QuoteConfig.maxAttempts()) {
                // Minutes; the platform allows ten at most.
                System.enqueueJob(
                    new ErpQuoteJob(quoteIds, attempt + 1),
                    Math.min(attempt * 2, 10)
                );
                return;
            }
            ErpFailureLog.report(quoteIds[0], e.getMessage(), attempt);
        }
        sendRest(quoteIds);
    }

    public static void sendRest(List<Id> quoteIds) {
        List<Id> rest = quoteIds.clone();
        rest.remove(0);
        if (!rest.isEmpty()) {
            System.enqueueJob(new ErpQuoteJob(rest, 1));
        }
    }
}`},
{dir:'classes',name:'ErpFailureLog.cls',code:`/**
 * @description Logs a quote that could not be sent and notifies the
 *              approvers.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public without sharing class ErpFailureLog {
    @TestVisible private static Set<String> notified = new Set<String>();

    /**
     * @param quoteId  the quote that was not sent
     * @param message  what went wrong on the last attempt
     * @param attempts how many times it was tried
     */
    public static void report(Id quoteId, String message, Integer attempts) {
        ErrorLogger.error('ErpQuoteJob', message, quoteId, attempts);
        ErpStatus.record(quoteId, 'Failed');
        // A failed alert must not stop the quotes still waiting.
        try {
            alertApprovers(quoteId, attempts);
        } catch (Exception e) {
            ErrorLogger.error('ErpFailureLog', e.getMessage(), quoteId, attempts);
        }
    }

    private static void alertApprovers(Id quoteId, Integer attempts) {
        Set<String> approvers = new Set<String>();
        for (PermissionSetAssignment assignment : [
            SELECT AssigneeId FROM PermissionSetAssignment
            WHERE PermissionSet.Name = 'Quote_Approver'
                AND Assignee.IsActive = TRUE
            WITH SYSTEM_MODE
        ]) {
            approvers.add(assignment.AssigneeId);
        }
        if (approvers.isEmpty()) {
            return;
        }
        Messaging.CustomNotification alert = new Messaging.CustomNotification();
        alert.setNotificationTypeId([
            SELECT Id FROM CustomNotificationType
            WHERE DeveloperName = 'ERP_Send_Failed'
            WITH SYSTEM_MODE
        ].Id);
        alert.setTitle('Quote not sent to the ERP');
        alert.setBody('All ' + attempts + ' attempts failed. See the error log.');
        alert.setTargetId(quoteId);
        alert.send(approvers);
        notified.addAll(approvers);
    }
}`},
{dir:'classes',name:'ErpStatus.cls',code:`/**
 * @description Records on the quote how the ERP send went. System mode: the
 *              caller may be the Automated Process user.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-26
 */
public without sharing class ErpStatus {
    public static void record(Id quoteId, String status) {
        // Partial success: a status that cannot be saved must not stop
        // the quotes still waiting.
        Database.SaveResult saved = Database.update(
            new Quote(Id = quoteId, ERP_Status__c = status),
            false, AccessLevel.SYSTEM_MODE
        );
        if (!saved.isSuccess()) {
            ErrorLogger.error(
                'ErpStatus', saved.getErrors()[0].getMessage(), quoteId, 0
            );
        }
    }
}`},
{dir:'classes',name:'ErpQuoteFinalizer.cls',code:`/**
 * @description Runs if the ERP job dies with an exception it could not
 *              catch, such as a governor limit.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public without sharing class ErpQuoteFinalizer implements Finalizer {
    private final List<Id> quoteIds;
    private final Integer attempt;

    public ErpQuoteFinalizer(List<Id> quoteIds, Integer attempt) {
        this.quoteIds = quoteIds;
        this.attempt = attempt;
    }

    public void execute(FinalizerContext context) {
        if (context.getResult() == ParentJobResult.UNHANDLED_EXCEPTION) {
            recover(context.getException().getMessage());
        }
    }

    @TestVisible
    private void recover(String message) {
        ErpFailureLog.report(quoteIds[0], message, attempt);
        ErpQuoteJob.sendRest(quoteIds);
    }
}`},
{dir:'classes',name:'ErrorLogger.cls',code:`/**
 * @description The one place that writes Error_Log records. System mode: the
 *              caller may be the Automated Process user.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public without sharing class ErrorLogger {
    public static void error(
        String source, String message, Id quoteId, Integer attempts
    ) {
        Database.SaveResult saved = Database.insert(
            new Error_Log__c(
                Source__c = source,
                Quote__c = quoteId,
                Message__c = message?.abbreviate(255),
                Attempts__c = attempts
            ),
            false, AccessLevel.SYSTEM_MODE
        );
        if (!saved.isSuccess()) {
            // Last resort: the log itself could not be saved.
            System.debug(LoggingLevel.ERROR, saved.getErrors()[0].getMessage());
        }
    }
}`},
{dir:'classes',name:'ErpQuoteService.cls',code:`/**
 * @description Runs as the Automated Process user, hence without sharing.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public without sharing class ErpQuoteService {
    public class ErpException extends Exception {}

    public static void send(Id quoteId) {
        Quote q = QuoteSelector.forSync(quoteId);
        HttpRequest req = new HttpRequest();
        // Named Credential: no URL or secret in code.
        req.setEndpoint('callout:ERP/quotes');
        req.setMethod('POST');
        req.setHeader('Content-Type', 'application/json');
        // The ERP ignores a key it has seen, so a retry is safe.
        req.setHeader('Idempotency-Key', q.Id);
        req.setBody(JSON.serialize(new Map<String, Object>{
            'number' => q.QuoteNumber,
            'total' => q.GrandTotal
        }));
        HttpResponse res = new Http().send(req);
        if (res.getStatusCode() >= 300) {
            throw new ErpException('ERP answered ' + res.getStatusCode());
        }
    }
}`},
{dir:'classes',name:'ErpQuoteServiceTest.cls',view:'tests',code:`/**
 * @description Tests for the ERP call, the retry limit, approval and the
 *              agent action.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
@IsTest
private class ErpQuoteServiceTest {
    private class Mock implements HttpCalloutMock {
        private List<Integer> statuses;
        public Mock(Integer status) {
            this.statuses = new List<Integer>{ status };
        }
        // One status per call; the last one repeats.
        public Mock(List<Integer> statuses) {
            this.statuses = statuses;
        }
        public HttpResponse respond(HttpRequest req) {
            HttpResponse res = new HttpResponse();
            res.setStatusCode(
                statuses.size() > 1 ? statuses.remove(0) : statuses[0]
            );
            return res;
        }
    }

    @TestSetup
    static void data() {
        TestDataFactory.quotes(TestDataFactory.opportunity().Id, 1);
    }

    @IsTest
    static void sendsTheQuote() {
        Id quoteId = [SELECT Id FROM Quote].Id;
        Test.setMock(HttpCalloutMock.class, new Mock(201));
        Test.startTest();
        ErpQuoteService.send(quoteId);
        Assert.areEqual(1, Limits.getCallouts());
        Test.stopTest();
    }

    @IsTest
    static void throwsWhenTheErpFails() {
        Id quoteId = [SELECT Id FROM Quote].Id;
        Test.setMock(HttpCalloutMock.class, new Mock(500));
        Test.startTest();
        try {
            ErpQuoteService.send(quoteId);
            Assert.fail('Expected ErpException');
        } catch (ErpQuoteService.ErpException e) {
            Assert.isTrue(e.getMessage().contains('500'));
        }
        Test.stopTest();
    }

    @IsTest
    static void givesUpAfterTheThirdAttempt() {
        User approver = TestDataFactory.approver();
        Id quoteId = [SELECT Id FROM Quote].Id;
        Test.setMock(HttpCalloutMock.class, new Mock(500));
        Test.startTest();
        new ErpQuoteJob(new List<Id>{ quoteId }, 3).execute(null);
        Assert.areEqual(0, Limits.getQueueableJobs());
        Test.stopTest();
        Error_Log__c log = [
            SELECT Quote__c, Message__c, Attempts__c
            FROM Error_Log__c WITH SYSTEM_MODE
        ];
        Assert.areEqual(quoteId, log.Quote__c);
        Assert.areEqual('ERP answered 500', log.Message__c);
        Assert.areEqual(3, log.Attempts__c);
        Assert.isTrue(ErpFailureLog.notified.contains(approver.Id));
    }

    @IsTest
    static void doesNotLogWhileARetryIsLeft() {
        Id quoteId = [SELECT Id FROM Quote].Id;
        Test.setMock(
            HttpCalloutMock.class, new Mock(new List<Integer>{ 500, 201 })
        );
        Test.startTest();
        new ErpQuoteJob(new List<Id>{ quoteId }, 1).execute(null);
        Test.stopTest();
        Assert.areEqual(
            0, [SELECT COUNT() FROM Error_Log__c WITH SYSTEM_MODE]
        );
    }

    @IsTest
    static void refusesApprovalWithoutThePermission() {
        Id quoteId = [SELECT Id FROM Quote].Id;
        System.runAs(TestDataFactory.user()) {
            try {
                QuoteApprovalService.approve(quoteId);
                Assert.fail('Expected a refusal');
            } catch (AuraHandledException e) {
                Assert.areNotEqual(
                    'Approved', [SELECT Status FROM Quote].Status
                );
            }
        }
    }

    @IsTest
    static void approvesAndTellsTheErp() {
        User approver = TestDataFactory.approver();
        Id quoteId = [SELECT Id FROM Quote].Id;
        Test.setMock(HttpCalloutMock.class, new Mock(201));
        Test.startTest();
        System.runAs(approver) {
            QuoteApprovalService.approve(quoteId);
        }
        Test.stopTest();
        Assert.areEqual('Approved', [SELECT Status FROM Quote].Status);
    }

    @IsTest
    static void tellsTheAgentTheStatus() {
        QuoteStatusAction.Request request = new QuoteStatusAction.Request();
        request.quoteNumber = [SELECT QuoteNumber FROM Quote].QuoteNumber;
        List<QuoteStatusAction.Response> answers = QuoteStatusAction.run(
            new List<QuoteStatusAction.Request>{ request }
        );
        Assert.areEqual(
            [SELECT Status FROM Quote].Status, answers[0].status
        );
    }

    @IsTest
    static void handlesTwoHundredQuotes() {
        Id oppId = [SELECT Id FROM Opportunity].Id;
        Test.startTest();
        TestDataFactory.quotes(oppId, 200);
        Assert.isTrue(Limits.getQueries() < 5);
        Test.stopTest();
    }

    @IsTest
    static void logsAndMovesOnWhenTheJobDies() {
        Id quoteId = [SELECT Id FROM Quote].Id;
        Test.startTest();
        new ErpQuoteFinalizer(new List<Id>{ quoteId }, 1).recover('Limit hit');
        Test.stopTest();
        Error_Log__c log = [
            SELECT Source__c, Message__c FROM Error_Log__c WITH SYSTEM_MODE
        ];
        Assert.areEqual('ErpQuoteJob', log.Source__c);
        Assert.areEqual('Limit hit', log.Message__c);
    }
}`},
{dir:'classes',name:'QuotePdfService.cls',code:`/**
 * @description Saves the quote as a PDF file on the record and emails it to
 *              the customer.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuotePdfService {
    @AuraEnabled
    public static void sendToCustomer(Id quoteId) {
        if (!FeatureManagement.checkPermission('Approve_Quotes')) {
            throw new AuraHandledException('You cannot send quotes.');
        }
        Quote q = QuoteSelector.forEmail(quoteId);
        if (q.Status != 'Approved') {
            throw new AuraHandledException('Approve the quote first.');
        }
        if (String.isBlank(q.Email)) {
            throw new AuraHandledException('The quote has no email address.');
        }
        // Any failure rolls the file back and tells the user in plain words.
        try {
            String fileName = 'Quote-' + q.QuoteNumber + '.pdf';
            // Render before any DML: rendering counts as a callout.
            Blob pdf = render(quoteId);
            insert as user new ContentVersion(
                Title = fileName,
                PathOnClient = fileName,
                VersionData = pdf,
                FirstPublishLocationId = quoteId
            );
            Messaging.EmailFileAttachment file = new Messaging.EmailFileAttachment();
            file.setFileName(fileName);
            file.setBody(pdf);
            Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();
            email.setToAddresses(new List<String>{ q.Email });
            email.setSubject('Your quote ' + q.QuoteNumber);
            email.setPlainTextBody('Please find your quote attached.');
            email.setFileAttachments(new List<Messaging.EmailFileAttachment>{ file });
            Messaging.sendEmail(new List<Messaging.SingleEmailMessage>{ email });
            update as system new Quote(
                Id = quoteId, PDF_Emailed_On__c = System.now()
            );
        } catch (Exception e) {
            throw new AuraHandledException('The quote could not be sent.');
        }
    }

    public static Blob render(Id quoteId) {
        // Apex tests cannot render a page.
        if (Test.isRunningTest()) {
            return Blob.valueOf('test pdf');
        }
        PageReference page = Page.QuoteDocument;
        page.getParameters().put('id', quoteId);
        return page.getContentAsPDF();
    }
}`},
{dir:'classes',name:'QuotePdfServiceTest.cls',code:`/**
 * @description Tests for saving and emailing the quote PDF.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
@IsTest
private class QuotePdfServiceTest {
    @TestSetup
    static void data() {
        TestDataFactory.quotes(TestDataFactory.opportunity().Id, 1);
    }

    @IsTest
    static void savesTheFileAndEmailsIt() {
        User approver = TestDataFactory.approver();
        Id quoteId = prepare('Approved', 'buyer@example.com');
        System.runAs(approver) {
            Test.startTest();
            QuotePdfService.sendToCustomer(quoteId);
            Assert.areEqual(1, Limits.getEmailInvocations());
            Test.stopTest();
        }
        Assert.areEqual(1, [
            SELECT COUNT() FROM ContentDocumentLink
            WHERE LinkedEntityId = :quoteId
        ]);
    }

    @IsTest
    static void refusesADraft() {
        assertRefused(
            TestDataFactory.approver(), prepare('Draft', 'buyer@example.com')
        );
    }

    @IsTest
    static void refusesWithoutAnAddress() {
        assertRefused(
            TestDataFactory.approver(), prepare('Approved', null)
        );
    }

    @IsTest
    static void refusesWithoutThePermission() {
        assertRefused(
            TestDataFactory.user(), prepare('Approved', 'buyer@example.com')
        );
    }

    static Id prepare(String status, String email) {
        Quote q = [SELECT Id FROM Quote];
        q.Status = status;
        q.Email = email;
        // Set up the state without the approval guard.
        TriggerHandler.bypass('QuoteTriggerHandler');
        update q;
        TriggerHandler.clearBypass('QuoteTriggerHandler');
        return q.Id;
    }

    static void assertRefused(User who, Id quoteId) {
        System.runAs(who) {
            try {
                QuotePdfService.sendToCustomer(quoteId);
                Assert.fail('Expected a refusal');
            } catch (AuraHandledException e) {
                Assert.areEqual(0, [
                    SELECT COUNT() FROM ContentDocumentLink
                    WHERE LinkedEntityId = :quoteId
                ]);
            }
        }
    }
}`},
{dir:'classes',name:'QuoteDomainTest.cls',code:`/**
 * @description Tests for the quote rules and the configurable limits.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
@IsTest
private class QuoteDomainTest {
    @IsTest
    static void countsAQuoteAsApprovedOnlyWhenItChanges() {
        Quote open = new Quote(Status = 'Draft');
        Quote done = new Quote(Status = 'Approved');
        Assert.areEqual(
            1, QuoteDomain.newlyApproved(new List<Quote>{ done }, null).size()
        );
        Assert.isTrue(
            QuoteDomain.newlyApproved(new List<Quote>{ open }, null).isEmpty()
        );
    }

    @IsTest
    static void fallsBackToDefaultsWithoutASetting() {
        QuoteConfig.setting = null;

        Assert.areEqual(15, QuoteConfig.discountLimit());
        Assert.areEqual(3, QuoteConfig.maxAttempts());
    }

    @IsTest
    static void usesTheValuesAnAdminSet() {
        QuoteConfig.setting = new Quote_Setting__mdt(
            Discount_Limit__c = 20, Max_Attempts__c = 5
        );

        Assert.areEqual(20, QuoteConfig.discountLimit());
        Assert.areEqual(5, QuoteConfig.maxAttempts());
    }
}`},
{dir:'classes',name:'QuoteReviewControllerTest.cls',code:`/**
 * @description Tests for the review panel, the approval guard and resending.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-26
 */
@IsTest
private class QuoteReviewControllerTest {
    @TestSetup
    static void data() {
        TestDataFactory.quotes(TestDataFactory.opportunity().Id, 1);
    }

    @IsTest
    static void blocksAnApprovalByDirectEditWithoutThePermission() {
        Id quoteId = [SELECT Id FROM Quote].Id;
        System.runAs(TestDataFactory.user()) {
            Database.SaveResult result = Database.update(
                new Quote(Id = quoteId, Status = 'Approved'),
                false, AccessLevel.SYSTEM_MODE
            );
            Assert.isFalse(result.isSuccess(), 'The edit must be refused');
            Assert.areEqual(
                'You cannot approve quotes.', result.getErrors()[0].getMessage()
            );
        }
    }

    @IsTest
    static void tellsTheErpAboutAnApprovalByDirectEdit() {
        User approver = TestDataFactory.approver();
        Id quoteId = [SELECT Id FROM Quote].Id;
        System.runAs(approver) {
            update as system new Quote(Id = quoteId, Status = 'Approved');
        }
        Assert.areEqual('Pending', QuoteSelector.tracking(quoteId).ERP_Status__c);
    }

    @IsTest
    static void offersApprovalOnlyToAnApproverOfAnOpenQuote() {
        User approver = TestDataFactory.approver();
        Id quoteId = [SELECT Id FROM Quote].Id;
        System.runAs(approver) {
            Assert.isTrue(QuoteReviewController.getReview(quoteId).canApprove);
        }
        update as system new Quote(Id = quoteId, Status = 'Denied');
        System.runAs(approver) {
            Assert.isFalse(QuoteReviewController.getReview(quoteId).canApprove);
        }
    }

    @IsTest
    static void showsTheFailureAndResends() {
        User approver = TestDataFactory.approver();
        Id quoteId = [SELECT Id FROM Quote].Id;
        approveWithoutSending(quoteId);
        ErpFailureLog.report(quoteId, 'ERP answered 500', 3);

        System.runAs(approver) {
            QuoteReviewController.Review view =
                QuoteReviewController.getReview(quoteId);
            Assert.isTrue(view.canRetry);
            Assert.areEqual('ERP answered 500', view.errorMessage);
            Assert.areEqual('stopped', view.steps[2].state);

            QuoteApprovalService.retry(quoteId);
        }
        Assert.areEqual('Pending', QuoteSelector.tracking(quoteId).ERP_Status__c);
    }

    @IsTest
    static void refusesToResendWhenNothingFailed() {
        User approver = TestDataFactory.approver();
        Id quoteId = [SELECT Id FROM Quote].Id;
        System.runAs(approver) {
            try {
                QuoteApprovalService.retry(quoteId);
                Assert.fail('Expected a refusal');
            } catch (AuraHandledException e) {
                Assert.isNotNull(e);
            }
        }
    }

    @IsTest
    static void marksTheErpStepByWhatHappened() {
        Assert.areEqual(
            'done',
            QuoteReviewController.steps(
                'Approved', new Quote(ERP_Status__c = 'Sent')
            )[2].state
        );
        Assert.areEqual(
            'waiting',
            QuoteReviewController.steps('Draft', new Quote())[2].state
        );
    }

    @IsTest
    static void clearsTheFlagWhenTheDiscountedQuoteGoes() {
        Id quoteId = [SELECT Id FROM Quote].Id;
        TestDataFactory.discountedLine(quoteId, 20);
        Assert.isTrue(flag(), 'Over the limit');
        delete as system new Quote(Id = quoteId);
        Assert.isFalse(flag(), 'No quote is over the limit any more');
    }

    static Boolean flag() {
        return [
            SELECT Discount_Review_Needed__c FROM Opportunity
            WITH SYSTEM_MODE
        ].Discount_Review_Needed__c;
    }

    static void approveWithoutSending(Id quoteId) {
        TriggerHandler.bypass('QuoteTriggerHandler');
        update as system new Quote(Id = quoteId, Status = 'Approved');
        TriggerHandler.clearBypass('QuoteTriggerHandler');
    }
}`},
{dir:'classes',name:'TestDataFactory.cls',code:`/**
 * @description Test records for every test class.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
@IsTest
public class TestDataFactory {
    public static Opportunity opportunity() {
        Opportunity opp = new Opportunity(
            Name = 'Test deal', StageName = 'Proposal',
            CloseDate = Date.today(),
            Pricebook2Id = Test.getStandardPricebookId()
        );
        insert opp;
        return opp;
    }

    public static List<Quote> quotes(Id opportunityId, Integer count) {
        List<Quote> quotes = new List<Quote>();
        for (Integer i = 0; i < count; i++) {
            quotes.add(new Quote(
                Name = 'Test quote ' + i, OpportunityId = opportunityId,
                Pricebook2Id = Test.getStandardPricebookId()
            ));
        }
        insert quotes;
        return quotes;
    }

    public static void discountedLine(Id quoteId, Decimal percent) {
        Product2 product = new Product2(Name = 'Item', IsActive = true);
        insert product;
        PricebookEntry price = new PricebookEntry(
            Pricebook2Id = Test.getStandardPricebookId(),
            Product2Id = product.Id, UnitPrice = 100, IsActive = true
        );
        insert price;
        insert new QuoteLineItem(
            QuoteId = quoteId, PricebookEntryId = price.Id,
            Quantity = 1, UnitPrice = 100, Discount = percent
        );
    }

    public static Contact contact() {
        Contact person = new Contact(LastName = 'Test customer');
        insert person;
        return person;
    }

    /**
     * A new user with the running user's profile and no permission sets, so
     * tests do not depend on what is assigned in the org.
     */
    public static User user() {
        String unique = UserInfo.getOrganizationId() +
            System.currentTimeMillis() + '' + Crypto.getRandomInteger();
        User person = new User(
            LastName = 'Test user', Alias = 'tuser',
            Email = 'test.user@example.com',
            Username = unique + '@example.com',
            ProfileId = UserInfo.getProfileId(),
            TimeZoneSidKey = 'GMT', LocaleSidKey = 'en_US',
            LanguageLocaleKey = 'en_US', EmailEncodingKey = 'UTF-8'
        );
        // Setup objects and records cannot mix without runAs.
        System.runAs(new User(Id = UserInfo.getUserId())) {
            insert person;
        }
        return person;
    }

    /** A new user who may approve quotes. */
    public static User approver() {
        User person = user();
        Id permissionSet = [
            SELECT Id FROM PermissionSet WHERE Name = 'Quote_Approver'
        ].Id;
        System.runAs(new User(Id = UserInfo.getUserId())) {
            insert new PermissionSetAssignment(
                AssigneeId = person.Id, PermissionSetId = permissionSet
            );
        }
        return person;
    }
}`},
{dir:'classes',name:'QuotePortalControllerTest.cls',code:`/**
 * @description Tests for the customer portal service.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
@IsTest
private class QuotePortalControllerTest {
    @TestSetup
    static void data() {
        Contact customer = TestDataFactory.contact();
        Opportunity opp = TestDataFactory.opportunity();
        List<Quote> quotes = TestDataFactory.quotes(opp.Id, 2);
        quotes[0].ContactId = customer.Id;
        quotes[0].Status = 'Approved';
        TriggerHandler.bypass('QuoteTriggerHandler');
        update quotes;
        TriggerHandler.clearBypass('QuoteTriggerHandler');
    }

    @IsTest
    static void listsOnlyTheCustomersQuotes() {
        QuotePortalController.testContactId = [SELECT Id FROM Contact].Id;

        List<QuotePortalController.PortalQuote> rows =
            QuotePortalController.getMyQuotes();

        Assert.areEqual(1, rows.size());
        Assert.isTrue(rows[0].canDownload);
    }

    @IsTest
    static void showsNothingToAUserWithoutAContact() {
        Assert.isTrue(QuotePortalController.getMyQuotes().isEmpty());
    }

    @IsTest
    static void givesThePdfOfAnApprovedQuote() {
        QuotePortalController.testContactId = [SELECT Id FROM Contact].Id;
        Id quoteId = [SELECT Id FROM Quote WHERE Status = 'Approved'].Id;

        String pdf = QuotePortalController.downloadPdf(quoteId);

        Assert.areEqual(
            'test pdf', EncodingUtil.base64Decode(pdf).toString()
        );
    }

    @IsTest
    static void refusesSomeoneElsesQuote() {
        QuotePortalController.testContactId = [SELECT Id FROM Contact].Id;
        Id other = [SELECT Id FROM Quote WHERE ContactId = null].Id;
        try {
            QuotePortalController.downloadPdf(other);
            Assert.fail('Expected a refusal');
        } catch (AuraHandledException e) {
            Assert.isNotNull(e);
        }
    }

    @IsTest
    static void marksTheTimelineByStatus() {
        Assert.areEqual('current', QuotePortalController.steps('Draft')[1].state);
        Assert.areEqual('done', QuotePortalController.steps('Accepted')[2].state);
        Assert.areEqual('stopped', QuotePortalController.steps('Denied')[1].state);
    }
}`},
{dir:'classes',name:'TriggerHandler.cls',code:`/**
 * @description One base class for every trigger: routing per operation, and
 *              a bypass switch.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public virtual class TriggerHandler {
    private static Set<String> bypassed = new Set<String>();

    public static void bypass(String handlerName) {
        bypassed.add(handlerName);
    }

    public static void clearBypass(String handlerName) {
        bypassed.remove(handlerName);
    }

    public void run() {
        if (bypassed.contains(String.valueOf(this).substringBefore(':'))) {
            return;
        }
        switch on Trigger.operationType {
            when BEFORE_INSERT {
                beforeInsert();
            }
            when BEFORE_UPDATE {
                beforeUpdate();
            }
            when AFTER_INSERT {
                afterInsert();
            }
            when AFTER_UPDATE {
                afterUpdate();
            }
            when AFTER_DELETE {
                afterDelete();
            }
        }
    }

    protected virtual void beforeInsert() {
    }
    protected virtual void beforeUpdate() {
    }
    protected virtual void afterInsert() {
    }
    protected virtual void afterUpdate() {
    }
    protected virtual void afterDelete() {
    }
}`},
{dir:'classes',name:'QuoteTriggerHandler.cls',code:`/**
 * @description Says what happens on Quote changes. Approval is guarded here,
 *              so an inline edit follows the same rules as the button.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuoteTriggerHandler extends TriggerHandler {
    protected override void beforeInsert() {
        QuoteBulkHandler.guardApproval((List<Quote>) Trigger.new, null);
    }

    protected override void beforeUpdate() {
        QuoteBulkHandler.guardApproval(
            (List<Quote>) Trigger.new, Trigger.oldMap
        );
    }

    protected override void afterInsert() {
        QuoteBulkHandler.publishApproved((List<Quote>) Trigger.new, null);
        QuoteBulkHandler.reviewDiscounts(
            QuoteDomain.withChangedDiscount((List<Quote>) Trigger.new, null)
        );
    }

    protected override void afterUpdate() {
        QuoteBulkHandler.publishApproved(
            (List<Quote>) Trigger.new, Trigger.oldMap
        );
        QuoteBulkHandler.reviewDiscounts(
            QuoteDomain.withChangedDiscount(
                (List<Quote>) Trigger.new, Trigger.oldMap
            )
        );
    }

    protected override void afterDelete() {
        QuoteBulkHandler.reviewDiscounts((List<Quote>) Trigger.old);
    }
}`},
{dir:'classes',name:'QuoteApprovedTriggerHandler.cls',code:`/**
 * @description Collects the approved quotes of one event batch and starts
 *              one job.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public without sharing class QuoteApprovedTriggerHandler extends TriggerHandler {
    protected override void afterInsert() {
        List<Id> quoteIds = new List<Id>();
        for (Quote_Approved__e approved : (List<Quote_Approved__e>) Trigger.new) {
            quoteIds.add((Id) approved.Quote_Id__c);
        }
        System.enqueueJob(new ErpQuoteJob(quoteIds, 1));
    }
}`},
{dir:'classes',name:'TriggerHandlerTest.cls',code:`/**
 * @description Checks that a bypassed handler does nothing and runs again
 *              afterwards.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
@IsTest
private class TriggerHandlerTest {
    @IsTest
    static void skipsABypassedHandler() {
        TriggerHandler.bypass('QuoteTriggerHandler');
        Assert.isFalse(flagAfterDiscount(20), 'Bypassed');
        TriggerHandler.clearBypass('QuoteTriggerHandler');
        Assert.isTrue(flagAfterDiscount(20), '20% needs a review');
    }

    @IsTest
    static void flagsOnlyADiscountOverTheLimit() {
        Assert.isFalse(flagAfterDiscount(10), '10% is within the limit');
        Assert.isTrue(flagAfterDiscount(20), '20% needs a review');
    }

    static Boolean flagAfterDiscount(Decimal percent) {
        Opportunity opp = TestDataFactory.opportunity();
        Quote q = TestDataFactory.quotes(opp.Id, 1)[0];
        TestDataFactory.discountedLine(q.Id, percent);
        return [
            SELECT Discount_Review_Needed__c FROM Opportunity
            WHERE Id = :opp.Id
            WITH SYSTEM_MODE
        ].Discount_Review_Needed__c;
    }
}`},
{dir:'classes',name:'QuoteStatusAction.cls',code:`/**
 * @description An action an Agentforce agent can call.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
public with sharing class QuoteStatusAction {
    public class Request {
        @InvocableVariable(required=true description='Quote number')
        public String quoteNumber;
    }
    public class Response {
        @InvocableVariable(description='Approval status')
        public String status;
    }

    @InvocableMethod(
        label='Get quote status'
        description='Says where a quote is in approval.')
    public static List<Response> run(List<Request> requests) {
        Set<String> numbers = new Set<String>();
        for (Request r : requests) {
            numbers.add(r.quoteNumber);
        }
        Map<String, String> found = new Map<String, String>();
        // The selector runs in user mode: the agent sees what its user may see.
        for (Quote q : QuoteSelector.byNumbers(numbers)) {
            found.put(q.QuoteNumber, q.Status);
        }
        List<Response> responses = new List<Response>();
        for (Request r : requests) {
            Response res = new Response();
            res.status = found.get(r.quoteNumber);
            responses.add(res);
        }
        return responses;
    }
}`},
{dir:'triggers',name:'QuoteTrigger.trigger',code:`/**
 * @description Hands Quote events to their handler. No logic here.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
trigger QuoteTrigger on Quote (
    before insert, before update, after insert, after update, after delete
) {
    new QuoteTriggerHandler().run();
}`},
{dir:'triggers',name:'QuoteApprovedTrigger.trigger',code:`/**
 * @description Hands approval events to their handler. No logic here.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
trigger QuoteApprovedTrigger on Quote_Approved__e (after insert) {
    new QuoteApprovedTriggerHandler().run();
}`},
{dir:'objects/Quote_Approved__e',name:'Quote_Approved__e.object-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Quote Approved</label>
    <pluralLabel>Quotes Approved</pluralLabel>
    <eventType>HighVolume</eventType>
    <publishBehavior>PublishAfterCommit</publishBehavior>
    <deploymentStatus>Deployed</deploymentStatus>
</CustomObject>`},
{dir:'objects/Error_Log__c',name:'Error_Log__c.object-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Error Log</label>
    <pluralLabel>Error Logs</pluralLabel>
    <description>The Error Log object records quotes that could not be sent to the ERP. It captures the Source, the Quote, the last error Message and the number of Attempts. Commonly used to find and resend failed quotes.</description>
    <nameField>
        <label>Log Number</label>
        <type>AutoNumber</type>
        <displayFormat>LOG-{0000}</displayFormat>
        <startingNumber>1</startingNumber>
    </nameField>
    <deploymentStatus>Deployed</deploymentStatus>
    <sharingModel>ReadWrite</sharingModel>
    <visibility>Public</visibility>
</CustomObject>`},
{dir:'objects/Quote_Setting__mdt',name:'Quote_Setting__mdt.object-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Quote Setting</label>
    <pluralLabel>Quote Settings</pluralLabel>
    <description>Limits for quote approval and the ERP send, editable by an admin.</description>
    <visibility>Public</visibility>
</CustomObject>`},
{dir:'lwc/quotePortal',name:'quotePortal.js',code:`/**
 * A customer's own quotes, their progress and the PDF.
 * @author Cafer Sadık Kaya
 */
import { LightningElement, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getMyQuotes from '@salesforce/apex/QuotePortalController.getMyQuotes';
import downloadPdf from '@salesforce/apex/QuotePortalController.downloadPdf';

export default class QuotePortal extends LightningElement {
    selectedId;
    busy = false;

    @wire(getMyQuotes) quotes;

    get rows() {
        return (this.quotes.data || []).map((row) => ({
            ...row,
            current: String(row.id === this.selected?.id)
        }));
    }

    get selected() {
        const data = this.quotes.data || [];
        return data.find((row) => row.id === this.selectedId) || data[0];
    }

    get isEmpty() {
        return this.quotes.data && this.quotes.data.length === 0;
    }

    select(event) {
        this.selectedId = event.currentTarget.dataset.id;
    }

    async download() {
        const quote = this.selected;
        this.busy = true;
        try {
            const data = await downloadPdf({ quoteId: quote.id });
            const link = document.createElement('a');
            link.href = 'data:application/pdf;base64,' + data;
            link.download = 'Quote-' + quote.quoteNumber + '.pdf';
            link.click();
        } catch (error) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Could not download',
                    message: error.body?.message,
                    variant: 'error'
                })
            );
        } finally {
            this.busy = false;
        }
    }
}`},
{dir:'lwc/quotePortal',name:'quotePortal.html',code:`<template>
    <lightning-card title="My quotes" icon-name="standard:quotes">
        <div class="slds-p-horizontal_medium">
            <template lwc:if={quotes.error}>
                <p role="alert">Your quotes could not be loaded.</p>
            </template>
            <template lwc:if={isEmpty}>
                <p>You have no quotes yet.</p>
            </template>
            <ul class="slds-has-dividers_bottom-space">
                <template for:each={rows} for:item="quote">
                    <li key={quote.id} class="slds-item">
                        <button type="button" class="slds-button"
                            data-id={quote.id} aria-current={quote.current}
                            onclick={select}>
                            {quote.quoteNumber} · {quote.name}
                        </button>
                    </li>
                </template>
            </ul>
            <template lwc:if={selected}>
                <c-quote-timeline steps={selected.steps}></c-quote-timeline>
                <template lwc:if={selected.canDownload}>
                    <p class="slds-text-heading_medium">
                        <lightning-formatted-number value={selected.total}
                            format-style="currency"></lightning-formatted-number>
                    </p>
                    <lightning-button label="Download PDF" variant="brand"
                        icon-name="utility:download" disabled={busy}
                        onclick={download}></lightning-button>
                </template>
            </template>
        </div>
    </lightning-card>
</template>`},
{dir:'lwc/quotePortal',name:'quotePortal.js-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>68.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightningCommunity__Page</target>
        <target>lightningCommunity__Default</target>
        <target>lightning__AppPage</target>
    </targets>
</LightningComponentBundle>`},
{dir:'lwc/quoteTimeline',name:'quoteTimeline.js',code:`/**
 * Where a quote stands, as a row of steps.
 * @author Cafer Sadık Kaya
 */
import { LightningElement, api } from 'lwc';

const WORDS = {
    done: 'done',
    current: 'in progress',
    waiting: 'not started',
    stopped: 'not approved'
};

export default class QuoteTimeline extends LightningElement {
    @api steps = [];

    get items() {
        return (this.steps || []).map((step) => ({
            ...step,
            css: 'step ' + step.state,
            words: step.words ?? WORDS[step.state]
        }));
    }
}`},
{dir:'lwc/quoteTimeline',name:'quoteTimeline.html',code:`<template>
    <ol aria-label="Quote progress">
        <template for:each={items} for:item="step">
            <li key={step.label} class={step.css}>
                <strong>{step.label}</strong>
                <span>{step.words}</span>
            </li>
        </template>
    </ol>
</template>`},
{dir:'lwc/quoteTimeline',name:'quoteTimeline.css',code:`:host {
    display: block;
    margin: 1rem 0;
}
ol {
    display: flex;
}
.step {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding-top: 0.5rem;
    border-top: 4px solid var(--slds-g-color-border-1, #c9c9c9);
}
.done {
    border-color: var(--slds-g-color-success-1, #2e844a);
}
.current {
    border-color: var(--slds-g-color-accent-1, #0176d3);
}
.stopped {
    border-color: var(--slds-g-color-error-1, #ea001e);
}`},
{dir:'lwc/quoteTimeline',name:'quoteTimeline.js-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>68.0</apiVersion>
    <isExposed>false</isExposed>
</LightningComponentBundle>`},
{dir:'lwc/reviewWorkspace',name:'reviewWorkspace.js',code:`/**
 * @description Record page component: review a quote, approve it, follow it
 *              to the ERP and email its PDF.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
import { LightningElement, api, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import LightningConfirm from 'lightning/confirm';
import { publish, MessageContext } from 'lightning/messageService';
import {
    getRecord,
    notifyRecordUpdateAvailable
} from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';
import QUOTE_CHANGED from '@salesforce/messageChannel/QuoteChanged__c';
import MODIFIED from '@salesforce/schema/Quote.LastModifiedDate';
import getReview from '@salesforce/apex/QuoteReviewController.getReview';
import approve from '@salesforce/apex/QuoteApprovalService.approve';
import retry from '@salesforce/apex/QuoteApprovalService.retry';
import sendToCustomer from '@salesforce/apex/QuotePdfService.sendToCustomer';

export default class ReviewWorkspace
    extends NavigationMixin(LightningElement) {
    @api recordId;
    busy = false;
    review = {};

    @wire(MessageContext) messageContext;

    @wire(getReview, { quoteId: '$recordId' })
    wiredReview(result) {
        this.review = result;
    }

    // An edit on the record page must show in the panel too.
    @wire(getRecord, { recordId: '$recordId', fields: [MODIFIED] })
    wiredRecord({ data }) {
        if (data && this.review.data) {
            refreshApex(this.review);
        }
    }

    get view() {
        return this.review.data;
    }

    get emailDisabled() {
        return this.busy || !this.view?.email;
    }

    get emailHint() {
        return this.view?.email
            ? 'Send to ' + this.view.email
            : 'Add an email address to the quote first';
    }

    async handleApprove() {
        const warning = this.view.overLimit
            ? \` The discount is over the \${this.view.discountLimit}% limit.\`
            : '';
        const confirmed = await LightningConfirm.open({
            label: 'Approve quote',
            message:
                \`Approve quote \${this.view.quoteNumber} and send it to the \` +
                \`ERP?\${warning}\`
        });
        if (confirmed) {
            await this.run(approve, 'Quote approved', 'Approval failed');
        }
    }

    async handleRetry() {
        await this.run(retry, 'Sending again', 'Could not resend');
    }

    async handleSend() {
        const confirmed = await LightningConfirm.open({
            label: 'Email PDF',
            message: \`Email the quote PDF to \${this.view.email}?\`
        });
        if (confirmed) {
            await this.run(
                sendToCustomer, 'PDF saved and emailed', 'Sending failed'
            );
        }
    }

    async run(action, success, failure) {
        this.busy = true;
        try {
            await action({ quoteId: this.recordId });
            // Tell the record page its data changed.
            await notifyRecordUpdateAvailable(
                [{ recordId: this.recordId }]
            );
            await this.refresh();
            publish(this.messageContext, QUOTE_CHANGED, {
                recordId: this.recordId
            });
            this.toast(success, 'success');
        } catch (error) {
            this.toast(error.body?.message ?? failure, 'error');
        } finally {
            this.busy = false;
        }
    }

    refresh() {
        return refreshApex(this.review);
    }

    openLog() {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: this.view.errorLogId,
                actionName: 'view'
            }
        });
    }

    toast(title, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, variant }));
    }
}`},
{dir:'lwc/reviewWorkspace',name:'reviewWorkspace.html',code:`<template>
    <lightning-card title="Approval" icon-name="standard:quotes">
        <div class="slds-p-horizontal_medium">
            <template lwc:if={view}>
                <p class="slds-text-color_weak">
                    Quote {view.quoteNumber} · {view.accountName}
                </p>
                <p class="slds-text-heading_large">
                    <lightning-formatted-number value={view.total}
                        format-style="currency"></lightning-formatted-number>
                </p>
                <c-quote-timeline steps={view.steps}></c-quote-timeline>
                <template lwc:if={view.overLimit}>
                    <p class="note warning" data-id="discount" role="status">
                        Discount {view.discount}% is over the
                        {view.discountLimit}% limit.
                    </p>
                </template>
                <template lwc:if={view.failed}>
                    <div class="note error" data-id="failure" role="alert">
                        <p>The quote did not reach the ERP.</p>
                        <p>{view.errorMessage}</p>
                        <template lwc:if={view.errorLogId}>
                            <button type="button" class="slds-button"
                                onclick={openLog}>View error log</button>
                        </template>
                    </div>
                </template>
                <template lwc:if={view.sending}>
                    <p class="note" role="status">
                        Sending to the ERP. A failed send is retried.
                    </p>
                </template>
            </template>
            <template lwc:elseif={review.error}>
                <p class="slds-text-color_error">
                    The quote could not be loaded.
                </p>
            </template>
            <template lwc:else>
                <lightning-spinner
                    alternative-text="Loading"></lightning-spinner>
            </template>
        </div>
        <div slot="footer">
            <template lwc:if={view}>
                <template lwc:if={view.canApprove}>
                    <lightning-button variant="brand" label="Approve"
                        data-id="approve" disabled={busy} onclick={handleApprove}>
                    </lightning-button>
                </template>
                <template lwc:if={view.canRetry}>
                    <lightning-button variant="brand" label="Send to ERP again"
                        data-id="retry" disabled={busy} onclick={handleRetry}>
                    </lightning-button>
                </template>
                <template lwc:if={view.canSend}>
                    <lightning-button label="Email PDF" data-id="email"
                        class="slds-m-left_x-small" disabled={emailDisabled}
                        title={emailHint} onclick={handleSend}>
                    </lightning-button>
                </template>
                <template lwc:if={view.sending}>
                    <lightning-button label="Refresh" class="slds-m-left_x-small"
                        disabled={busy} onclick={refresh}>
                    </lightning-button>
                </template>
            </template>
        </div>
    </lightning-card>
</template>`},
{dir:'lwc/reviewWorkspace',name:'reviewWorkspace.css',code:`.note {
    margin: 0 0 0.75rem;
    padding: 0.5rem 0.75rem;
    border-left: 4px solid var(--slds-g-color-accent-1, #0176d3);
    background: var(--slds-g-color-surface-container-1, #f3f3f3);
}
.warning {
    border-color: var(--slds-g-color-warning-1, #a86403);
}
.error {
    border-color: var(--slds-g-color-error-1, #ea001e);
}`},
{dir:'lwc/reviewWorkspace',name:'reviewWorkspace.js-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle
    xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>68.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordPage</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__RecordPage">
            <objects><object>Quote</object></objects>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>`},
{dir:'lwc/reviewWorkspace/__tests__',name:'reviewWorkspace.test.js',code:`/**
 * @description Jest: runs on every commit, no org needed.
 * @author      Cafer Sadık Kaya
 * @date        2026-12-25
 */
import { createElement } from 'lwc';
import ReviewWorkspace from 'c/reviewWorkspace';
import getReview from '@salesforce/apex/QuoteReviewController.getReview';
import approve from '@salesforce/apex/QuoteApprovalService.approve';
import LightningConfirm from 'lightning/confirm';

jest.mock(
    '@salesforce/apex/QuoteReviewController.getReview',
    () => {
        const { createApexTestWireAdapter } =
            require('@salesforce/sfdx-lwc-jest');
        return { default: createApexTestWireAdapter(jest.fn()) };
    },
    { virtual: true }
);
jest.mock(
    '@salesforce/apex/QuoteApprovalService.approve',
    () => ({ default: jest.fn() }),
    { virtual: true }
);

const OPEN = {
    quoteNumber: '00000001',
    total: 100,
    discount: 0,
    discountLimit: 15,
    overLimit: false,
    canApprove: true,
    steps: []
};

function render(data) {
    const element = createElement('c-review-workspace', {
        is: ReviewWorkspace
    });
    element.recordId = '0Q0000000000001';
    document.body.appendChild(element);
    if (data) {
        getReview.emit(data);
    }
    return element;
}

const find = (element, id) =>
    element.shadowRoot.querySelector(\`[data-id="\${id}"]\`);
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('c-review-workspace', () => {
    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
        jest.clearAllMocks();
    });

    it('shows a spinner while the quote loads', () => {
        const element = render();
        expect(
            element.shadowRoot.querySelector('lightning-spinner')
        ).not.toBeNull();
        expect(find(element, 'approve')).toBeNull();
    });

    it('warns about a discount over the limit', async () => {
        const element = render({ ...OPEN, discount: 20, overLimit: true });
        await settle();
        expect(find(element, 'discount').textContent).toContain('20');
    });

    it('shows an ERP failure with a way to resend', async () => {
        const element = render({
            ...OPEN,
            canApprove: false,
            failed: true,
            canRetry: true,
            errorMessage: 'ERP answered 500'
        });
        await settle();
        expect(find(element, 'failure').textContent).toContain('500');
        expect(find(element, 'retry')).not.toBeNull();
        expect(find(element, 'approve')).toBeNull();
    });

    it('approves only after the user confirms', async () => {
        LightningConfirm.open = jest.fn().mockResolvedValue(false);
        const element = render(OPEN);
        await settle();
        find(element, 'approve').click();
        await settle();
        expect(approve).not.toHaveBeenCalled();

        LightningConfirm.open.mockResolvedValue(true);
        find(element, 'approve').click();
        await settle();
        expect(approve).toHaveBeenCalledWith({
            quoteId: '0Q0000000000001'
        });
    });
});`},
{dir:'uiBundles/accountApp/src',name:'AccountList.tsx',code:`// Multi-Framework: React, running on Salesforce.
import { useEffect, useState } from 'react';
import { createDataSDK, gql } from '@salesforce/platform-sdk';

const QUERY = gql\`
  query Accounts {
    uiapi { query { Account(first: 5) {
      edges { node { Id Name @optional { value } } }
    } } }
  }
\`;

export default function AccountList() {
    const [result, setResult] = useState(null);
    useEffect(() => {
        async function load() {
            const sdk = await createDataSDK();
            setResult(await sdk.graphql?.query({ query: QUERY }));
        }
        load();
    }, []);
    const rows = result?.data?.uiapi.query.Account.edges ?? [];
    return (
        <ul>
            {rows.map(({ node }) => (
                <li key={node.Id}>{node.Name?.value}</li>
            ))}
        </ul>
    );
}`},
{dir:'flows',name:'Discount_Approval.flow-meta.xml',view:'flow',code:`<?xml version="1.0" encoding="UTF-8"?>
<Flow xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Discount Approval</label>
    <decisions>
        <name>Discount_over_15</name>
    </decisions>
    <actionCalls>
        <name>Submit_for_approval</name>
        <faultConnector>
            <targetReference>Log_error</targetReference>
        </faultConnector>
    </actionCalls>
    <status>Active</status>
</Flow>`},
{dir:'scripts/soql',name:'openOpportunities.soql',view:'soql',code:''},
{dir:'scripts/bulk',name:'bulkLimits.apex',view:'bulk',code:`// Insert 200 quotes and watch the governor limits.
Opportunity opp = new Opportunity(
    Name = 'Bulk', StageName = 'Proposal', CloseDate = Date.today()
);
insert opp;
List<Quote> quotes = new List<Quote>();
for (Integer i = 0; i < 200; i++) {
    quotes.add(new Quote(Name = 'Bulk ' + i, OpportunityId = opp.Id));
}
insert quotes;
System.debug(Limits.getQueries());`},
{dir:'pages',name:'QuoteDocument.page',view:'docs',code:`<apex:page standardController="Quote" renderAs="pdf"
    applyHtmlTag="false" applyBodyTag="false"
    showHeader="false">
<html>
<head>
    <style>
        body { font-family: sans-serif; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border-bottom: 1px solid #ccc; padding: 6px; text-align: left; }
    </style>
</head>
<body>
    <h1>Quote {!Quote.QuoteNumber}</h1>
    <p>{!Quote.Name}</p>
    <table>
        <tr><th>Product</th><th>Quantity</th><th>Total</th></tr>
        <apex:repeat value="{!Quote.QuoteLineItems}" var="line">
            <tr>
                <td><apex:outputText value="{!line.Product2.Name}"/></td>
                <td><apex:outputText value="{!line.Quantity}"/></td>
                <td><apex:outputField value="{!line.TotalPrice}"/></td>
            </tr>
        </apex:repeat>
    </table>
    <h3>Grand total: <apex:outputField value="{!Quote.GrandTotal}"/></h3>
</body>
</html>
</apex:page>`},
{dir:'digitalExperiences/site/Customer_Portal1',name:'Customer_Portal1.digitalExperience-meta.xml',view:'site',code:`<?xml version="1.0" encoding="UTF-8"?>
<DigitalExperienceBundle
    xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Customer_Portal1</label>
</DigitalExperienceBundle>`},
{dir:'permissionsets',name:'Quote_Approver.permissionset-meta.xml',view:'access',code:`<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Quote Approver</label>
    <classAccesses>
        <apexClass>QuoteApprovalService</apexClass>
        <enabled>true</enabled>
    </classAccesses>
    <classAccesses>
        <apexClass>QuotePdfService</apexClass>
        <enabled>true</enabled>
    </classAccesses>
    <classAccesses>
        <apexClass>QuoteReviewController</apexClass>
        <enabled>true</enabled>
    </classAccesses>
    <pageAccesses>
        <apexPage>QuoteDocument</apexPage>
        <enabled>true</enabled>
    </pageAccesses>
    <customPermissions>
        <enabled>true</enabled>
        <name>Approve_Quotes</name>
    </customPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Error_Log__c.Source__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Error_Log__c.Attempts__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Error_Log__c.Message__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Error_Log__c.Quote__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Quote.ERP_Status__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Quote.PDF_Emailed_On__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <fieldPermissions>
        <editable>false</editable>
        <field>Opportunity.Discount_Review_Needed__c</field>
        <readable>true</readable>
    </fieldPermissions>
    <objectPermissions>
        <allowCreate>false</allowCreate>
        <allowDelete>false</allowDelete>
        <allowEdit>false</allowEdit>
        <allowRead>true</allowRead>
        <modifyAllRecords>false</modifyAllRecords>
        <object>Error_Log__c</object>
        <viewAllRecords>true</viewAllRecords>
    </objectPermissions>
</PermissionSet>`},
{dir:'permissionsets',name:'Quote_Portal_User.permissionset-meta.xml',code:`<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Quote Portal User</label>
    <classAccesses>
        <apexClass>QuotePortalController</apexClass>
        <enabled>true</enabled>
    </classAccesses>
    <pageAccesses>
        <apexPage>QuoteDocument</apexPage>
        <enabled>true</enabled>
    </pageAccesses>
</PermissionSet>`},
{dir:'.github/workflows',name:'validate.yml',view:'pipeline',code:`# Validates the source and runs the Apex tests in a Developer Edition org.
name: Validate
on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:
permissions:
  contents: read
jobs:
  validate:
    # Forks do not get the secret, so their pull requests are skipped.
    if: github.event_name != 'pull_request' || github.event.pull_request.head.repo.full_name == github.repository
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm install --global @salesforce/cli
      - run: echo "$SFDX_AUTH_URL" | sf org login sfdx-url --sfdx-url-stdin - --alias ci
        env:
          SFDX_AUTH_URL: \${{ secrets.SFDX_AUTH_URL }}
      - run: sf project deploy validate --source-dir force-app --test-level RunLocalTests --target-org ci --wait 30`},
{dir:'',name:'sfdx-project.json',code:`{
  "packageDirectories": [
    { "path": "force-app", "default": true }
  ],
  "sourceApiVersion": "68.0"
}`}];
// Extension → badge, colour and the language name in the status bar.
const KINDS={cls:['C','#4ec9b0','Apex'],trigger:['⚡','#e5c07b','Apex'],js:['JS','#f1d94c','JavaScript'],html:['<>','#e8734a','HTML'],xml:['XML','#7fb4f5','XML'],json:['{}','#e2c08d','JSON'],soql:['Q','#6ecbf5','SOQL'],tsx:['TS','#61dafb','TypeScript React'],apex:['A','#4ec9b0','Apex script'],page:['VF','#c586c0','Visualforce'],'digitalExperience-meta':['XP','#73c991','Experience'],md:['M↓','#7fb4f5','Markdown'],css:['#','#42a5f5','CSS'],yml:['Y','#c586c0','YAML']};
const ext=n=>n.endsWith('.digitalExperience-meta.xml')?'digitalExperience-meta':n.split('.').pop();
const kind=n=>KINDS[ext(n)];
const icon=n=>{const k=kind(n),i=document.createElement('i');i.className='ficon';i.style.color=k[1];i.textContent=k[0];i.setAttribute('aria-hidden','true');return i};
const path=f=>!f.dir?f.name:(f.dir.startsWith('scripts')?'':'force-app › main › default › ')+f.dir.replaceAll('/',' › ')+' › '+f.name;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// The first rule that matches wins; anything left stays in the plain colour.
const CODE=[['comment',/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*/],['str',/'[^'\n]*'|"[^"\n]*"|`[^`]*`?/],['ann',/@\w+/],['num',/\b\d+(?:\.\d+)?\b/],['ctl',/\b(?:return|if|else|for|while|import|export|default|from|await|try)\b/],['kw',/\b(?:public|private|static|with|sharing|class|void|trigger|on|before|after|insert|update|extends|true|false|new|const|async|function|null)\b/],['type',/\b[A-Z]\w*\b/],['fn',/\b[a-z]\w*(?=\s*\()/],['var',/\b[a-zA-Z_$]\w*\b/]];
const MARKUP=[['comment',/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//],['punct',/<\/?|\/?>|<\?|\?>/],['str',/"[^"\n]*"/],['var',/\{[^}\n]*\}/],['attr',/[\w:-]+(?==)/],['tg',/(?<=<\/?|<\?)[\w:-]+/]];
const SOQL=[['str',/'[^'\n]*'/],['ctl',/\b(?:SELECT|FROM|WHERE|ORDER|BY|LIMIT|DESC|ASC|AND)\b/],['num',/\b\d+\b/],['var',/\b\w+\b/]];
const RULES={css:[['comment',/\/\*[\s\S]*?\*\//],['str',/'[^'\n]*'|"[^"\n]*"/],['attr',/[\w-]+(?=:\s)/],['num',/\b\d+(?:\.\d+)?(?:rem|px|%)?/]],md:[['kw',/#[^\n]*/]],yml:[['comment',/#[^\n]*/],['str',/"[^"\n]*"/],['attr',/[\w-]+(?=:)/]],soql:SOQL,apex:CODE,page:MARKUP,'digitalExperience-meta':MARKUP,tsx:CODE,cls:CODE,trigger:CODE,js:CODE,html:MARKUP,xml:MARKUP,json:[['attr',/"[^"\n]*"(?=\s*:)/],['str',/"[^"\n]*"/],['kw',/\b(?:true|false|null)\b/],['num',/\b\d+\b/]]};
function highlight(text,name){const rules=RULES[ext(name)],re=new RegExp(rules.map(r=>'('+r[1].source+')').join('|'),'g');let out='',last=0,m;
while((m=re.exec(text))){const i=m.slice(1).findIndex(x=>x!==undefined);out+=esc(text.slice(last,m.index))+'<span class="'+rules[i][0]+'">'+esc(m[0])+'</span>';last=re.lastIndex}
return out+esc(text.slice(last))}
let current=0,typingTimer=0;const codeEl=$('#code-content'),gutter=$('#gutter'),tree=$('#explorer'),view=$('#view'),tabs=$('#file-tab'),shell=$('.terminal-shell');
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const press=(cls,text,fn)=>{const b=make('button',cls,text);b.type='button';b.onclick=fn;return b};
// Per-line coverage from the Apex test run in the dev org on 2026-12-26: [covered, not covered].
const COVERAGE={"QuoteBulkHandler.cls":[[8,11,12,13,15,16,17,18,20,26,29,32,33,34,35,37,38,40,41,53,54,55,56,58,59,60,62,63,65,66,67,68,69,70,73],[42,43]],"ErpQuoteService.cls":[[9,10,11,13,14,15,17,18,19,20,22,23,24],[]],"QuoteApprovalService.cls":[[9,10,11,13,14,22,23,27,28,29,30,32,33],[15,16,24]],"ErpQuoteJob.cls":[[12,13,14,17,19,20,22,23,24,25,26,28,29,30,32,34,36,39,40,41,42],[43]],"QuoteStatusAction.cls":[[19,20,21,22,24,26,27,29,30,31,32,33,35],[]],"QuoteApprovedTrigger.trigger":[[7],[]],"QuoteTrigger.trigger":[[9],[]],"QuotePdfService.cls":[[9,10,11,13,14,15,17,18,21,22,24,25,26,27,28,29,31,32,33,34,35,36,37,38,39,40,41,48,50,51],[43,44,53,54,55]],"QuoteSelector.cls":[[9,10,12,17,20,21,23,25,26,28,32,33,36,42,43,45,50,51,53,58,59,61,68,69,71],[]],"OpportunitySelector.cls":[[7,8,10],[]],"ErpQuoteFinalizer.cls":[[11,12,13,16,17,23,24,25],[18]],"QuoteConfig.cls":[[9,10,12,13,16,17],[]],"ErrorLogger.cls":[[8,11,12,13,14,15,16,18,20],[]],"QuoteDomain.cls":[[10,13,14,15,16,17,20,24,27,28,29,30,31,34],[]],"QuoteApprovedTriggerHandler.cls":[[8,9,10,11,13],[]],"QuoteTriggerHandler.cls":[[8,9,12,13,14,18,19,20,21,25,26,27,29,30,31,36,37],[]],"TriggerHandler.cls":[[8,10,11,14,15,18,19,20,22,23,24,26,27,29,30,32,33,35,36],[41,43,45,47,49]],"ErpFailureLog.cls":[[8,15,16,17,19,20,26,27,28,33,34,36,39,40,44,45,46,47,48,49],[21,22,37]],"QuotePortalController.cls":[[8,9,17,18,19,34,35,36,37,38,40,41,42,43,44,45,46,47,48,49,51,56,57,58,59,60,64,68,69,70,71,72,73,74,75,76,78,79,80,85,86,87,89,91,93],[]],"ErrorLogSelector.cls":[[8,9,11],[]],"ErpStatus.cls":[[8,11,12,13,15],[16,17]],"QuoteReviewController.cls":[[7,8,15,16,17,18,41,42,43,44,45,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,66,67,71,72,73,74,75,76,77,78,79,80,81,82,83,84,87,88,90,91],[85,89]]};let covering=false;
// Code, with folding: a line ending in "{" folds up to the "}" at the same indent.
const folded=new Set();
// Cut highlighted HTML into lines, closing and reopening a colour that runs over several.
function htmlLines(html){const out=[];let open='';for(const part of html.split('\n')){const line=open+part,tags=line.match(/<span class="[^"]*">|<\/span>/g)||[],stack=[];tags.forEach(t=>t==='</span>'?stack.pop():stack.push(t));out.push(line+'</span>'.repeat(stack.length));open=stack.join('')}return out}
function drawCode(text,done){const f=FILES[current],lines=text.split('\n'),shown=[],heads=[];
for(let i=0;i<lines.length;i++){let end=-1;const line=lines[i];
if(done&&/\{\s*$/.test(line)){const pad=line.match(/^\s*/)[0];end=lines.findIndex((l,j)=>j>i&&l.startsWith(pad+'}'))}
heads.push({i,fold:end>i+1});if(end>i+1&&folded.has(i)){shown.push(line+' …');i=end-1}else shown.push(line)}
const html=htmlLines(highlight(shown.join('\n'),f.name));
codeEl.replaceChildren(...heads.map(({i,fold},n)=>{const row=make('div','cl'),num=make('span','ln'),txt=make('span','lt'),hits=covering&&COVERAGE[f.name];
if(hits)row.classList.add(...hits[0].includes(i+1)?['cov']:hits[1].includes(i+1)?['unc']:[]);
if(fold){const shut=folded.has(i),b=press('fold',shut?'›':'⌄',()=>{shut?folded.delete(i):folded.add(i);drawCode(f.code,true)});b.setAttribute('aria-label',(shut?'Unfold':'Fold')+' line '+(i+1));b.setAttribute('aria-expanded',String(!shut));num.append(b)}
num.append(String(i+1));txt.innerHTML=html[n]||' ';row.append(num,txt);return row}));
gutter.hidden=true;$('#editor-status').textContent=`${kind(f.name)[2]}  UTF-8  Ln ${lines.length}`}
// Word wrap, on unless the visitor turns it off.
const wrapBtn=$('#wrap-toggle');wrapBtn.onclick=()=>{const on=codeEl.parentNode.classList.toggle('nowrap')===false;wrapBtn.setAttribute('aria-pressed',String(on))};
// Flow view, in the manner of a metadata visualizer.
const STEPS={start:['Record-triggered','Quote is updated','Runs when a quote is saved with a changed discount.'],check:['Decision','Discount over 15%?','Reads the total discount of the quote.'],auto:['Update records','Mark as approved','Small discounts go through without waiting.'],ask:['Action','Submit for approval','Sends the quote to the approver or their stand-in.'],fault:['Fault path','Log error, notify admin','If the submit fails, nobody is left guessing.']};
function flowView(){const info=make('p','vinfo','Select a step to see what it does.');
const node=(k,cls)=>{const [type,name,text]=STEPS[k],b=press('fnode '+(cls||k),null,()=>{view.querySelectorAll('.fnode').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true');info.textContent=name+': '+text});b.append(make('small','',type),make('strong','',name));return b};
const arrow=t=>make('div','farrow',t||''),col=(...e)=>{const c=make('div','fcol');c.append(...e);return c};
const paths=make('div','fpaths');paths.append(col(arrow('No'),node('auto'),arrow(),make('div','fend','End')),col(arrow('Yes'),node('ask'),arrow(),make('div','fend','End')),col(arrow('Fault'),node('fault'),arrow(),make('div','fend','End')));
const chart=col(node('start'),arrow(),node('check'),paths);chart.classList.add('flow');
return [chart,info]}
// Query page, in the manner of SOQL Builder. The rows are made-up sample data.
const DATA={
Opportunity:{fields:['Name','StageName','Amount'],where:[['All rows',''],['Open only','IsClosed = false',r=>r.StageName!=='Closed Won'],['Amount over 10000','Amount > 10000',r=>r.Amount>10000]],rows:[{Name:'Sample renewal',StageName:'Proposal',Amount:18000},{Name:'Sample pilot',StageName:'Qualification',Amount:6500},{Name:'Sample rollout',StageName:'Closed Won',Amount:42000}]},
Account:{fields:['Name','Industry','BillingCity'],where:[['All rows',''],['Technology only',"Industry = 'Technology'",r=>r.Industry==='Technology']],rows:[{Name:'Sample Account A',Industry:'Technology',BillingCity:'Ankara'},{Name:'Sample Account B',Industry:'Retail',BillingCity:'Izmir'},{Name:'Sample Account C',Industry:'Technology',BillingCity:'Istanbul'}]},
Case:{fields:['CaseNumber','Status','Priority'],where:[['All rows',''],['High priority',"Priority = 'High'",r=>r.Priority==='High']],rows:[{CaseNumber:'00001001',Status:'New',Priority:'High'},{CaseNumber:'00001002',Status:'Working',Priority:'Low'},{CaseNumber:'00001003',Status:'Escalated',Priority:'High'}]}};
const query={object:'Opportunity',fields:['Name','StageName','Amount'],where:1};
const soqlText=()=>{const d=DATA[query.object],w=d.where[query.where][1];return 'SELECT '+(query.fields.join(', ')||'Id')+'\nFROM '+query.object+(w?'\nWHERE '+w:'')+'\nORDER BY '+(query.fields[0]||'Id')+'\nLIMIT 10'};
function soqlView(){const d=DATA[query.object],text=make('pre','vquery'),out=make('div','vrows');text.innerHTML=highlight(soqlText(),'q.soql');
const pick=(label,options,value,fn)=>{const l=make('label','vpick',label),sel=make('select');options.forEach((o,i)=>{const x=make('option','',o);x.value=i;sel.append(x)});sel.value=value;sel.onchange=()=>fn(+sel.value);l.append(sel);return l};
const names=Object.keys(DATA),form=make('div','vform');
form.append(pick('From',names,names.indexOf(query.object),i=>{query.object=names[i];query.fields=[...DATA[names[i]].fields];query.where=0;render(soqlView)}),pick('Where',d.where.map(w=>w[0]),query.where,i=>{query.where=i;render(soqlView)}));
const boxes=make('div','vfields');d.fields.forEach(n=>{const l=make('label'),c=make('input');c.type='checkbox';c.checked=query.fields.includes(n);c.onchange=()=>{query.fields=d.fields.filter(x=>x===n?c.checked:query.fields.includes(x));render(soqlView)};l.append(c,n);boxes.append(l)});
const run=press('vrun','▶ Run query',()=>{const test=d.where[query.where][2],cols=query.fields.length?query.fields:['Id'],table=make('table'),head=make('tr');head.append(...cols.map(c=>make('th','',c)));table.append(head);
const rows=d.rows.filter(r=>!test||test(r));rows.forEach(r=>{const tr=make('tr');tr.append(...cols.map(c=>make('td','',String(r[c]??'—'))));table.append(tr)});out.replaceChildren(make('p','vinfo',rows.length+' rows of sample data'),table)});
return [form,boxes,text,run,out]}
const render=build=>view.replaceChildren(...build());
// Bulk page: what the same trigger logic costs when it is, and is not, bulk safe.
const BULK={size:200,safe:false};
function bulkView(){const {size,safe}=BULK,batches=Math.ceil(size/200),per=Math.min(size,200),used=safe?[1,1]:[per,per],ok=used[0]<=100&&used[1]<=150;
const seg=(items,key)=>{const g=make('div','lstates');items.forEach(([v,label])=>{const b=press('',label,()=>{BULK[key]=v;render(bulkView)});b.setAttribute('aria-pressed',String(BULK[key]===v));g.append(b)});return g};
const meter=(label,n,max)=>{const row=make('div','meter'+(n>max?' over':'')),bar=make('div','mbar'),fill=make('div');fill.style.width=Math.min(100,n/max*100)+'%';bar.append(fill);row.append(make('span','',label+': '+n+' / '+max),bar);return row};
return [make('p','vinfo','Records saved at once'),seg([[1,'1'],[200,'200'],[10000,'10,000']],'size'),make('p','vinfo','How the handler is written'),seg([[false,'Query inside the loop'],[true,'Bulk safe']],'safe'),
make('p','vinfo',batches+(batches>1?' trigger batches':' trigger batch')+' of up to 200 records. Limits below are per batch.'),meter('SOQL queries',used[0],100),meter('DML statements',used[1],150),
make('p','vresult '+(ok?'good':'bad'),ok?'Saved. '+size.toLocaleString('en-US')+' records went through.':'System.LimitException: Too many SOQL queries: 101')]}
// Document page: one Visualforce page, three output formats.
const DOC={type:'pdf'};
const FORMATS={pdf:['PDF','renderAs="pdf"','A fixed page layout, the usual choice for a quote sent to a customer.'],excel:['Excel','contentType="application/vnd.ms-excel#quote.xls"','Excel opens the page’s HTML table. It is not a true .xlsx file.'],word:['Word','contentType="application/msword#quote.doc"','Word opens the page’s HTML. It is not a true .docx file.']};
const LINES=[['Sample license',10,'12,000'],['Sample support',1,'4,000'],['Sample training',2,'2,000']];
function docsView(){const f=FORMATS[DOC.type],g=make('div','lstates'),sheet=make('div','sheet '+DOC.type),table=make('table');
Object.entries(FORMATS).forEach(([k,v])=>{const b=press('',v[0],()=>{DOC.type=k;render(docsView)});b.setAttribute('aria-pressed',String(DOC.type===k));g.append(b)});
[['Product','Quantity','Total'],...LINES].forEach((r,i)=>{const tr=make('tr');tr.append(...r.map(c=>make(i?'td':'th','',String(c))));table.append(tr)});
if(DOC.type!=='excel')sheet.append(make('h4','','Quote 00000001'),make('p','','Sample Account A · valid for 30 days'));sheet.append(table);if(DOC.type!=='excel')sheet.append(make('p','total','Total 18,000'));
const code=make('pre','vquery');code.innerHTML=highlight('<apex:page standardController="Quote"\n    '+f[1]+'>','q.page');
return [g,code,sheet,make('p','vinfo',f[2])]}
// Experience Cloud page: the same data seen by a guest and by a signed-in customer.
const SITE={user:'customer',tab:'Home'};
function siteView(){const g=make('div','lstates');[['guest','Guest'],['customer','Signed-in customer']].forEach(([k,label])=>{const b=press('',label,()=>{SITE.user=k;render(siteView)});b.setAttribute('aria-pressed',String(SITE.user===k));g.append(b)});
const site=make('div','site'),nav=make('div','snav'),body=make('div','sbody'),guest=SITE.user==='guest';
nav.append(make('strong','','Customer Portal'));['Home','My quotes','Support'].forEach(t=>{const b=press('',t,()=>{SITE.tab=t;render(siteView)});b.setAttribute('aria-pressed',String(SITE.tab===t));nav.append(b)});
if(SITE.tab==='Home')body.append(make('h4','',guest?'Welcome':'Welcome back, Sample User'),make('p','',guest?'Sign in to see your quotes and cases.':'You have 1 quote waiting and 1 open case.'));
else if(guest)body.append(make('h4','','Sign in required'),make('p','','Guest users see no records: sharing rules and the guest profile block them.'));
else if(SITE.tab==='My quotes')body.append(make('h4','','My quotes'),make('p','','00000001 · 18,000 · Ready for your signature'));
else body.append(make('h4','','Support'),make('p','','Case 00001002 · Working · We replied yesterday.'));
site.append(nav,body);return [g,site,make('p','vinfo','LWCs appear here when their targets include lightningCommunity__Page.')]}
// README: what the project is, and which file shows what.
const openFile=name=>{source=false;show(FILES.findIndex(f=>f.name===name),false)};
const MAP=[['Apex service and permissions','QuoteApprovalService.cls'],['Data for the review panel','QuoteReviewController.cls'],['Bulk safe trigger logic','QuoteBulkHandler.cls'],['Platform event subscriber','QuoteApprovedTrigger.trigger'],['Queueable with retry','ErpQuoteJob.cls'],['Selector layer','QuoteSelector.cls'],['Domain rules','QuoteDomain.cls'],['Central error logging','ErrorLogger.cls'],['Queueable Finalizer','ErpQuoteFinalizer.cls'],['Custom Metadata limits','QuoteConfig.cls'],['Test data factory','TestDataFactory.cls'],['Customer portal service','QuotePortalController.cls'],['Portal LWC: quotes and PDF','quotePortal.js'],['Quote timeline LWC','quoteTimeline.js'],['Error log and alert','ErpFailureLog.cls'],['REST callout, Named Credential','ErpQuoteService.cls'],['Tests with a callout mock','ErpQuoteServiceTest.cls'],['LWC: record data, toast, navigation, message channel','reviewWorkspace.js'],['Jest test for the component','reviewWorkspace.test.js'],['Flow','Discount_Approval.flow-meta.xml'],['Agentforce action','QuoteStatusAction.cls'],['React on Multi-Framework','AccountList.tsx'],['Documents with Visualforce','QuoteDocument.page'],['Customer portal','Customer_Portal1.digitalExperience-meta.xml'],['Who can do what','Quote_Approver.permissionset-meta.xml'],['CI/CD pipeline','validate.yml']];
function readmeView(){const list=make('ul','vmap');MAP.forEach(([what,name])=>{const li=make('li');li.append(make('span','',what),press('vlink',name.startsWith('Customer_Portal')?'Customer_Portal1':name,()=>openFile(name)));list.append(li)});
const tiles=make('div','dtiles');[['54','components deployed'],['34','Apex tests pass'],['93%','code coverage']].forEach(([n,t])=>{const d=make('div');d.append(make('b','',n),make('span','',t));tiles.append(d)});
const flow=make('ol','dflow');[['Salesforce','A quote gets a discount over 15%','The trigger checks a review box on the opportunity.','QuoteBulkHandler.cls'],['Approver','Approves on the record page','Only a user with the custom permission can, also by editing the field.','reviewWorkspace.js'],['Platform event','Quote_Approved__e is published','The screen does not wait for the ERP.','QuoteApprovedTrigger.trigger'],['Queueable','Sends the quote to the ERP','Three attempts, then an error log, an alert and a resend button.','ErpQuoteJob.cls'],['ERP (simulated)','Receives it through a Named Credential','No password is kept in the code.','ErpQuoteService.cls']].forEach(([tag,title,text,file],i)=>{const li=make('li','d'+i);li.append(make('small','',tag),make('strong','',title),make('span','',text),press('vlink',file,()=>openFile(file)));flow.append(li)});
const side=make('p','','Also: an approved quote can be emailed to the customer as a PDF ('),link=press('vlink','QuotePdfService.cls',()=>openFile('QuotePdfService.cls'));side.append(link,').');
return [make('p','vsample','Sample project'),make('h4','','Quote to approval'),make('p','','Sales teams approve discounts in chat messages and re-type quotes into the ERP. This sample project puts both inside Salesforce.'),tiles,make('h5','','How it works'),flow,side,make('h5','','What each file shows'),list,make('p','vinfo','Made-up data. Deployed and tested in a Developer Edition org; the ERP is only simulated. The Flow, React and Experience Site files are illustrations and are not in the GitHub repository.')]}
// Test results and pipeline runs are staged, and say so.
// Rings like a deployment status page: how many of how many, and whether it passed.
const ring=(title,total)=>{const box=make('div','ringbox'),dial=make('div','ring'),num=make('b'),state=make('em');dial.append(num);box.append(dial,make('span','',title),state);
const set=(done,failed=0)=>{dial.style.setProperty('--p',done/total*100+'%');dial.classList.toggle('bad',failed>0);num.textContent=done+'/'+total;state.textContent=failed?failed+' failed':done===total?'Succeeded':done?'In progress':'Pending';state.className=failed?'bad':done===total?'ok':''};set(0);return {box,set,total}};
const stage=(label,rows,note,dials=[])=>{const out=make('ul','vrun-list'),rings=make('div','rings'),all=dials.map(([t,n])=>ring(t,n)),go=press('vrun','▶ '+label,()=>{go.disabled=true;out.replaceChildren();all.forEach(r=>r.set(0));let i=0;(function next(){if(!out.isConnected&&i)return;if(i===rows.length){go.disabled=false;return}out.append(make('li','',rows[i++]));all.forEach(r=>r.set(Math.round(r.total*i/rows.length)));setTimeout(next,reduced.matches?0:600)})()});all.forEach(r=>rings.append(r.box));return [go,...(all.length?[rings]:[]),out,make('p','vinfo',note)]};
const testsView=()=>stage('Run tests',['✓ sendsTheQuote','✓ throwsWhenTheErpFails','✓ givesUpAfterTheThirdAttempt','✓ doesNotLogWhileARetryIsLeft','✓ refusesApprovalWithoutThePermission','✓ approvesAndTellsTheErp','✓ tellsTheAgentTheStatus','✓ handlesTwoHundredQuotes','✓ logsAndMovesOnWhenTheJobDies','9 passed in this class'],'Replay of a real run in a Developer Edition org on 2026-12-26 (project: 34 tests, 93% coverage). Use “Show source” for the test class.',[['Apex tests in this class',9]]);
const pipelineView=()=>stage('Run on a pull request',['✓ Checkout','✓ Install Salesforce CLI','✓ Log in to UAT with a stored secret','✓ Validate deployment and run local tests','Ready to merge'],'Simulated run; the totals are those of the real deployment on 2026-12-26. Use “Show source” for the workflow file.',[['Components',54],['Apex tests',34]]);
const ROLE={who:'Sales rep'};
const ACCESS={'Sales rep':[['See own quotes',1],['Change the discount',1],['Approve a quote',0],['See the ERP credential',0]],'Approver':[['See the team’s quotes',1],['Change the discount',1],['Approve a quote',1],['See the ERP credential',0]],'Portal customer':[['See their own quotes',1],['See other customers’ quotes',0],['Approve a quote',0],['See the discount history',0]]};
function accessView(){const g=make('div','lstates'),list=make('ul','vrun-list');Object.keys(ACCESS).forEach(k=>{const b=press('',k,()=>{ROLE.who=k;render(accessView)});b.setAttribute('aria-pressed',String(ROLE.who===k));g.append(b)});
ACCESS[ROLE.who].forEach(([what,ok])=>list.append(make('li',ok?'':'no',(ok?'✓ ':'✕ ')+what)));
return [g,list,make('p','vinfo','The design of this sample: sharing decides which records, the permission set decides who may approve.')]}
const VIEWS={readme:readmeView,tests:testsView,pipeline:pipelineView,access:accessView,flow:flowView,soql:soqlView,bulk:bulkView,docs:docsView,site:siteView};
// Live preview of the LWC beside its code. It follows the title typed in the .html file.
const preview=$('#preview'),PREVIEW={state:'data',title:'Approval',form:'desk',status:'Ready for review'};
const setTitle=v=>{const h=FILES.find(x=>x.name==='reviewWorkspace.html');h.code=h.code.replace(/title="[^"]*"/,()=>'title="'+v.replace(/["<>]/g,'')+'"');if(FILES[current]===h)drawCode(h.code,true)};
function drawPreview(){const screen=make('div','lscreen '+PREVIEW.form),head=make('div','lrecord'),card=make('div','lcard'),title=make('div','lhead',PREVIEW.title),body=make('div','lbody'),toast=make('p','ltoast');toast.hidden=true;toast.setAttribute('role','status');
head.append(make('small','','Quote'),make('strong','','00000001 · Sample renewal'),make('span','','Total 18,000 · Discount 20%'));card.append(title,body);
const decide=(status,message)=>{PREVIEW.state='load';drawPreview();setTimeout(()=>{PREVIEW.state='data';PREVIEW.status=status;drawPreview(message)},reduced.matches?0:900)};
if(PREVIEW.state==='data'){const acts=make('div','lacts'),draft=PREVIEW.status==='Ready for review',failed=PREVIEW.status==='ERP send failed';
if(draft)acts.append(press('primary','Approve',()=>decide('Sending to the ERP','Quote approved.')));
else if(failed)acts.append(press('primary','Send to ERP again',()=>decide('Sending to the ERP','Sending again.')));
else acts.append(press('','Refresh',()=>decide('ERP send failed','The send failed after three attempts.')));
if(!draft)acts.append(press('','Reset',()=>{PREVIEW.status='Ready for review';drawPreview()}));
body.append(make('p','lbadge',PREVIEW.status),make('p','',draft?'Discount 20% is over the 15% limit.':failed?'The quote did not reach the ERP.':'A failed send is retried.'),acts)}
else if(PREVIEW.state==='load')body.append(make('div','lspin'));
else body.append(make('p','lnote','The quote could not be loaded.'));
screen.append(head,card,toast);
const group=(items,key)=>{const g=make('div','lstates');items.forEach(([k,label])=>{const b=press('',label,()=>{PREVIEW[key]=k;drawPreview()});b.setAttribute('aria-pressed',String(PREVIEW[key]===k));g.append(b)});return g};
const input=make('input');input.value=PREVIEW.title;input.maxLength=40;input.oninput=()=>{PREVIEW.title=input.value;title.textContent=input.value;setTitle(input.value)};
const label=make('label','vpick','Card title');label.append(input);
preview.replaceChildren(make('b','','Live Preview'),group([['desk','Desktop'],['phone','Phone']],'form'),screen,group([['data','Data'],['load','Loading'],['error','Error']],'state'),label,make('p','vinfo','Sample data. Nothing is sent to an org.'));
if(typeof arguments[0]==='string'){toast.textContent=arguments[0];toast.hidden=false}}
function setPreview(f){const on=f&&f.dir==='lwc/reviewWorkspace'&&!f.name.endsWith('.xml');preview.hidden=!on;if(on)drawPreview()}
// Open tabs, newest last; three fit.
let opened=[],source=false;
function drawTabs(){if(current>=0)$('#file-pick').value=current;tabs.replaceChildren(...opened.map(n=>{const f=FILES[n],wrap=make('span','t'+(n===current?' on':'')),go=press('tname',null,()=>show(n,false));go.append(icon(f.name),make('span','',f.name));
const x=press('tclose','×',()=>{opened=opened.filter(o=>o!==n);if(n===current)opened.length?show(opened[opened.length-1],false):empty();else drawTabs()});x.setAttribute('aria-label','Close '+f.name);wrap.append(go,x);return wrap}))}
function empty(){clearTimeout(typingTimer);current=-1;setPreview();drawTabs();view.hidden=false;gutter.hidden=codeEl.parentNode.hidden=true;view.replaceChildren(make('p','vinfo','Pick a file in the explorer.'));$('#file-crumb').textContent='force-app';$('#editor-status').textContent='';tree.querySelectorAll('.file').forEach(b=>b.setAttribute('aria-current','false'))}
// Show one file; "type" replays the typing and moves on to the next code file.
function show(n,type){clearTimeout(typingTimer);if(n!==current)folded.clear();current=n;const f=FILES[n];
if(!opened.includes(n))opened=[...opened,n].slice(type?-1:-3);drawTabs();$('#file-crumb').textContent=path(f);
tree.querySelectorAll('.file').forEach(b=>b.setAttribute('aria-current',b.dataset.n==n?'true':'false'));
const visual=f.view&&!source;view.hidden=!visual;gutter.hidden=true;codeEl.parentNode.hidden=!!visual;
setPreview(f);$('#view-switch').hidden=!f.view||f.view==='soql';$('#view-switch').textContent=source?'Show preview':'Show source';
if(visual){render(VIEWS[f.view]);$('#editor-status').textContent={flow:'Flow  Diagram',soql:'SOQL  Sample data',bulk:'Apex  Limits demo',docs:'Visualforce  Preview',site:'Experience  Preview',readme:'Markdown  Preview',tests:'Apex  Tests',pipeline:'CI  Simulated',access:'Security  Preview'}[f.view];return}
if(!type||reduced.matches){drawCode(f.code,true);return}let at=0;(function tick(){if(document.hidden){typingTimer=setTimeout(tick,350);return}at=Math.min(f.code.length,at+2);drawCode(f.code.slice(0,at),at>=f.code.length);typingTimer=at<f.code.length?setTimeout(tick,34):setTimeout(()=>{let m=n;if(preview.contains(document.activeElement))return;do m=(m+1)%FILES.length;while(FILES[m].view);opened=[];show(m,true)},4200)})()}
$('#view-switch').onclick=()=>{source=!source;show(current,false)};
const groups=new Map([['',tree]]);FILES.forEach((f,n)=>{const dir=f.dir;if(!groups.has(dir)){const box=make('div','fgroup'),head=press('folder',null,()=>{const shut=!box.hidden;box.hidden=shut;head.setAttribute('aria-expanded',String(!shut));head.firstChild.textContent=shut?'›':'⌄'});head.setAttribute('aria-expanded','true');head.title=dir;head.append(make('i','','⌄'),make('span','',dir));tree.append(head,box);groups.set(dir,box)}const b=press(f.dir?'file':'file root',null,()=>{source=false;show(n,false)});b.dataset.n=n;b.title=f.name;b.append(icon(f.name),make('span','',f.name));groups.get(dir).append(b)});
// Phones have no explorer, so a list picks the file.
const picker=$('#file-pick');FILES.forEach((f,n)=>{const o=make('option','',f.name.startsWith('Customer_Portal')?'Experience Site (Customer_Portal1)':f.name);o.value=n;picker.append(o)});picker.onchange=()=>{source=false;show(+picker.value,false)};
// Claude panel: close it, bring it back.
const claude=$('.cpanel'),claudeBtn=$('#claude-toggle'),setClaude=open=>{claude.classList.toggle('closed',!open);claudeBtn.setAttribute('aria-pressed',String(open))};
// Where the preview took the chat's place, the button swaps them back.
claudeBtn.onclick=()=>{if(!preview.hidden&&!claude.classList.contains('closed')&&getComputedStyle(claude).display==='none')preview.hidden=true;else setClaude(claude.classList.contains('closed'))};$('#claude-close').onclick=()=>setClaude(false);
// Full view, so the query page and the flow have room.
const big=$('#maximize'),setBig=on=>{shell.classList.toggle('max',on);document.body.classList.toggle('noscroll',on);big.setAttribute('aria-pressed',String(on));big.title=on?'Close':'Enlarge';big.setAttribute('aria-label',on?'Close the large window':'Enlarge the code window');if(on)clearTimeout(typingTimer),current>=0&&!FILES[current].view&&drawCode(FILES[current].code,true)};
big.onclick=()=>setBig(!shell.classList.contains('max'));addEventListener('keydown',e=>{if(e.key==='Escape'&&shell.classList.contains('max'))setBig(false)});
// Coverage colours, like the Salesforce extension's status bar switch.
$('#coverage').onclick=e=>{covering=!covering;e.currentTarget.setAttribute('aria-pressed',String(covering));if(!covering){if(!FILES[current].view||source)drawCode(FILES[current].code,true);return}
if(!COVERAGE[FILES[current].name]){const n=FILES.findIndex(f=>f.name==='QuoteApprovalService.cls');opened.includes(n)||opened.push(n);source=true;show(n,false)}else{source=true;show(current,false)}};
// The open-org button: this window is only a demo.
const DEMO={en:'This is only a demo — no org is opened.',tr:'Bu yalnızca bir demo — org açılmıyor.',de:'Nur eine Demo — es wird keine Org geöffnet.',fr:'Ceci n’est qu’une démo — aucune org n’est ouverte.',es:'Es solo una demo: no se abre ninguna org.'};
LANG_MORE.tables(DEMO);
let toastTimer=0;$('#open-org').onclick=()=>{const t=$('#toast');t.textContent=DEMO[document.documentElement.lang]||DEMO.en;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3500)};
// Drag the bottom right corner to resize the window; double-click restores it.
const grip=$('#grip'),editor=$('.editor'),sized=on=>shell.classList.toggle('sized',on);
grip.onpointerdown=e=>{e.preventDefault();grip.setPointerCapture(e.pointerId);sized(true);const x=e.clientX,y=e.clientY,w=$('#terminal').offsetWidth,h=editor.offsetHeight,left=shell.getBoundingClientRect().left;
grip.onpointermove=m=>{$('#terminal').style.width=Math.max(340,Math.min(w+m.clientX-x,document.documentElement.clientWidth-left-8))+'px';shell.style.setProperty('--eh',Math.max(180,Math.min(h+m.clientY-y,innerHeight*.85))+'px')};
grip.onpointerup=grip.onpointercancel=()=>grip.onpointermove=null};
grip.ondblclick=()=>{sized(false);$('#terminal').style.width='';shell.style.removeProperty('--eh')};
// One side panel at a time; pressing the open one closes it.
const panels=[[$('#explorer-toggle'),tree],[$('#search-toggle'),$('#find')],[$('#git-toggle'),$('#scm')],[$('#ext-toggle'),$('#ext')]];
panels.forEach(([btn,panel])=>btn.onclick=()=>{const show=panel.classList.contains('closed');panels.forEach(([b,p])=>{const on=show&&p===panel;p.classList.toggle('closed',!on);b.setAttribute('aria-expanded',String(on))});if(show&&panel.id==='find')query0.focus()});
// Search: every line of the sample files; a result opens the source at that line.
const query0=$('#find-q'),found=$('#find-out'),count=$('#find-count');
const jump=(n,i)=>{opened.includes(n)||opened.push(n);source=true;folded.clear();show(n,false);folded.clear();drawCode(FILES[n].code,true);const row=codeEl.children[i];if(row){row.classList.add('hit');row.scrollIntoView({block:'nearest'})}};
query0.oninput=()=>{const q=query0.value.trim().toLowerCase(),hits=[];if(q.length>1)FILES.forEach((f,n)=>f.code.split('\n').forEach((line,i)=>{if(line.toLowerCase().includes(q))hits.push([n,i,line.trim()])}));
count.textContent=q.length<2?'Type at least two letters.':hits.length?hits.length+' results'+(hits.length>40?', first 40 shown':''):'No results';
found.replaceChildren(...hits.slice(0,40).map(([n,i,line])=>{const b=press('',null,()=>jump(n,i)),at=Math.max(0,line.toLowerCase().indexOf(q)-12);b.append(make('small','',FILES[n].name+':'+(i+1)),make('span','',(at?'…':'')+line.slice(at,at+60)));return b}))};
show(0,true);reduced.addEventListener('change',()=>{if(current>=0)show(current,!reduced.matches)});

// Side panels can be dragged wider or narrower; double-click restores the default.
for(const [ids,side] of [[['#explorer','#find','#scm','#ext'],1],[['.cpanel'],-1]]){const group=ids.map($).sort((p,q)=>p.compareDocumentPosition(q)&4?-1:1),bar=make('div','split'),shown=()=>group.find(p=>p.offsetWidth);
bar.tabIndex=0;bar.setAttribute('role','separator');bar.setAttribute('aria-orientation','vertical');bar.setAttribute('aria-label',(side>0?'Side bar':'Claude panel')+' width');bar.title='Drag to resize, double-click to reset';
side>0?group.at(-1).after(bar):group[0].before(bar);
const set=w=>{const room=group[0].parentNode.clientWidth-260,px=Math.round(Math.max(110,Math.min(w,360,room)))+'px';group.forEach(p=>p.style.width=px)};
bar.onpointerdown=e=>{e.preventDefault();bar.setPointerCapture(e.pointerId);const x=e.clientX,w=shown().offsetWidth;bar.onpointermove=m=>set(w+side*(m.clientX-x));bar.onpointerup=bar.onpointercancel=()=>{bar.onpointermove=null}};
bar.onkeydown=e=>{const d={ArrowLeft:-20,ArrowRight:20}[e.key];if(d){e.preventDefault();set(shown().offsetWidth+side*d)}};
bar.ondblclick=()=>group.forEach(p=>p.style.width='');
const watch=new ResizeObserver(()=>{bar.hidden=!shown()});group.forEach(p=>watch.observe(p))}
})();
