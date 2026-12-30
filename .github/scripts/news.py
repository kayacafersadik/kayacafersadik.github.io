"""Writes news.json: Salesforce's newsroom with two community blogs, developer-focused AI headlines, a daily tech bulletin, new posts and videos from
the People page and this site's CHANGELOG. Run from the repository root."""
import datetime, email.utils, json, re, sys, unicodedata, urllib.request
import xml.etree.ElementTree as ET

FEED = 'https://www.salesforce.com/news/feed/'
SOURCE = 'https://www.salesforce.com/'

def salesforce(xml, limit=5):
    items = []
    for item in ET.fromstring(xml).iter('item'):
        title = ' '.join((item.findtext('title') or '').split())
        link = (item.findtext('link') or '').strip()
        date = email.utils.parsedate_to_datetime(item.findtext('pubDate'))
        # Only Salesforce's own pages are ever linked from the site.
        if title and link.startswith(SOURCE):
            items.append((date, {'date': date.date().isoformat(), 'text': title[:160], 'url': link, 'level': 'info'}))
    items.sort(key=lambda pair: pair[0], reverse=True)
    return [entry for _, entry in items[:limit]]

GITHUB = ('https://github.blog/', 'https://blog.github.com/')

# Developer-focused AI headlines: (topic, source, feed, allowed link prefix, keyword filter or None, most items).
AI_WORDS = r'\b(AI|LLMs?|agents?|agentic|agentforce|models?|Claude|GPT[-\w.]*|ChatGPT|Codex|Copilot|Gemini|MCP|inference|prompts?)\b'
DEV_WORDS = r'\b(API|SDK|models?|GPT[-\w.]*|Codex|developers?|agents?|pricing|deprecat\w+|code|coding)\b'
AI_SOURCES = [
    ('tools', 'GitHub', 'https://github.blog/changelog/feed/', GITHUB, AI_WORDS, 3),
    ('tools', 'GitHub', 'https://github.blog/ai-and-ml/feed/', GITHUB, None, 3),
    ('tools', 'Claude Code', 'https://github.com/anthropics/claude-code/releases.atom', 'https://github.com/anthropics/claude-code/', None, 1),
    ('models', 'OpenAI', 'https://openai.com/news/rss.xml', 'https://openai.com/', DEV_WORDS, 3),
    ('models', 'Hugging Face', 'https://huggingface.co/blog/feed.xml', 'https://huggingface.co/', None, 3),
    ('agents', 'MCP', 'https://blog.modelcontextprotocol.io/index.xml', 'https://blog.modelcontextprotocol.io/', None, 4),
    # developer.salesforce.com refuses this reader, so the newsroom's AI stories stand in.
    ('salesforce', 'Salesforce', FEED, SOURCE, AI_WORDS, 6),
    ('industry', 'InfoQ', 'https://feed.infoq.com/ai-ml-data-eng/', 'https://www.infoq.com/', AI_WORDS, 3),
    ('industry', 'Simon Willison', 'https://simonwillison.net/atom/everything/', 'https://simonwillison.net/', AI_WORDS, 3),
]
# The daily tech bulletin: AI and general technology, a few from each source so none takes it over.
TECH_SOURCES = [
    ('TechCrunch', 'https://techcrunch.com/category/artificial-intelligence/feed/', 'https://techcrunch.com/'),
    ('MIT Technology Review', 'https://www.technologyreview.com/topic/artificial-intelligence/feed/', 'https://www.technologyreview.com/'),
    ('Ars Technica', 'https://arstechnica.com/gadgets/feed/', 'https://arstechnica.com/'),
]
# Community blogs that cover releases the newsroom does not: they share the Salesforce ticker, each title named.
COMMUNITY_SOURCES = [
    ('Salesforce Ben', 'https://www.salesforceben.com/feed/', 'https://www.salesforceben.com/'),
    ('Salesforce Geek', 'https://salesforcegeek.in/feed/', 'https://salesforcegeek.in/'),
]
NOT_NEWS = r'\b(deals?|coupons?|promo codes?|discount|sponsored|The Download)\b|% off'
# New videos and posts from the channels and blogs on blog/people.html: (name, kind, feed, allowed link prefix).
YOUTUBE = 'https://www.youtube.com/feeds/videos.xml?channel_id='
PEOPLE_SOURCES = [(name, 'video', YOUTUBE + channel, 'https://www.youtube.com/') for name, channel in [
    ('Salesforce Hunt', 'UC-M-Kfh2ugvpF5ZuEtrqCbw'), ('Apex Hours', 'UChTdRj6YfwqhR_WEFepkcJw'),
    ('Salesforce Developers', 'UCKORm8sxh3cheBpqs0akkhg'), ('SFDC Panther+', 'UC85z5G-wN1wthMNTOrmErBg'),
    ('SFDCFacts Academy', 'UCMjPIPV4-WfywFcCkXnHr6w'),
    ('Salesforce Architects', 'UC9OaSDoddWJ7Zwu83nANsCA'), ('Salesforce Admins', 'UCJZ40ShB_oLStzaYT4m9WWQ'),
    ('Code With Sally', 'UCmywptYXafX9aeck94wMj5w'), ('SFDC Girl', 'UC93ur3FHMnzTObfckP9ketw'),
    ('Salesforce Break', 'UCiAtLu2wQuejhOiAePxM2sw'),
]] + [(name, 'article', site + path, site) for name, site, path in [
    ('James Simone', 'https://www.jamessimone.net/', 'rss.xml'),
    ('Andy in the Cloud', 'https://andyinthecloud.com/', 'feed/'),
    ('Automation Champion', 'https://automationchampion.com/', 'feed/'),
    ('UnofficialSF', 'https://unofficialsf.com/', 'feed/'),
]]
ATOM = '{http://www.w3.org/2005/Atom}'

