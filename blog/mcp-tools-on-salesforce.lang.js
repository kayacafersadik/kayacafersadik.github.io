// Translations of the post, matched to its [data-t] elements. Terms and UI labels stay English.
window.POST_TEXT={
"tr": {
"blocks": {
"t1": "Agent’lara tool vermek: fazlası her zaman daha iyi değil",
"t2": "Model Context Protocol (MCP), bir agent’ın tool çağırmasını sağlar. Bu tool’ları tasarlamak artık developer’ın işinin bir parçası.",
"t3": "Bir Agentforce agent’ını dışarı açmak",
"t4": "Salesforce’un <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> rehberi, custom bir Salesforce MCP server’a arkasında bir Agentforce agent’ı olan bir tool eklemeyi anlatıyor. Agent’ın zorunlu input’ları tool’un parametrelerine dönüşüyor. Bu da “her şeyi yap” türünden tek bir genel tool yerine, input’ları net, dar kapsamlı tool’lara yönlendiriyor.",
"t5": "Ama tool sayısına dikkat et",
"t6": "Fritz Lekschas ve Emily Reif’in preprint’i <a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a>, üç görselleştirme grameri için üretilen ve schema’ları 42k ile 385k token arasında olan tool’ları inceledi. Çok sayıda küçük tool, onları çağıran tek bir programa göre ortalama 9–19 kat daha fazla token kullandı; tam dokümantasyonla ise tek bir JSON ya da code tool’u benzer kaliteye ulaştı.",
"t7": "Bu deney Salesforce ile ilgili değil. Ben bunu, bir işlemi birçok tool’a bölmeden önce token kullanımını ölçmek için bir gerekçe olarak okuyorum.",
"t8": "Pratik bir başlangıç noktası",
"t9": "Gerçek bir soruyu cevaplayan tek bir read-only tool ile başla.",
"t10": "Onu farklı erişime sahip iki kullanıcı olarak çalıştır ve sonuçları karşılaştır.",
"t11": "Sıradaki tool’u yalnızca bir iş gerektirdiğinde ekle.",
"t12": "Kaynaklar",
"t13": "Bu yazıdan bağlantı verilenler. Bağlantılar 29 Aralık 2026’da kontrol edildi.",
"t14": "Haftalık bir araştırma özetinden AI yardımıyla yazıldı; iddialar bağlantısı verilen kaynaklarla karşılaştırılarak kontrol edildi."
}
},
"de": {
"blocks": {
"t1": "Agents Tools geben: Mehr ist nicht immer besser",
"t2": "Mit dem Model Context Protocol (MCP) kann ein Agent Tools aufrufen. Diese Tools zu entwerfen gehört jetzt zum Job von Entwicklern.",
"t3": "Einen Agentforce Agent bereitstellen",
"t4": "Der <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> von Salesforce beschreibt, wie man einem eigenen Salesforce MCP Server ein Tool hinzufügt, hinter dem ein Agentforce Agent steht. Die Pflichteingaben des Agents werden zu den Parametern des Tools. Das lädt zu eng gefassten Tools mit klaren Eingaben ein, statt zu einem generischen „Mach alles“-Tool.",
"t5": "Aber achte auf die Anzahl der Tools",
"t6": "<a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a>, ein Preprint von Fritz Lekschas und Emily Reif, hat Tools untersucht, die für drei Visualisierungsgrammatiken erzeugt wurden, mit Schemas von 42k bis 385k Tokens. Viele kleine Tools verbrauchten im Schnitt 9–19-mal mehr Tokens als ein einzelnes Programm, das sie aufruft, während mit vollständiger Dokumentation ein einziges JSON- oder Code-Tool eine ähnliche Qualität erreichte.",
"t7": "In diesem Experiment geht es nicht um Salesforce. Ich lese es als Grund, den Token-Verbrauch zu messen, bevor man eine Operation in viele Tools aufteilt.",
"t8": "Ein praktischer Einstieg",
"t9": "Fang mit einem Read-only-Tool an, das eine echte Frage beantwortet.",
"t10": "Führe es als zwei Benutzer mit unterschiedlichem Zugriff aus und vergleiche die Ergebnisse.",
"t11": "Füge das nächste Tool erst hinzu, wenn eine Aufgabe es braucht.",
"t12": "Quellen",
"t13": "Aus diesem Beitrag verlinkt. Links geprüft am 29. Dezember 2026.",
"t14": "Mit KI-Unterstützung aus einem wöchentlichen Research-Digest geschrieben; die Aussagen wurden anhand der verlinkten Quellen geprüft."
}
},
"fr": {
"blocks": {
"t1": "Donner des tools aux agents : plus n’est pas toujours mieux",
"t2": "Le Model Context Protocol (MCP) permet à un agent d’appeler des tools. La conception de ces tools fait désormais partie du travail du développeur.",
"t3": "Exposer un agent Agentforce",
"t4": "Le <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> de Salesforce décrit comment ajouter à un MCP server Salesforce personnalisé un tool derrière lequel se trouve un agent Agentforce. Les entrées obligatoires de l’agent deviennent les paramètres du tool. Cela incite à créer des tools ciblés avec des entrées claires plutôt qu’un seul tool générique « à tout faire ».",
"t5": "Mais surveillez le nombre de tools",
"t6": "<a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a>, un preprint de Fritz Lekschas et Emily Reif, a étudié des tools générés pour trois grammaires de visualisation, avec des schémas de 42k à 385k tokens. De nombreux petits tools ont utilisé en moyenne 9 à 19 fois plus de tokens qu’un seul programme qui les appelle, tandis qu’avec la documentation complète, un seul tool JSON ou code atteignait une qualité similaire.",
"t7": "Cette expérience ne porte pas sur Salesforce. J’y vois une raison de mesurer la consommation de tokens avant de découper une opération en de nombreux tools.",
"t8": "Un point de départ pratique",
"t9": "Commencez par un seul tool en lecture seule qui répond à une vraie question.",
"t10": "Exécutez-le avec deux utilisateurs ayant des accès différents et comparez les résultats.",
"t11": "N’ajoutez le tool suivant que lorsqu’une tâche en a besoin.",
"t12": "Sources",
"t13": "Liens cités dans cet article. Liens vérifiés le 29 décembre 2026.",
"t14": "Rédigé avec l’aide de l’IA à partir d’une veille hebdomadaire ; les affirmations ont été vérifiées à partir des sources citées."
}
},
"es": {
"blocks": {
"t1": "Dar tools a los agents: más no siempre es mejor",
"t2": "El Model Context Protocol (MCP) permite que un agent llame a tools. Diseñar esos tools ya es parte del trabajo del desarrollador.",
"t3": "Exponer un agent de Agentforce",
"t4": "La <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> de Salesforce describe cómo añadir a un MCP server personalizado de Salesforce un tool con un agent de Agentforce detrás. Las entradas obligatorias del agent se convierten en los parámetros del tool. Eso invita a crear tools específicos con entradas claras en lugar de un único tool genérico que “haga de todo”.",
"t5": "Pero vigila el número de tools",
"t6": "<a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a>, un preprint de Fritz Lekschas y Emily Reif, estudió tools generados para tres gramáticas de visualización, con schemas de 42k a 385k tokens. Muchos tools pequeños usaron de media entre 9 y 19 veces más tokens que un solo programa que los llama, mientras que con la documentación completa un único tool de JSON o de código alcanzaba una calidad similar.",
"t7": "Ese experimento no trata sobre Salesforce. Yo lo interpreto como una razón para medir el consumo de tokens antes de dividir una operación en muchos tools.",
"t8": "Un punto de partida práctico",
"t9": "Empieza con un solo tool de solo lectura que responda una pregunta real.",
"t10": "Ejecútalo como dos usuarios con acceso distinto y compara los resultados.",
"t11": "Añade el siguiente tool solo cuando una tarea lo necesite.",
"t12": "Fuentes",
"t13": "Enlazadas desde esta entrada. Enlaces comprobados el 29 de diciembre de 2026.",
"t14": "Escrito con ayuda de IA a partir de un resumen semanal de investigación; las afirmaciones se han comprobado con las fuentes enlazadas."
}
},
"hi": {
"blocks": {
"t1": "Agents को tools देना: ज़्यादा हमेशा बेहतर नहीं",
"t2": "Model Context Protocol (MCP) किसी agent को tools call करने देता है। उन tools को design करना अब developer के काम का हिस्सा है।",
"t3": "एक Agentforce agent को expose करना",
"t4": "Salesforce की <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> बताती है कि किसी custom Salesforce MCP server में ऐसा tool कैसे जोड़ें जिसके पीछे एक Agentforce agent हो। Agent के ज़रूरी inputs, tool के parameters बन जाते हैं। इससे “सब कुछ करने वाले” एक generic tool की जगह साफ़ inputs वाले सीमित tools बनाने की प्रेरणा मिलती है।",
"t5": "लेकिन tools की संख्या पर नज़र रखें",
"t6": "Fritz Lekschas और Emily Reif के preprint <a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a> ने तीन visualization grammars के लिए बनाए गए tools का अध्ययन किया, जिनके schemas 42k से 385k tokens के थे। कई छोटे tools ने उन्हें call करने वाले एक program की तुलना में औसतन 9–19 गुना ज़्यादा tokens इस्तेमाल किए, जबकि पूरे documentation के साथ एक अकेला JSON या code tool लगभग वैसी ही quality तक पहुँचा।",
"t7": "वह प्रयोग Salesforce के बारे में नहीं है। मैं इसे इस बात की वजह मानता हूँ कि किसी एक operation को कई tools में बाँटने से पहले token का इस्तेमाल माप लिया जाए।",
"t8": "शुरू करने का एक व्यावहारिक तरीका",
"t9": "एक ऐसे read-only tool से शुरू करें जो एक असली सवाल का जवाब देता हो।",
"t10": "उसे अलग-अलग access वाले दो users के रूप में चलाएँ और नतीजों की तुलना करें।",
"t11": "अगला tool तभी जोड़ें जब किसी काम को उसकी ज़रूरत हो।",
"t12": "स्रोत",
"t13": "इस post में जिनके links दिए गए हैं। Links 29 दिसंबर 2026 को जाँचे गए।",
"t14": "साप्ताहिक research digest से AI की मदद से लिखा गया; दावों को दिए गए स्रोतों से मिलाकर जाँचा गया।"
}
},
"zh": {
"blocks": {
"t1": "给 agent 配 tool：并不总是越多越好",
"t2": "Model Context Protocol（MCP）让 agent 可以调用 tool。设计这些 tool 现在已经是开发者工作的一部分。",
"t3": "把一个 Agentforce agent 开放出来",
"t4": "Salesforce 的 <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> 介绍了如何向自定义的 Salesforce MCP server 添加一个背后是 Agentforce agent 的 tool。Agent 的必填输入会变成这个 tool 的参数。这促使人们做出输入明确、范围很窄的 tool，而不是一个“什么都能干”的通用 tool。",
"t5": "但要留意 tool 的数量",
"t6": "<a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a> 是 Fritz Lekschas 和 Emily Reif 的一篇预印本，研究了为三种可视化语法生成的 tool，其 schema 大小从 42k 到 385k token 不等。与用一个程序去调用它们相比，许多小 tool 平均多用了9–19倍的 token，而在提供完整文档时，单个 JSON 或代码 tool 就能达到相近的质量。",
"t7": "那个实验和 Salesforce 无关。在我看来，它说明在把一个操作拆成许多 tool 之前，应该先测量 token 用量。",
"t8": "一个实用的起点",
"t9": "从一个能回答一个真实问题的只读 tool 开始。",
"t10": "用两个访问权限不同的用户分别运行它，并比较结果。",
"t11": "只有当某个任务需要时，才添加下一个 tool。",
"t12": "参考来源",
"t13": "本文链接到的内容。链接于2026年12月29日检查过。",
"t14": "本文在 AI 协助下根据每周研究摘要撰写；其中的说法已对照链接的来源核实。"
}
},
"ja": {
"blocks": {
"t1": "Agent に tool を与える：多ければ良いとは限りません",
"t2": "Model Context Protocol（MCP）を使うと、agent は tool を呼び出せます。その tool を設計することは、今や開発者の仕事の一部です。",
"t3": "Agentforce の agent を公開する",
"t4": "Salesforce の <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> では、カスタムの Salesforce MCP server に、背後で Agentforce の agent が動く tool を追加する方法が説明されています。Agent の必須入力が、そのまま tool のパラメーターになります。そのため、「何でもできる」汎用の tool を一つ作るより、入力が明確で範囲の狭い tool を作る方向に自然と向かいます。",
"t5": "ただし tool の数には注意が必要です",
"t6": "Fritz Lekschas と Emily Reif によるプレプリント <a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a> は、3つの可視化文法向けに生成された tool を調べたもので、schema の大きさは 42k から 385k token でした。多数の小さな tool は、それらを呼び出す一つのプログラムに比べて平均9～19倍の token を使いました。一方、完全なドキュメントがあれば、一つの JSON または code の tool が同程度の品質に達しました。",
"t7": "この実験は Salesforce についてのものではありません。私はこれを、一つの操作を多数の tool に分ける前に token の使用量を測るべき理由だと受け止めています。",
"t8": "実践的な始め方",
"t9": "実際の質問一つに答える、読み取り専用の tool 一つから始めます。",
"t10": "アクセス権の異なる2人のユーザーとして実行し、結果を比べます。",
"t11": "次の tool は、作業で必要になったときにだけ追加します。",
"t12": "参考資料",
"t13": "この記事からリンクしているものです。リンクは2026年12月29日に確認しました。",
"t14": "週次のリサーチダイジェストをもとに、AI の支援を受けて書いています。記述はリンク先の情報源と照らして確認しました。"
}
},
"id": {
"blocks": {
"t1": "Memberi tool kepada agent: lebih banyak tidak selalu lebih baik",
"t2": "Model Context Protocol (MCP) memungkinkan agent memanggil tool. Merancang tool tersebut kini menjadi bagian dari pekerjaan developer.",
"t3": "Mengekspos agent Agentforce",
"t4": "<a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> dari Salesforce menjelaskan cara menambahkan ke MCP server Salesforce kustom sebuah tool dengan agent Agentforce di belakangnya. Input wajib dari agent menjadi parameter tool tersebut. Ini mendorong dibuatnya tool yang sempit dengan input yang jelas, alih-alih satu tool generik yang “bisa apa saja”.",
"t5": "Tetapi perhatikan jumlah tool",
"t6": "<a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a>, sebuah preprint karya Fritz Lekschas dan Emily Reif, mempelajari tool yang dibuat untuk tiga grammar visualisasi, dengan schema berukuran 42k hingga 385k token. Banyak tool kecil rata-rata memakai token 9–19 kali lebih banyak daripada satu program yang memanggilnya, sementara dengan dokumentasi lengkap, satu tool JSON atau code mencapai kualitas yang serupa.",
"t7": "Eksperimen itu bukan tentang Salesforce. Saya membacanya sebagai alasan untuk mengukur pemakaian token sebelum memecah satu operasi menjadi banyak tool.",
"t8": "Titik awal yang praktis",
"t9": "Mulailah dengan satu tool read-only yang menjawab satu pertanyaan nyata.",
"t10": "Jalankan sebagai dua pengguna dengan akses berbeda, lalu bandingkan hasilnya.",
"t11": "Tambahkan tool berikutnya hanya ketika ada tugas yang membutuhkannya.",
"t12": "Sumber",
"t13": "Ditautkan dari tulisan ini. Tautan diperiksa pada 29 Desember 2026.",
"t14": "Ditulis dengan bantuan AI dari rangkuman riset mingguan; klaim sudah dicek terhadap sumber yang ditautkan."
}
},
"ar": {
"blocks": {
"t1": "منح الـ agents أدوات (tools): الأكثر ليس أفضل دائمًا",
"t2": "يتيح Model Context Protocol (MCP) للـ agent استدعاء الـ tools. وأصبح تصميم هذه الـ tools الآن جزءًا من عمل المطوّر.",
"t3": "إتاحة Agentforce agent",
"t4": "يصف <a href=\"https://developer.salesforce.com/blogs/2026/10/developers-guide-to-the-winter-27-release\" target=\"_blank\" rel=\"noopener noreferrer\">Developer’s Guide to the Winter ’27 Release</a> من Salesforce كيفية إضافة tool إلى Salesforce MCP server مخصّص يقف خلفه Agentforce agent. تصبح المدخلات المطلوبة للـ agent هي معاملات (parameters) الـ tool. وهذا يشجّع على tools ضيقة النطاق بمدخلات واضحة بدلًا من tool عام واحد «يفعل أي شيء».",
"t5": "لكن انتبه إلى عدد الـ tools",
"t6": "درست <a href=\"https://arxiv.org/abs/2612.19621\" target=\"_blank\" rel=\"noopener noreferrer\">MCP-Web (arXiv 2612.19621)</a>، وهي مسودة بحثية (preprint) لـ Fritz Lekschas وEmily Reif، الـ tools المولَّدة لثلاث قواعد نحوية للتمثيل المرئي (visualization grammars)، بمخططات (schemas) تتراوح بين 42k و385k من الـ tokens. استخدمت الـ tools الصغيرة الكثيرة في المتوسط 9–19 ضعفًا من الـ tokens مقارنة ببرنامج واحد يستدعيها، بينما وصل tool واحد من نوع JSON أو code، مع التوثيق الكامل، إلى جودة مماثلة.",
"t7": "تلك التجربة ليست عن Salesforce. وأنا أقرؤها على أنها سبب لقياس استهلاك الـ tokens قبل تقسيم عملية واحدة إلى tools كثيرة.",
"t8": "نقطة بداية عملية",
"t9": "ابدأ بـ tool واحد للقراءة فقط يجيب عن سؤال حقيقي واحد.",
"t10": "شغّله بصفتك مستخدمَين بصلاحيات وصول مختلفة وقارن النتائج.",
"t11": "لا تضف الـ tool التالي إلا عندما تحتاج إليه مهمة ما.",
"t12": "المصادر",
"t13": "روابط واردة في هذه المقالة. تم التحقق من الروابط في 29 ديسمبر 2026.",
"t14": "كُتبت بمساعدة الذكاء الاصطناعي اعتمادًا على ملخص أبحاث أسبوعي؛ وجرى التحقق من الادعاءات بمقارنتها بالمصادر المرتبطة."
}
}
};
