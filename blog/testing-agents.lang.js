// Translations of the post, matched to its [data-t] elements. Terms and UI labels stay English.
window.POST_TEXT={
"tr": {
"blocks": {
"t1": "Agent’ının yalnız ne söylediğini değil, ne yaptığını test et",
"t2": "Bir insan bir agent’ı kontrol ederken okuması kolay olan kısım cevabıdır. Salesforce’ta ise asıl önemli olan çoğu zaman org’da neyin değiştiğidir.",
"t3": "Yakın tarihli bir benchmark neyi ölçüyor",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a>, dokuz iş alanında 555 çok turlu CRM görevi içeren bir preprint. Her görevin kendi çalıştırılabilir kontrolleri var: yapılan action’lar, argümanları ve sırası, yanıt, hedef record’un durumu ve dokunulmadan kalması gereken durum. Bir görev ancak tüm kontrolleri geçerse başarılı sayılıyor. Değerlendirilen on altı sistemde bu katı başarı oranı %64,32 ile %83,60 arasında değişti.",
"t5": "Bu, kendi görevleri üzerinde bir benchmark, org’un için bir tahmin değil. İşe yarayan kısmı testin şekli.",
"t6": "Aynı şekil, bir Salesforce agent’ı için",
"t7": "<b>Action:</b> doğru tool’u çağırdı mı?",
"t8": "<b>Argümanlar:</b> doğru record ID ve değerlerle mi?",
"t9": "<b>Hedef durum:</b> istenen record tam olarak bir kez mi değişti?",
"t10": "<b>Korunan durum:</b> diğer tüm record’lar olduğu gibi kaldı mı?",
"t11": "<b>Yanıt:</b> başarısızlık dahil, gerçekte ne olduğunu bildirdi mi?",
"t12": "İyi bir ilk vaka, tekrarlanan bir webhook: aynı event’i iki kez gönder ve hâlâ tek bir güncelleme olduğunu assert et.",
"t13": "Kaynaklar",
"t14": "Bu yazıdan bağlantı verilenler. Bağlantılar 29 Aralık 2026’da kontrol edildi.",
"t15": "Haftalık bir araştırma özetinden AI yardımıyla yazıldı; iddialar bağlantıdaki kaynaklarla karşılaştırılarak kontrol edildi."
}
},
"de": {
"blocks": {
"t1": "Teste, was dein Agent getan hat, nicht nur, was er gesagt hat",
"t2": "Wenn ein Mensch einen Agent prüft, ist die Antwort der Teil, der sich leicht lesen lässt. In Salesforce zählt aber oft, was sich in der Org geändert hat.",
"t3": "Was ein aktueller Benchmark misst",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> ist ein Preprint mit 555 CRM-Aufgaben über mehrere Gesprächsrunden aus neun Geschäftsbereichen. Jede Aufgabe hat eigene ausführbare Prüfungen: die ausgeführten Actions, ihre Argumente und Reihenfolge, die Antwort, den Zustand des Ziel-Datensatzes und den Zustand, der unangetastet bleiben muss. Eine Aufgabe zählt nur dann als Erfolg, wenn alle ihre Prüfungen bestehen. Über die sechzehn bewerteten Systeme reichte diese strenge Erfolgsquote von 64,32 % bis 83,60 %.",
"t5": "Es ist ein Benchmark auf seinen eigenen Aufgaben, keine Vorhersage für deine Org. Nützlich ist die Form des Tests.",
"t6": "Dieselbe Form für einen Salesforce-Agent",
"t7": "<b>Action:</b> Hat er das richtige Tool aufgerufen?",
"t8": "<b>Argumente:</b> mit der richtigen Record ID und den richtigen Werten?",
"t9": "<b>Zielzustand:</b> Hat sich der beabsichtigte Datensatz genau einmal geändert?",
"t10": "<b>Geschützter Zustand:</b> Ist jeder andere Datensatz so geblieben, wie er war?",
"t11": "<b>Antwort:</b> Hat er berichtet, was wirklich passiert ist, auch einen Fehlschlag?",
"t12": "Ein guter erster Fall ist ein wiederholter Webhook: Sende dasselbe Event zweimal und stelle per Assert sicher, dass es weiterhin nur eine Aktualisierung gibt.",
"t13": "Quellen",
"t14": "Aus diesem Beitrag verlinkt. Links geprüft am 29. Dezember 2026.",
"t15": "Mit KI-Unterstützung aus einem wöchentlichen Research-Digest geschrieben; die Aussagen wurden mit den verlinkten Quellen abgeglichen."
}
},
"fr": {
"blocks": {
"t1": "Testez ce que votre agent a fait, pas seulement ce qu’il a dit",
"t2": "Quand une personne vérifie un agent, la partie facile à lire est sa réponse. Dans Salesforce, ce qui compte est souvent ce qui a changé dans l’org.",
"t3": "Ce que mesure un benchmark récent",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> est un preprint comportant 555 tâches CRM à plusieurs tours, réparties sur neuf domaines métier. Chaque tâche a ses propres contrôles exécutables : les actions effectuées, leurs arguments et leur ordre, la réponse, l’état de l’enregistrement cible et l’état qui doit rester intact. Une tâche n’est réussie que si tous ses contrôles passent. Sur les seize systèmes évalués, ce taux de réussite strict allait de 64,32 % à 83,60 %.",
"t5": "C’est un benchmark sur ses propres tâches, pas une prédiction pour votre org. Ce qui est utile, c’est la forme du test.",
"t6": "La même forme pour un agent Salesforce",
"t7": "<b>Action :</b> a-t-il appelé le bon tool ?",
"t8": "<b>Arguments :</b> avec le bon ID d’enregistrement et les bonnes valeurs ?",
"t9": "<b>État cible :</b> l’enregistrement visé a-t-il changé exactement une fois ?",
"t10": "<b>État protégé :</b> tous les autres enregistrements sont-ils restés tels quels ?",
"t11": "<b>Réponse :</b> a-t-il rapporté ce qui s’est réellement passé, y compris un échec ?",
"t12": "Un bon premier cas est un webhook répété : envoyez deux fois le même événement et vérifiez par une assertion qu’il n’y a toujours qu’une seule mise à jour.",
"t13": "Sources",
"t14": "Liens cités dans cet article. Liens vérifiés le 29 décembre 2026.",
"t15": "Rédigé avec l’aide de l’IA à partir d’une synthèse de veille hebdomadaire ; affirmations vérifiées dans les sources liées."
}
},
"es": {
"blocks": {
"t1": "Prueba lo que tu agent hizo, no solo lo que dijo",
"t2": "Cuando una persona revisa un agent, lo fácil de leer es su respuesta. En Salesforce, lo que importa suele ser lo que cambió en la org.",
"t3": "Qué mide un benchmark reciente",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> es un preprint con 555 tareas de CRM de varios turnos en nueve áreas de negocio. Cada tarea tiene sus propias comprobaciones ejecutables: las acciones realizadas, sus argumentos y su orden, la respuesta, el estado del registro objetivo y el estado que debe quedar intacto. Una tarea cuenta como éxito solo si pasan todas sus comprobaciones. En los dieciséis sistemas evaluados, esa tasa de éxito estricta fue del 64,32 % al 83,60 %.",
"t5": "Es un benchmark sobre sus propias tareas, no una predicción para tu org. Lo útil es la forma de la prueba.",
"t6": "La misma forma para un agent de Salesforce",
"t7": "<b>Acción:</b> ¿llamó al tool correcto?",
"t8": "<b>Argumentos:</b> ¿con el ID de registro y los valores correctos?",
"t9": "<b>Estado objetivo:</b> ¿el registro previsto cambió exactamente una vez?",
"t10": "<b>Estado protegido:</b> ¿todos los demás registros siguieron como estaban?",
"t11": "<b>Respuesta:</b> ¿informó de lo que realmente pasó, incluido un fallo?",
"t12": "Un buen primer caso es un webhook repetido: envía el mismo evento dos veces y comprueba con una aserción que sigue habiendo una sola actualización.",
"t13": "Fuentes",
"t14": "Enlazadas desde esta entrada. Enlaces comprobados el 29 de diciembre de 2026.",
"t15": "Escrito con ayuda de IA a partir de un resumen semanal de investigación; afirmaciones contrastadas con las fuentes enlazadas."
}
},
"hi": {
"blocks": {
"t1": "सिर्फ़ यह नहीं कि आपके agent ने क्या कहा, यह test करें कि उसने क्या किया",
"t2": "जब कोई इंसान agent को जाँचता है, तो आसानी से पढ़ा जाने वाला हिस्सा उसका जवाब होता है। Salesforce में अक्सर मायने यह रखता है कि org में क्या बदला।",
"t3": "एक हालिया benchmark क्या मापता है",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> एक preprint है जिसमें नौ business domains के 555 multi-turn CRM tasks हैं। हर task की अपनी चलाई जा सकने वाली जाँचें हैं: किए गए actions, उनके arguments और क्रम, response, target record की स्थिति और वह स्थिति जिसे अछूता रहना चाहिए। Task तभी सफल माना जाता है जब उसकी सभी जाँचें पास हों। मूल्यांकन किए गए सोलह systems में यह सख़्त success rate 64.32% से 83.60% तक रही।",
"t5": "यह अपने ही tasks पर benchmark है, आपके org के लिए भविष्यवाणी नहीं। काम की चीज़ test का ढाँचा है।",
"t6": "Salesforce agent के लिए वही ढाँचा",
"t7": "<b>Action:</b> क्या उसने सही tool call किया?",
"t8": "<b>Arguments:</b> सही record ID और values के साथ?",
"t9": "<b>Target state:</b> क्या इच्छित record ठीक एक बार बदला?",
"t10": "<b>Protected state:</b> क्या बाकी हर record वैसा ही रहा?",
"t11": "<b>Response:</b> क्या उसने वही बताया जो सच में हुआ, विफलता समेत?",
"t12": "पहला अच्छा case दोहराया गया webhook है: वही event दो बार भेजें और assert करें कि update अब भी एक ही है।",
"t13": "स्रोत",
"t14": "इस post में दिए गए links। Links 29 दिसंबर 2026 को जाँचे गए।",
"t15": "साप्ताहिक research digest से AI की मदद से लिखा गया; दावों को लिंक किए गए स्रोतों से जाँचा गया।"
}
},
"zh": {
"blocks": {
"t1": "测试你的 agent 做了什么，而不只是说了什么",
"t2": "当人检查一个 agent 时，容易读到的部分是它的回答。在 Salesforce 中，重要的往往是 org 里发生了什么变化。",
"t3": "一项近期 benchmark 测量什么",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> 是一篇预印本，包含跨九个业务领域的 555 个多轮 CRM 任务。每个任务都有自己的可执行检查：执行的操作、其参数和顺序、回应、目标记录的状态，以及必须保持不变的状态。只有所有检查都通过，任务才算成功。在接受评估的十六个系统中，这一严格成功率介于 64.32% 到 83.60% 之间。",
"t5": "它是基于自身任务的 benchmark，而不是对你的 org 的预测。有用的是测试的结构。",
"t6": "用同样的结构测试 Salesforce agent",
"t7": "<b>操作：</b>它调用了正确的 tool 吗？",
"t8": "<b>参数：</b>使用了正确的记录 ID 和值吗？",
"t9": "<b>目标状态：</b>预期的记录是否恰好改变了一次？",
"t10": "<b>受保护状态：</b>其他每条记录是否保持原样？",
"t11": "<b>回应：</b>它是否如实报告了发生的事情，包括失败？",
"t12": "一个很好的首个用例是重复的 webhook：把同一事件发送两次，并断言仍然只有一次更新。",
"t13": "来源",
"t14": "本文引用的链接。链接核对于 2026 年 12 月 29 日。",
"t15": "本文根据每周研究摘要在 AI 协助下撰写；各项说法已对照链接的来源核实。"
}
},
"ja": {
"blocks": {
"t1": "agent が何を言ったかだけでなく、何をしたかをテストする",
"t2": "人が agent を確認するとき、読みやすいのは回答の部分です。Salesforce で重要なのは、多くの場合 org で何が変わったかです。",
"t3": "最近の benchmark が測っているもの",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> は、9つの業務領域にわたる555件の複数ターンの CRM タスクを扱うプレプリントです。各タスクには実行可能な独自のチェックがあります。実行したアクション、その引数と順序、応答、対象レコードの状態、そして変わってはいけない状態です。すべてのチェックに合格して初めて、タスクは成功とみなされます。評価された16のシステムでは、この厳密な成功率は 64.32% から 83.60% でした。",
"t5": "これは独自のタスクによる benchmark であり、あなたの org についての予測ではありません。役立つのはテストの形です。",
"t6": "Salesforce の agent にも同じ形を",
"t7": "<b>アクション：</b>正しい tool を呼び出したか。",
"t8": "<b>引数：</b>正しいレコード ID と値を使ったか。",
"t9": "<b>対象の状態：</b>意図したレコードがちょうど1回だけ変わったか。",
"t10": "<b>保護すべき状態：</b>他のすべてのレコードはそのままか。",
"t11": "<b>応答：</b>失敗を含め、実際に起きたことを報告したか。",
"t12": "最初のテストケースには webhook の重複がおすすめです。同じイベントを2回送り、更新が1件のままであることをアサートします。",
"t13": "出典",
"t14": "この記事からリンクしたページ。リンクは2026年12月29日に確認しました。",
"t15": "週次のリサーチまとめをもとに AI の支援を受けて執筆し、内容はリンク先の出典で確認しました。"
}
},
"id": {
"blocks": {
"t1": "Uji apa yang dilakukan agent Anda, bukan hanya apa yang dikatakannya",
"t2": "Saat seseorang memeriksa agent, bagian yang mudah dibaca adalah jawabannya. Di Salesforce, yang penting sering kali adalah apa yang berubah di org.",
"t3": "Apa yang diukur sebuah benchmark terbaru",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> adalah preprint dengan 555 tugas CRM multi-turn di sembilan domain bisnis. Setiap tugas punya pemeriksaan sendiri yang bisa dijalankan: action yang dilakukan, argumen dan urutannya, respons, kondisi record sasaran, dan kondisi yang harus tetap tidak tersentuh. Sebuah tugas dihitung berhasil hanya jika semua pemeriksaannya lolos. Pada enam belas sistem yang dievaluasi, tingkat keberhasilan ketat itu berkisar dari 64,32% hingga 83,60%.",
"t5": "Ini benchmark atas tugas-tugasnya sendiri, bukan prediksi untuk org Anda. Bagian yang berguna adalah bentuk pengujiannya.",
"t6": "Bentuk yang sama untuk agent Salesforce",
"t7": "<b>Tindakan:</b> apakah ia memanggil tool yang benar?",
"t8": "<b>Argumen:</b> dengan ID record dan nilai yang benar?",
"t9": "<b>Kondisi sasaran:</b> apakah record yang dimaksud berubah tepat satu kali?",
"t10": "<b>Kondisi terlindungi:</b> apakah semua record lain tetap seperti semula?",
"t11": "<b>Respons:</b> apakah ia melaporkan apa yang benar-benar terjadi, termasuk kegagalan?",
"t12": "Kasus pertama yang bagus adalah webhook berulang: kirim event yang sama dua kali dan pastikan dengan assert bahwa tetap hanya ada satu pembaruan.",
"t13": "Sumber",
"t14": "Ditautkan dari tulisan ini. Tautan diperiksa pada 29 Desember 2026.",
"t15": "Ditulis dengan bantuan AI dari rangkuman riset mingguan; klaimnya diperiksa terhadap sumber yang ditautkan."
}
},
"ar": {
"blocks": {
"t1": "اختبر ما فعله الـ agent الخاص بك، لا ما قاله فقط",
"t2": "عندما يفحص شخص agent، يكون الجزء السهل قراءته هو إجابته. أما في Salesforce فالمهم غالباً هو ما تغيّر في الـ org.",
"t3": "ما الذي يقيسه benchmark حديث",
"t4": "<a href=\"https://arxiv.org/abs/2610.32004\" target=\"_blank\" rel=\"noopener noreferrer\">CRM-Agent-Bench (arXiv 2610.32004)</a> مسودة بحثية (preprint) تضم 555 مهمة CRM متعددة الأدوار عبر تسعة مجالات أعمال. ولكل مهمة فحوصها القابلة للتنفيذ: الإجراءات المتخذة ووسائطها وترتيبها، والرد، وحالة السجل المستهدف، والحالة التي يجب أن تبقى دون مساس. ولا تُعد المهمة ناجحة إلا إذا اجتازت كل فحوصها. وعبر الأنظمة الستة عشر التي جرى تقييمها، تراوح معدل النجاح الصارم هذا بين 64.32% و83.60%.",
"t5": "إنه benchmark على مهامه الخاصة، لا تنبؤ بشأن org الخاصة بك. والمفيد فيه هو شكل الاختبار.",
"t6": "الشكل نفسه لـ agent في Salesforce",
"t7": "<b>الإجراء:</b> هل استدعى الـ tool الصحيح؟",
"t8": "<b>الوسائط:</b> بمعرّف السجل الصحيح والقيم الصحيحة؟",
"t9": "<b>الحالة المستهدفة:</b> هل تغيّر السجل المقصود مرة واحدة بالضبط؟",
"t10": "<b>الحالة المحمية:</b> هل بقيت كل السجلات الأخرى كما كانت؟",
"t11": "<b>الرد:</b> هل أبلغ بما حدث فعلاً، بما في ذلك أي إخفاق؟",
"t12": "من الحالات الأولى الجيدة webhook متكرر: أرسل الحدث نفسه مرتين وتأكد بـ assert أنه لا يزال هناك تحديث واحد.",
"t13": "المصادر",
"t14": "روابط واردة في هذه المقالة. تم التحقق من الروابط في 29 ديسمبر 2026.",
"t15": "كُتب بمساعدة الذكاء الاصطناعي انطلاقاً من ملخص بحثي أسبوعي؛ وجرى التحقق من الادعاءات بمقارنتها بالمصادر المرتبطة."
}
}
};