def entries(xml):
    """(title, link, date) for every item of an RSS or Atom feed."""
    root = ET.fromstring(xml)
    for item in root.iter('item'):
        when = item.findtext('pubDate')
        if when:
            yield item.findtext('title'), item.findtext('link'), email.utils.parsedate_to_datetime(when.strip()).date()
    for entry in root.iter(ATOM + 'entry'):
        links = [l for l in entry.findall(ATOM + 'link') if l.get('rel', 'alternate') == 'alternate']
        when = entry.findtext(ATOM + 'published') or entry.findtext(ATOM + 'updated')
        if links and when:
            yield entry.findtext(ATOM + 'title'), links[0].get('href'), datetime.date.fromisoformat(when.strip()[:10])

def headlines(xml, topic, source, prefix, words, most, today):
    found = []
    for title, link, date in entries(xml):
        title, link = ' '.join((title or '').split()), (link or '').strip()
        if not title or not link.startswith(prefix) or (today - date).days > 60:
            continue
        if words and not re.search(words, title, re.I):
            continue
        if source == 'Claude Code':
            title = f'Claude Code {title} release notes'
        found.append({'date': date.isoformat(), 'text': title[:160], 'url': link, 'topic': topic, 'source': source})
    found.sort(key=lambda entry: entry['date'], reverse=True)
    return found[:most]

def fetch(url):
    request = urllib.request.Request(url, headers={'User-Agent': 'portfolio-news-reader/1.0'})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read(20_000_000)

def ai_news(previous, get=fetch, today=None):
    today = today or datetime.date.today()
    out = []
    for topic, source, url, prefix, words, most in AI_SOURCES:
        try:
            out += [dict(e, feed=url) for e in headlines(get(url), topic, source, prefix, words, most, today)]
        except Exception as error:  # one broken feed must not empty its topic
            print(f'warning: {url}: {error}', file=sys.stderr)
            out += [e for e in previous if e.get('feed') == url]
    unique = {e['url']: e for e in out}
    return sorted(unique.values(), key=lambda entry: entry['date'], reverse=True)

def tech_news(previous, get=fetch, today=None):
    today = today or datetime.date.today()
    out = []
    for source, url, prefix in TECH_SOURCES:
        try:
            found = [e for e in headlines(get(url), 'tech', source, prefix, None, 12, today)
                     if (today - datetime.date.fromisoformat(e['date'])).days <= 7
                     and not re.search(NOT_NEWS, e['text'], re.I)]
            out += [{'date': e['date'], 'text': f"{source}: {e['text']}", 'url': e['url'], 'level': 'info', 'feed': url}
                    for e in found[:4]]
        except Exception as error:  # one broken feed must not empty the bulletin
            print(f'warning: {url}: {error}', file=sys.stderr)
            out += [e for e in previous if e.get('feed') == url]
    return sorted(out, key=lambda entry: entry['date'], reverse=True)

def community_news(previous, get=fetch, today=None):
    today = today or datetime.date.today()
    out = []
    for source, url, prefix in COMMUNITY_SOURCES:
        try:
            found = [e for e in headlines(get(url), 'sf', source, prefix, None, 12, today)
                     if (today - datetime.date.fromisoformat(e['date'])).days <= 14
                     and not re.search(NOT_NEWS, e['text'], re.I)]
            out += [{'date': e['date'], 'text': f"{source}: {e['text']}", 'url': e['url'], 'level': 'info', 'feed': url}
                    for e in found[:3]]
        except Exception as error:  # one broken feed must not drop its earlier entries
            print(f'warning: {url}: {error}', file=sys.stderr)
            out += [e for e in previous if e.get('feed') == url]
    return sorted(out, key=lambda entry: entry['date'], reverse=True)

def readable(title):
    """The pages are in English: a title written mostly in another script is left out."""
    letters = [c for c in title if c.isalpha()]
    latin = sum(unicodedata.name(c, '').startswith('LATIN') for c in letters)
    return latin >= 0.8 * len(letters)

def people_news(previous, get=fetch, today=None, limit=12):
    today = today or datetime.date.today()
    out = []
    for source, kind, url, prefix in PEOPLE_SOURCES:
        try:
            out += [{'date': e['date'], 'text': e['text'], 'url': e['url'], 'source': source, 'kind': kind, 'feed': url}
                    for e in [e for e in headlines(get(url), 'people', source, prefix, None, 15, today) if readable(e['text'])][:2]]
        except Exception as error:  # one broken feed must not drop its earlier entries
            print(f'warning: {url}: {error}', file=sys.stderr)
            out += [e for e in previous if e.get('feed') == url and readable(e['text'])]
    return sorted(out, key=lambda entry: entry['date'], reverse=True)[:limit]

def site(changelog, limit=3):
    found = re.findall(r'^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})\n\n- (.+)$', changelog, re.M)
    return [{'date': d, 'text': f'v{v} · {line.strip()}', 'url': 'CHANGELOG.md', 'level': 'update'} for v, d, line in found[:limit]]

def main():
    news = salesforce(fetch(FEED))
    # An empty feed must not empty the ticker: fail and keep the file as it is.
    if not news:
        sys.exit('no items in the feed')
    try:
        with open('news.json', encoding='utf-8') as f:
            saved = json.load(f)
    except (OSError, ValueError):
        saved = {}
    with open('CHANGELOG.md', encoding='utf-8') as f:
        blogs = community_news(saved.get('sf', []))
        out = {'sf': sorted(news + blogs, key=lambda entry: entry['date'], reverse=True), 'site': site(f.read()), 'ai': ai_news(saved.get('ai', [])),
               'tech': tech_news(saved.get('tech', [])),
               'people': people_news(saved.get('people', []))}
    with open('news.json', 'w', encoding='utf-8') as f:
        json.dump(out, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print(json.dumps(out, indent=2, ensure_ascii=False))

if __name__ == '__main__':
    main()
