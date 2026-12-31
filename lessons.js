/* محتوى الحصص — مولّد من صفحات الموقع. متعدّلش بإيدك. */
window.LESSONS = [
 {
  "n": 1,
  "title": "أول صفحة ليك",
  "goal": "النهاردة هتكتب اسمك في صفحة ويب، وتشوفها بعينك.",
  "body": "<p class=\"intro\">مش محتاج تعرف حاجة قبل كده، ومش محتاج تحفظ. هتكتب سطرين، وتشوف النتيجة على طول.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html</div>\n<div class=\"mock\" style=\"background:#fff;text-align:start;padding:20px 16px\">\n<h4 style=\"color:#111;font-size:26px;margin:0 0 10px;font-weight:800\">أنا يوسف</h4>\n<p style=\"color:#111;text-align:start;margin:0;font-size:16px\">عندي ١١ سنة، وبحب الكورة والرسم.</p>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">ده شكل صفحتك آخر الحصة. أبيض وأسود ومش حلو؟ عادي. الألوان في الحصة الجاية.</p>\n\n<ul class=\"clean\"><li>صفحة فيها اسمك في عنوان كبير، وتحته جملة واحدة عنك.</li><li>الصفحة اسمها <code class=\"inl\">index.html</code>. بتفتح في أي متصفح، على أي موبايل.</li><li>آخر الحصة هتورّيها للي جنبك، ويقرا اسمك منها.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنتكلم شوية: هنطلع إيه في الآخر. بشوفكم الصفحة النهائية قبل ما نكتب حرف.</div></div><div class=\"row\"><div class=\"t\">٧ دقايق</div><div>أنا بعرض على الشاشة، وبضغط «شغّل» عشان تشوف النتيجة. إنت بتتفرج بس.</div></div><div class=\"row\"><div class=\"t\">٢٠ دقيقة</div><div>دورك إنت. كل خطوة بعرضها نص دقيقة، وإنت بتنفّذها في دقيقة، وبعدها «تم».</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك. تقوم من قدام الشاشة، وترجع بنشاط.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>كل واحد يقرا صفحته بصوته، ونشوف مين كتب حاجة تضحّك.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>نحفظ الصفحة، والواجب صغير جدًا.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">ده الملف كله. اكتبه، أو انسخه بالزرار. مش مهم تحفظه.</p>\n<div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n  &lt;p&gt;عندي ١١ سنة،\n     وبحب الكورة والرسم.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n  &lt;p&gt;عندي ١١ سنة،\n     وبحب الكورة والرسم.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>&lt;!DOCTYPE html&gt;</code></span><span class=\"ex\">أول سطر في أي صفحة. بيقول للمتصفح: أنا صفحة ويب، اتعامل معايا كده.</span></li><li><span class=\"pc\"><code>&lt;html&gt;</code></span><span class=\"ex\">الغلاف الكبير. كل حاجة في الصفحة بتتكتب جواه.</span></li><li><span class=\"pc\"><code>lang=\"ar\"</code></span><span class=\"ex\">بيقول: الكلام اللي هنا عربي.</span></li><li><span class=\"pc\"><code>dir=\"rtl\"</code></span><span class=\"ex\">بيخلي الصفحة تبدأ من اليمين، زي العربي بالظبط.</span></li><li><span class=\"pc\"><code>&lt;head&gt;</code></span><span class=\"ex\">بطاقة الصفحة. فيها معلومات عنها، والزائر مش شايفها.</span></li><li><span class=\"pc\"><code>&lt;meta charset=\"utf-8\"&gt;</code></span><span class=\"ex\">من غيره الحروف العربية بتطلع رموز غريبة زي Ø£.</span></li><li><span class=\"pc\"><code>&lt;title&gt;</code></span><span class=\"ex\">الاسم اللي بيظهر فوق في التاب، جنب علامة المتصفح.</span></li><li><span class=\"pc\"><code>&lt;body&gt;</code></span><span class=\"ex\">كل حاجة الزائر بيشوفها على الشاشة.</span></li><li><span class=\"pc\"><code>&lt;h1&gt;</code></span><span class=\"ex\">أكبر عنوان في الصفحة. h يعني heading، يعني عنوان.</span></li><li><span class=\"pc\"><code>&lt;p&gt;</code></span><span class=\"ex\">فقرة فيها جملة أو أكتر من الكلام.</span></li><li><span class=\"pc\"><code>&lt;/h1&gt; و &lt;/p&gt;</code></span><span class=\"ex\">كل تاج بيتقفل بنفس اسمه وقبله /. زي ما فتحت، اقفل.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">إزاي المتصفح يقرأ الصفحة؟</span><p>المتصفح بيقرأ الكود من فوق لتحت. كل تاج بيوضح له الجزء ده عنوان، ولا فقرة، ولا معلومات عن الصفحة.</p><p>لو نسيت تقفل تاج، المتصفح ممكن يضم له الكلام اللي بعده. عشان كده بنفتح ونقفل كل جزء في مكانه.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">لو نسيت حاجة واحدة بس، تبقى دي</span><p>أي حاجة بتفتحها لازم تقفلها. <code class=\"inl\">&lt;h1&gt;</code> بتتقفل بـ <code class=\"inl\">&lt;/h1&gt;</code>. التاج اللي مش مقفول بيبلع اللي بعده كله.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<ol class=\"steps\"><li>انزل لمربع المحرر تحت الكود. هتلاقي صفحة البداية جاهزة.</li><li>غيّر الاسم اللي جوه العنوان وخليه اسم تحبه أو لقب، من غير اسم المدرسة.</li><li>غيّر الجملة اللي تحت العنوان لحاجة بتحبها.</li><li>اضغط «شغّل». بص على المعاينة تحت وشوف اسمك.</li><li>جرّب جملة تانية، واضغط «شغّل» مرة كمان.</li><li>لو لخبطت، اضغط «رجّع الكود الأصلي» وابدأ من جديد.</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">اسمك ظهر، وبعده كل الكلام بقى عنوان كبير</p><p class=\"why\">نسيت تقفل العنوان.</p><p class=\"how\"><b>الحل:</b> اقفله: <code class=\"inl\">&lt;h1&gt;أنا يوسف&lt;/h1&gt;</code>. التاج اللي مش مقفول بيبلع اللي بعده.</p></div>\n<div class=\"mist\"><p class=\"what\">الحروف العربية طلعت رموز غريبة زي Ø£</p><p class=\"why\">مفيش <code class=\"inl\">charset</code> في الـ head.</p><p class=\"how\"><b>الحل:</b> حط <code class=\"inl\">&lt;meta charset=\"utf-8\"&gt;</code> أول حاجة جوه <code class=\"inl\">&lt;head&gt;</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">الجملة اللي كتبتها مش ظاهرة خالص</p><p class=\"why\">كتبتها بره <code class=\"inl\">&lt;body&gt;</code>.</p><p class=\"how\"><b>الحل:</b> أي حاجة الزائر بيشوفها، مكانها جوه <code class=\"inl\">&lt;body&gt;</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">الصفحة كلها بتبدأ من الشمال</p><p class=\"why\">ناقص <code class=\"inl\">dir=\"rtl\"</code>، أو علامات التنصيص مش مظبوطة.</p><p class=\"how\"><b>الحل:</b> خليها بالظبط: <code class=\"inl\">&lt;html lang=\"ar\" dir=\"rtl\"&gt;</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">المحرر بيلوّن الكلام كله أحمر ومش راضي يشغّل</p><p class=\"why\">تاج ناقص أو زيادة.</p><p class=\"how\"><b>الحل:</b> قارن آخر تاج كتبته بالكود فوق حرف بحرف. غالبًا <code class=\"inl\">&gt;</code> مكتوبة <code class=\"inl\">&lt;</code>.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>غيّر الجملة في صفحتك، وزوّد سطر عن لعبة أو أكلة بتحبها.</p></div>\n<p class=\"outro\">خلصت أول صفحة في حياتك. مش كبيرة؟ الحصة الجاية هنلوّنها.</p>",
  "files": [
   {
    "name": "index.html",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>صفحتي</title>\n</head>\n<body>\n  <h1>أنا يوسف</h1>\n  <p>عندي ١١ سنة،\n     وبحب الكورة والرسم.</p>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "إيه أول سطر بيتكتب في أي صفحة ويب؟",
    "a": [
     "⁦<!DOCTYPE html>⁩",
     "⁦<body>⁩",
     "⁦<h1>⁩",
     "⁦<title>⁩"
    ],
    "c": 0,
    "e": "أول سطر بيقول للمتصفح: دي صفحة ويب، اتعامل معاها كده."
   },
   {
    "q": "الكلام اللي الزائر بيشوفه على الشاشة، مكانه فين؟",
    "a": [
     "جوه ⁦<head>⁩",
     "جوه ⁦<title>⁩",
     "جوه ⁦<body>⁩",
     "بره الصفحة خالص"
    ],
    "c": 2,
    "e": "⁦<head>⁩ بطاقة الصفحة ومحدش بيشوفها. اللي بيتشاف كله جوه ⁦<body>⁩."
   },
   {
    "q": "التاج ⁦<h1>⁩ بيتقفل إزاي؟",
    "a": [
     "⁦<h1/>⁩",
     "⁦</h1>⁩",
     "⁦<\\h1>⁩",
     "مش بيتقفل"
    ],
    "c": 1,
    "e": "كل تاج بيتقفل بنفس اسمه وقبله /. زي ما فتحت، اقفل."
   },
   {
    "q": "الحروف العربية طلعت رموز غريبة زي Ø£. إيه الناقص؟",
    "a": [
     "سطر ⁦<meta charset=\"utf-8\">⁩",
     "تاج ⁦<title>⁩",
     "تاج ⁦<body>⁩",
     "فاصلة منقوطة في الآخر"
    ],
    "c": 0,
    "e": "من غير charset المتصفح مش عارف الحروف عربي، فبيطلع رموز."
   },
   {
    "q": "dir=\"rtl\" بيعمل إيه في الصفحة؟",
    "a": [
     "بيكبّر الخط",
     "بيخلي الصفحة تبدأ من اليمين زي العربي",
     "بيلوّن الكلام",
     "بيفتح تاب جديد"
    ],
    "c": 1,
    "e": "rtl يعني من اليمين للشمال، وده الطبيعي في العربي."
   }
  ]
 },
 {
  "n": 2,
  "title": "الألوان والخطوط",
  "goal": "النهاردة صفحتك هتبقى ملوّنة، والخط كبير يتقرا من بعيد.",
  "body": "<p class=\"intro\">نفس الكلام، ونفس الصفحة. الفرق كله في الألوان. ده اللي بيخلي الواحد يقول «شكلها حلو».</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:26px 18px\">\n<h4 style=\"color:#1c3f94;font-size:27px;margin:0 0 10px\">أنا يوسف</h4>\n<p style=\"color:#22252b;margin:0;font-size:16px\">عندي ١١ سنة، وبحب الكورة والرسم.</p>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">نفس الجملة بالظبط. بس الخلفية بقت كريمي، والعنوان أزرق، والكلام في النص.</p>\n\n<ul class=\"clean\"><li>لون خلفية، ولون للكلام، وخط أكبر.</li><li>الشغل ده بنكتبه في حتة اسمها <b>CSS</b>، وجواها بنقول لكل حاجة شكلها إيه.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنفتح صفحتنا من الحصة اللي فاتت، وبنحطها جنب صفحة ملوّنة. الفرق هو درس النهاردة.</div></div><div class=\"row\"><div class=\"t\">٧ دقايق</div><div>عرض: بغيّر لون الخلفية قدامكم، وبوريكم إن كل حاجة ليها اسم بنناديها بيه.</div></div><div class=\"row\"><div class=\"t\">٢٠ دقيقة</div><div>إنت بتلوّن: خلفية، لون كلام، حجم خط، ومحاذاة في النص.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>كل واحد يوري لونه، ويقول ليه اختاره.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>تجميع وواجب.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">الجديد كله جوه <code class=\"inl\">&lt;style&gt;</code>. الباقي زي ما هو.</p>\n<div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 20px;\n      text-align: center;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 40px;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n  &lt;p&gt;عندي ١١ سنة،\n     وبحب الكورة والرسم.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 20px;\n      text-align: center;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 40px;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n  &lt;p&gt;عندي ١١ سنة،\n     وبحب الكورة والرسم.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>&lt;style&gt;</code></span><span class=\"ex\">مكان الألوان والخطوط. بيتكتب في الـ head، عشان الصفحة تتظبط قبل ما تظهر.</span></li><li><span class=\"pc\"><code>body { }</code></span><span class=\"ex\">الحتة دي بتظبط الصفحة كلها. كل اللي جواها بياخد نفس اللون.</span></li><li><span class=\"pc\"><code>background-color</code></span><span class=\"ex\">لون الخلفية، اللي ورا الكلام.</span></li><li><span class=\"pc\"><code>color</code></span><span class=\"ex\">لون الكلام نفسه. خد بالك: دي لوحدها لون الكلام، مش الخلفية.</span></li><li><span class=\"pc\"><code>#fdf6e3</code></span><span class=\"ex\">لون مكتوب بشكل كود. أول حرفين أحمر، وبعدهم أخضر، وبعدهم أزرق.</span></li><li><span class=\"pc\"><code>font-size: 20px</code></span><span class=\"ex\">حجم الخط. px يعني بكسل. 20 أكبر من 16، فالخط بيكبر.</span></li><li><span class=\"pc\"><code>text-align: center</code></span><span class=\"ex\">بيخلي الكلام في نص الصفحة.</span></li><li><span class=\"pc\"><code>h1 { }</code></span><span class=\"ex\">دي بتظبط العنوان بس، وبتغلب لون الـ body.</span></li><li><span class=\"pc\"><code>; في آخر السطر</code></span><span class=\"ex\">كل خاصية بتتقفل بفاصلة منقوطة. من غيرها اللي بعدها بيتلغي.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">ليه بنفصل الشكل عن الكلام؟</span><p>HTML فيه الكلام والعناوين، وCSS بتقول للمتصفح شكلهم إيه. كده تقدر تغيّر اللون أو الحجم من غير ما تعيد كتابة الصفحة.</p><p>المتصفح يلاقي اسم العنصر في أول القاعدة، ويطبق عليه اللي جوه الأقواس. الفاصلة المنقوطة بتفصل كل اختيار عن اللي بعده.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">منين تجيب لون؟</span><p>افتح أي حاجة اسمها color picker، اختار اللون، وخد الكود اللي شكله <code class=\"inl\">#1c3f94</code>. جرّب دول: <code class=\"inl\">#1c3f94</code> أزرق، <code class=\"inl\">#d94f4f</code> أحمر، <code class=\"inl\">#1f7a5c</code> أخضر، <code class=\"inl\">#22252b</code> أسود مريح للعين.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<ol class=\"steps\"><li>افتح نفس ملف الحصة اللي فاتت.</li><li>جوه <code class=\"inl\">&lt;head&gt;</code>، تحت الـ title، افتح <code class=\"inl\">&lt;style&gt;</code> واقفلها <code class=\"inl\">&lt;/style&gt;</code>.</li><li>جوه الـ style اكتب <code class=\"inl\">body { }</code>، وسيب سطر فاضي بين الأقواس.</li><li>جوه الأقواس اكتب <code class=\"inl\">background-color: #fdf6e3;</code> ودوس تشغيل.</li><li>تحتها <code class=\"inl\">color: #22252b;</code> وشوف الكلام بقى أغمق.</li><li>تحتها <code class=\"inl\">font-size: 20px;</code> وشوف الخط كبر.</li><li>تحتها <code class=\"inl\">text-align: center;</code> وشوف الكلام جه في النص.</li><li>تحت قفلة body، اكتب <code class=\"inl\">h1 { color: #1c3f94; font-size: 40px; }</code>.</li><li>غيّر لون الخلفية للون إنت عايزه، ودوس تشغيل.</li><li>قول «تم»، وورّي شاشتك للي جنبك.</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">مفيش أي لون اتغير خالص</p><p class=\"why\">كتبت الـ style بره الـ head، أو نسيت تقفل <code class=\"inl\">&lt;/style&gt;</code>.</p><p class=\"how\"><b>الحل:</b> الـ <code class=\"inl\">&lt;style&gt;</code> جوه <code class=\"inl\">&lt;head&gt;</code>، ومقفولة.</p></div>\n<div class=\"mist\"><p class=\"what\">اللون مش بيتغير، والسطر اللي بعده واقف</p><p class=\"why\">ناقصة الفاصلة المنقوطة <code class=\"inl\">;</code>.</p><p class=\"how\"><b>الحل:</b> كل خاصية تنتهي بـ <code class=\"inl\">;</code>، حتى اللي قبل القوس المقفول.</p></div>\n<div class=\"mist\"><p class=\"what\">الخلفية بقت لون غريب</p><p class=\"why\">اللون مكتوب غلط: ناقص <code class=\"inl\">#</code> أو فيه حرف زيادة.</p><p class=\"how\"><b>الحل:</b> اللون ٦ خانات بعد <code class=\"inl\">#</code>: أرقام من 0 لـ 9، وحروف من a لـ f.</p></div>\n<div class=\"mist\"><p class=\"what\">الخط مش كبر</p><p class=\"why\">كتبت <code class=\"inl\">font-size: 20</code> من غير <code class=\"inl\">px</code>.</p><p class=\"how\"><b>الحل:</b> لازم الوحدة: <code class=\"inl\">font-size: 20px;</code></p></div>\n<div class=\"mist\"><p class=\"what\">العنوان أخد لون الكلام العادي</p><p class=\"why\">مفيش <code class=\"inl\">h1 { }</code>، أو الاسم مكتوب غلط زي <code class=\"inl\">H1</code>.</p><p class=\"how\"><b>الحل:</b> اكتبه <code class=\"inl\">h1</code> بحروف صغيرة، من غير نقطة.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>غيّر لون الخلفية للون بتحبه، وخلّي لون العنوان لون تاني، وكبّر عنوانك لـ <code class=\"inl\">48px</code>.</p></div>\n<p class=\"outro\">دلوقتي صفحتك ليها شخصية. الحصة الجاية هنحط فيها صورة وقايمة.</p>",
  "files": [
   {
    "name": "index.html",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحتي</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 20px;\n      text-align: center;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 40px;\n    }\n  </style>\n</head>\n<body>\n  <h1>أنا يوسف</h1>\n  <p>عندي ١١ سنة،\n     وبحب الكورة والرسم.</p>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "الألوان والخطوط (CSS) بتتكتب فين؟",
    "a": [
     "جوه ⁦<body>⁩",
     "جوه ⁦<title>⁩",
     "جوه ⁦<style>⁩ في الـ head",
     "في آخر الصفحة بعد ⁦</html>⁩"
    ],
    "c": 2,
    "e": "⁦<style>⁩ مكانها في الـ head، عشان الصفحة تتظبط قبل ما تظهر."
   },
   {
    "q": "إيه اللي بيلوّن الكلام نفسه؟",
    "a": [
     "⁦background-color⁩",
     "⁦color⁩",
     "⁦font-size⁩",
     "⁦text-align⁩"
    ],
    "c": 1,
    "e": "color لون الكلام. background-color لون اللي وراه."
   },
   {
    "q": "font-size: 24px معناه إيه؟",
    "a": [
     "حجم الخط ٢٤ بكسل",
     "لون الخط ٢٤",
     "عرض الصفحة ٢٤",
     "المسافة بين السطور ٢٤"
    ],
    "c": 0,
    "e": "px يعني بكسل. 24 أكبر من 16، فالخط بيكبر."
   },
   {
    "q": "نسيت الفاصلة المنقوطة ; في آخر خاصية. بيحصل إيه؟",
    "a": [
     "مفيش أي مشكلة",
     "الخاصية اللي بعدها بتتلغي",
     "الصفحة بتقفل",
     "اللون بيتحول أبيض"
    ],
    "c": 1,
    "e": "كل خاصية بتتقفل بـ ;. من غيرها اللي بعدها بيتلغي."
   },
   {
    "q": "عايز الكلام يبقى في نص الصفحة. تكتب إيه؟",
    "a": [
     "⁦text-align: center⁩",
     "⁦color: center⁩",
     "⁦font-size: center⁩",
     "⁦margin: none⁩"
    ],
    "c": 0,
    "e": "text-align: center بيوسّط الكلام في نص الصفحة."
   }
  ]
 },
 {
  "n": 3,
  "title": "الصور والقوائم",
  "goal": "النهاردة صفحتك هيبقى فيها صورة، وقايمة بالحاجات اللي بتحبها.",
  "body": "<p class=\"intro\">الصفحة اللي فيها كلام بس مملة. صورة واحدة بتغيّر شكلها خالص.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:24px 18px\">\n<h4 style=\"color:#1c3f94;font-size:26px;margin:0 0 8px\">أنا يوسف</h4>\n<p style=\"color:#22252b;margin:0 0 14px;font-size:15.5px\">عندي ١١ سنة، وبحب الكورة والرسم.</p>\n<div class=\"ph\" style=\"width:170px;height:112px\"></div>\n<ul><li>الكورة</li><li>الرسم</li><li>أفلام الكرتون</li></ul>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">المستطيل الملون ده صورة مؤقتة. في الحصة ٦ هتحط صورتك الحقيقية مكانها.</p>\n\n<ul class=\"clean\"><li>صورة في وسط الصفحة، وتحتها قايمة بالحاجات اللي بتحبها.</li><li>الصورة بتتكتب بـ <code class=\"inl\">&lt;img&gt;</code>، والقايمة بـ <code class=\"inl\">&lt;ul&gt;</code>.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنفتح صفحتنا من الحصة اللي فاتت، وبنشوف صفحة فيها صورة وقايمة.</div></div><div class=\"row\"><div class=\"t\">٧ دقايق</div><div>عرض: بزوّد صورة، وبغيّر لينكها قدامكم، وبعمل قايمة في نص دقيقة.</div></div><div class=\"row\"><div class=\"t\">٢٠ دقيقة</div><div>إنت بتشتغل: صورة، مقاسها، وقايمة ٣ حاجات بتحبها.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>كل واحد يقول حاجة واحدة من قايمته، ونشوف مين كتب حاجة غريبة.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>تجميع وواجب.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">الجديد: ٤ سطور للصورة، وسطر <code class=\"inl\">img</code>، والقايمة.</p>\n<div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 220px;\n      border-radius: 16px;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n  &lt;p&gt;عندي ١١ سنة،\n     وبحب الكورة والرسم.&lt;/p&gt;\n  &lt;img src=\"photo.png\"\n       alt=\"صورة عن الكورة\"&gt;\n  &lt;ul&gt;\n    &lt;li&gt;الكورة&lt;/li&gt;\n    &lt;li&gt;الرسم&lt;/li&gt;\n    &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n  &lt;/ul&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 220px;\n      border-radius: 16px;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n  &lt;p&gt;عندي ١١ سنة،\n     وبحب الكورة والرسم.&lt;/p&gt;\n  &lt;img src=\"photo.png\"\n       alt=\"صورة عن الكورة\"&gt;\n  &lt;ul&gt;\n    &lt;li&gt;الكورة&lt;/li&gt;\n    &lt;li&gt;الرسم&lt;/li&gt;\n    &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n  &lt;/ul&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>&lt;img&gt;</code></span><span class=\"ex\">تاج الصورة. ومش بيتقفل، مفيش <code class=\"inl\">&lt;/img&gt;</code>.</span></li><li><span class=\"pc\"><code>src=\"...\"</code></span><span class=\"ex\">مكان الصورة. src يعني المصدر.</span></li><li><span class=\"pc\"><code>alt=\"...\"</code></span><span class=\"ex\">وصف قصير للصورة. بيظهر لو الصورة ما اتحمّلتش، وقارئ الشاشة يقراه للي بيستخدمه.</span></li><li><span class=\"pc\"><code>width: 220px</code></span><span class=\"ex\">عرض الصورة. من غيره الصورة بتطلع بمقاسها الأصلي، وممكن تبوّظ الصفحة.</span></li><li><span class=\"pc\"><code>border-radius</code></span><span class=\"ex\">بيدوّر أركان الصورة. جرّب <code class=\"inl\">50%</code> لو عايزها دايرة.</span></li><li><span class=\"pc\"><code>&lt;ul&gt;</code></span><span class=\"ex\">قايمة من غير ترتيب. ul يعني unordered list.</span></li><li><span class=\"pc\"><code>&lt;li&gt;الكورة&lt;/li&gt;</code></span><span class=\"ex\">عنصر واحد في القايمة. li يعني list item.</span></li><li><span class=\"pc\"><code>٣ &lt;li&gt; جوه &lt;ul&gt;</code></span><span class=\"ex\">كل حاجة بتحبها في <code class=\"inl\">&lt;li&gt;</code> لوحدها، وكلهم جوه <code class=\"inl\">&lt;ul&gt;</code> واحدة.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">الصورة والقايمة: المتصفح يعمل إيه؟</span><p>المتصفح يفتح الصورة المكتوبة في src. لو ما لقاهاش، alt يشرح مكانها، وكمان قارئ الشاشة يقدر يقراه.</p><p>width بيحدد عرض الصورة عشان ما تطلعش بره شاشة الموبايل. وكل li بتبقى عنصر لوحده جوه القايمة.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">رابط الصورة منين؟</span><p>خد رابط ملف صورة نفسه، مش رابط صفحة كاملة. جرّبه لوحده: لو فتحت الصورة، يبقى الرابط شغال.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<ol class=\"steps\"><li>افتح صفحتك من الحصة اللي فاتت.</li><li>جوه الـ style، تحت <code class=\"inl\">h1</code>، زوّد <code class=\"inl\">img { width: 220px; border-radius: 16px; }</code>.</li><li>في المحرر، تحت الفقرة، ضيف سطر الصورة اللي في الكود.</li><li>دوس تشغيل. المفروض تشوف مستطيل بلون.</li><li>غيّر <code class=\"inl\">alt</code> لكلام يوصف صورتك.</li><li>تحت الصورة اكتب <code class=\"inl\">&lt;ul&gt;&lt;/ul&gt;</code>.</li><li>جوه الـ ul اكتب ٣ سطور <code class=\"inl\">&lt;li&gt;...&lt;/li&gt;</code> بحاجات بتحبها.</li><li>دوس تشغيل، وشوف القايمة نزلت تحت بعضها.</li><li>غيّر <code class=\"inl\">width</code> لـ <code class=\"inl\">160px</code>، وشوف الصورة صغرت.</li><li>قول «تم».</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">فيه مربع صغير بعلامة x مكان الصورة</p><p class=\"why\">لينك الصورة غلط، أو ناقص <code class=\"inl\">https://</code>.</p><p class=\"how\"><b>الحل:</b> افتح لينك الصورة لوحده في تاب جديد. لو مفتحش، اللينك هو المشكلة.</p></div>\n<div class=\"mist\"><p class=\"what\">الصورة طلعت كبيرة وخرجت بره الشاشة</p><p class=\"why\">مفيش <code class=\"inl\">width</code>، فالصورة واخدة مقاسها الأصلي.</p><p class=\"how\"><b>الحل:</b> حط <code class=\"inl\">img { width: 220px; }</code> وخلاص.</p></div>\n<div class=\"mist\"><p class=\"what\">القايمة طالعة بأرقام ١ ٢ ٣</p><p class=\"why\">كتبت <code class=\"inl\">&lt;ol&gt;</code> بدل <code class=\"inl\">&lt;ul&gt;</code>.</p><p class=\"how\"><b>الحل:</b> عايز نقط؟ <code class=\"inl\">&lt;ul&gt;</code>. عايز أرقام؟ <code class=\"inl\">&lt;ol&gt;</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">الحاجات طالعة كلها في سطر واحد</p><p class=\"why\">الـ <code class=\"inl\">&lt;li&gt;</code> بره <code class=\"inl\">&lt;ul&gt;</code>، أو مش مقفولة.</p><p class=\"how\"><b>الحل:</b> كل <code class=\"inl\">&lt;li&gt;</code> جوه الـ <code class=\"inl\">&lt;ul&gt;</code>، ومقفولة.</p></div>\n<div class=\"mist\"><p class=\"what\">كتبت <code class=\"inl\">&lt;/img&gt;</code> والمحرر بيشتكي</p><p class=\"why\">الصورة مش بتتقفل.</p><p class=\"how\"><b>الحل:</b> امسح <code class=\"inl\">&lt;/img&gt;</code>. التاج لوحده كفاية.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>زوّد حاجة رابعة بتحبها في القايمة، وغيّر عرض الصورة لـ <code class=\"inl\">170px</code>.</p></div>\n<p class=\"outro\">بقت صفحة فيها صورة وقايمة. الحصة الجاية هنرتّبها في صناديق.</p>",
  "files": [
   {
    "name": "index.html",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحتي</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 220px;\n      border-radius: 16px;\n    }\n  </style>\n</head>\n<body>\n  <h1>أنا يوسف</h1>\n  <p>عندي ١١ سنة،\n     وبحب الكورة والرسم.</p>\n  <img src=\"photo.png\"\n       alt=\"صورة عن الكورة\">\n  <ul>\n    <li>الكورة</li>\n    <li>الرسم</li>\n    <li>أفلام الكرتون</li>\n  </ul>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "إيه التاج اللي بيحط صورة في الصفحة؟",
    "a": [
     "⁦<pic>⁩",
     "⁦<image>⁩",
     "⁦<img>⁩",
     "⁦<photo>⁩"
    ],
    "c": 2,
    "e": "⁦<img>⁩ هو تاج الصورة، ومش بيتقفل."
   },
   {
    "q": "src في تاج الصورة معناه إيه؟",
    "a": [
     "مكان الصورة أو لينكها",
     "لون الصورة",
     "حجم الصورة",
     "اسم الصفحة"
    ],
    "c": 0,
    "e": "src يعني المصدر: الصورة موجودة فين."
   },
   {
    "q": "قايمة نقط بتتعمل بإيه؟",
    "a": [
     "⁦<p>⁩ و ⁦<br>⁩",
     "⁦<ul>⁩ و ⁦<li>⁩",
     "⁦<h1>⁩ و ⁦<h2>⁩",
     "⁦<img>⁩ بس"
    ],
    "c": 1,
    "e": "ul هي القايمة، وكل li عنصر جواها."
   },
   {
    "q": "لو الصورة مش ظهرت، alt بيعمل إيه؟",
    "a": [
     "بيكبّر الصورة",
     "بيغيّر مكانها",
     "بيوصف الصورة بدل ما تظهر",
     "بيحمّلها أسرع"
    ],
    "c": 2,
    "e": "alt كلام بيظهر لو الصورة مش موجودة، وبيعرف القارئ إن دي صورة إيه."
   },
   {
    "q": "الصورة طلعت كبيرة قوي. إيه أسهل حل؟",
    "a": [
     "تحط width ليها في الـ CSS",
     "تغيّر alt",
     "تشيل src",
     "تغيّر اسم الملف"
    ],
    "c": 0,
    "e": "width بتظبط عرض الصورة، وممكن تديها 220px مثلاً."
   }
  ]
 },
 {
  "n": 4,
  "title": "الترتيب والمسافات",
  "goal": "النهاردة صفحتك هتبقى صناديق ورا بعض، في النص، وبينهم مسافات.",
  "body": "<p class=\"intro\">الفرق بين صفحة شكلها معمول بحساب، وصفحة شكلها ملخبطة، هو المسافات. حاجة صغيرة، بتفرق كتير.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:16px 12px\">\n<div class=\"box\"><h4 style=\"color:#1c3f94;font-size:22px;margin:0 0 6px\">أنا يوسف</h4><p style=\"color:#22252b;margin:0;font-size:15px\">عندي ١١ سنة، وبحب الكورة والرسم.</p></div>\n<div class=\"box\"><div class=\"ph\" style=\"width:130px;height:88px;margin:0 auto\"></div></div>\n<div class=\"box\" style=\"text-align:start\"><ul style=\"margin:0\"><li>الكورة</li><li>الرسم</li><li>أفلام الكرتون</li></ul></div>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">كل حاجة بقت في صندوق أبيض لوحدها، والصناديق في نص الشاشة.</p>\n\n<ul class=\"clean\"><li>صفحتك متقسمة صناديق: صندوق للاسم، وصندوق للصورة، وصندوق للحاجات اللي بتحبها.</li><li>الصفحة في النص، وبين كل صندوق والتاني مسافة.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنشوف صفحتنا من الحصة اللي فاتت جنب صفحة الصناديق، وبنعدّ الفرق: الصناديق والمسافات.</div></div><div class=\"row\"><div class=\"t\">٧ دقايق</div><div>عرض: بعمل صندوق قدامكم، وبغيّر المسافة جواه وبره، وبتشوفوا الفرق بعينكم.</div></div><div class=\"row\"><div class=\"t\">٢٠ دقيقة</div><div>إنت بتشتغل: تقسم صفحتك تلات صناديق، وتظبط المسافات.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>كل واحد يوري شاشته، ويقول أنهي مسافة عجبته أكتر.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>تجميع وواجب.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">الجديد: <code class=\"inl\">div</code> و <code class=\"inl\">class</code>، والمسافات.</p>\n<div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;ul&gt;\n        &lt;li&gt;الكورة&lt;/li&gt;\n        &lt;li&gt;الرسم&lt;/li&gt;\n        &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;ul&gt;\n        &lt;li&gt;الكورة&lt;/li&gt;\n        &lt;li&gt;الرسم&lt;/li&gt;\n        &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>&lt;div&gt;</code></span><span class=\"ex\">صندوق بيلم حاجات مع بعض. لوحده مش بيبان، بس لما نلوّنه أو نحط له مسافة بيبان.</span></li><li><span class=\"pc\"><code>class=\"box\"</code></span><span class=\"ex\">اسم بنسمّي بيه الصندوق، عشان نلاقيه بعدين في الـ CSS.</span></li><li><span class=\"pc\"><code>.box { }</code></span><span class=\"ex\">النقطة في الأول معناها: كل حاجة اسمها box، مش تاج اسمه box.</span></li><li><span class=\"pc\"><code>max-width: 420px</code></span><span class=\"ex\">الصفحة متبقاش أعرض من 420 بكسل، عشان الكلام ما يطولش على الموبايل.</span></li><li><span class=\"pc\"><code>margin: 0 auto</code></span><span class=\"ex\">صفر فوق وتحت، و auto يمين وشمال. auto هي اللي بتوسّط الصفحة.</span></li><li><span class=\"pc\"><code>padding: 16px</code></span><span class=\"ex\">مسافة جوه الصندوق، بين الكلام وحافته.</span></li><li><span class=\"pc\"><code>margin-bottom: 14px</code></span><span class=\"ex\">مسافة تحت الصندوق، بينه وبين اللي بعده.</span></li><li><span class=\"pc\"><code>background-color: #ffffff</code></span><span class=\"ex\">الصندوق أبيض، والخلفية كريمي، فالفرق بيبان.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">إيه فايدة الصناديق والمسافات؟</span><p>div بيجمع حاجات تخص بعضها في صندوق واحد. لما تضيف له class، تقدر تظبط شكل كل الصناديق اللي ليها نفس الاسم مرة واحدة.</p><p>padding مسافة جوه الصندوق، وmargin مسافة بره. الاتنين بيمنعوا الكلام والصناديق من إنها تلزق في بعض.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">padding ولا margin؟</span><p><b>padding</b> مسافة جوه الصندوق، بين الكلام والحيطة. <b>margin</b> مسافة بره الصندوق، بينه وبين اللي جنبه.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<ol class=\"steps\"><li>افتح صفحتك من الحصة اللي فاتت.</li><li>جوه الـ style، زوّد <code class=\"inl\">.page</code> و <code class=\"inl\">.box</code> بالخصائص اللي في الكود.</li><li>جوه الـ body، لُف كل حاجة في <code class=\"inl\">&lt;div class=\"page\"&gt; ... &lt;/div&gt;</code>.</li><li>خلّي العنوان والفقرة جوه صندوق لوحده.</li><li>خلّي الصورة في صندوق لوحدها.</li><li>خلّي القايمة في صندوق لوحدها.</li><li>دوس تشغيل. المفروض تشوف ٣ صناديق بيض في نص الشاشة.</li><li>غيّر <code class=\"inl\">margin-bottom</code> من 14 لـ 30، وشوف المسافة كبرت.</li><li>غيّر <code class=\"inl\">padding</code> من 16 لـ 30، وشوف الكلام بعد عن الحرف.</li><li>رجّعهم زي الأول، وقول «تم».</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">الصناديق مش ظاهرة خالص</p><p class=\"why\">نسيت <code class=\"inl\">class=\"box\"</code> على الـ div، أو كتبت في الـ CSS <code class=\"inl\">box</code> من غير نقطة.</p><p class=\"how\"><b>الحل:</b> في HTML: <code class=\"inl\">class=\"box\"</code>. في CSS: <code class=\"inl\">.box</code> بنقطة.</p></div>\n<div class=\"mist\"><p class=\"what\">الصفحة لازقة في الشمال</p><p class=\"why\">نسيت <code class=\"inl\">margin: 0 auto;</code>.</p><p class=\"how\"><b>الحل:</b> من غير auto الصفحة مش هتتوسّط، حتى لو فيها max-width.</p></div>\n<div class=\"mist\"><p class=\"what\">الكلام لازق في حرف الصندوق</p><p class=\"why\">مفيش <code class=\"inl\">padding</code>.</p><p class=\"how\"><b>الحل:</b> زوّد <code class=\"inl\">padding: 16px;</code> جوه <code class=\"inl\">.box</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">الصناديق ملزوقة في بعض</p><p class=\"why\">مفيش <code class=\"inl\">margin-bottom</code>.</p><p class=\"how\"><b>الحل:</b> حط <code class=\"inl\">margin-bottom: 14px;</code> في <code class=\"inl\">.box</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">المحرر بيقول فيه غلطة ومش عارف فين</p><p class=\"why\">دخلت صندوق جوه صندوق، وقفلت واحد بدل التاني.</p><p class=\"how\"><b>الحل:</b> آخر حاجة تقفلها هي أول حاجة فتحتها. عدّ الـ div من فوق لتحت.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>زوّد صندوق رابع فيه حاجة بتحبها، وخلّي المسافة بين الصناديق 20px.</p></div>\n<p class=\"outro\">صفحتك بقت مرتبة. الحصة الجاية هنحط زرار يودّي مكان تاني.</p>",
  "files": [
   {
    "name": "index.html",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحتي</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"page\">\n\n    <div class=\"box\">\n      <h1>أنا يوسف</h1>\n      <p>عندي ١١ سنة،\n         وبحب الكورة والرسم.</p>\n    </div>\n\n    <div class=\"box\">\n      <img src=\"photo.png\"\n           alt=\"صورة عن الكورة\">\n    </div>\n\n    <div class=\"box\">\n      <ul>\n        <li>الكورة</li>\n        <li>الرسم</li>\n        <li>أفلام الكرتون</li>\n      </ul>\n    </div>\n\n  </div>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "تاج ⁦<div>⁩ بيعمل إيه؟",
    "a": [
     "بيكبّر الخط",
     "بيحوّل الكلام للينك",
     "بيعمل صندوق بيلم حاجات مع بعض",
     "بيلوّن الصفحة كلها"
    ],
    "c": 2,
    "e": "div صندوق ساكت، مش بيبان لوحده. بس لما نلوّنه أو نحط له مسافة بيبان."
   },
   {
    "q": "class=\"box\" ولاقيته في الـ CSS مكتوب .box. النقطة دي معناها إيه؟",
    "a": [
     "كل حاجة اسمها box",
     "تاج اسمه box",
     "لينك اسمه box",
     "صورة اسمها box"
    ],
    "c": 0,
    "e": "النقطة في الأول معناها: ده اسم (class) مش تاج."
   },
   {
    "q": "margin: 0 auto بتعمل إيه؟",
    "a": [
     "بتلوّن الصندوق",
     "بتوسّط الصندوق في نص الصفحة",
     "بتشيل الحدود",
     "بتكبّر الخط"
    ],
    "c": 1,
    "e": "auto يمين وشمال معناها: خد الباقي من الناحيتين، فالصندوق يتوسّط."
   },
   {
    "q": "إيه الفرق بين padding و margin؟",
    "a": [
     "مفيش فرق، نفس الحاجة",
     "padding جوه الصندوق، وmargin بره",
     "padding للصور بس",
     "margin للكلام بس"
    ],
    "c": 1,
    "e": "padding مسافة جوه بين الكلام والحيطة، وmargin مسافة بره بين الصندوق واللي بعده."
   },
   {
    "q": "ليه بنحط max-width: 420px للصفحة؟",
    "a": [
     "عشان الكلام ما يطولش على الموبايل",
     "عشان الصفحة تفتح أسرع",
     "عشان اللون يبان",
     "عشان الخط يكبر"
    ],
    "c": 0,
    "e": "420px عرض مريح للقراية على الموبايل، والصفحة مش بتطول أكتر منه."
   }
  ]
 },
 {
  "n": 5,
  "title": "اللينكات والأزرار",
  "goal": "النهاردة صفحتك هيبقى فيها زرار تدوس عليه يوديك مكان تاني.",
  "body": "<p class=\"intro\">أول مرة صفحتك تودّي حد لمكان. ده اللي بيخليها موقع، مش بس كلام.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:16px 12px\">\n<div class=\"box\"><h4 style=\"color:#1c3f94;font-size:22px;margin:0 0 6px\">أنا يوسف</h4><p style=\"color:#22252b;margin:0;font-size:15px\">عندي ١١ سنة، وبحب الكورة والرسم.</p></div>\n<div class=\"box\"><span style=\"display:inline-block;background:#1c3f94;color:#fff;padding:11px 24px;border-radius:999px;font-weight:800;font-size:15px\">موقع بحبه</span></div>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">شكله زرار، بس هو لينك. تدوس عليه يفتح صفحة تانية.</p>\n\n<ul class=\"clean\"><li>لينك على صفحة تانية، شكله زرار أزرق مدوّر.</li><li>اللينك بيتكتب بـ <code class=\"inl\">&lt;a&gt;</code>، والشكل من الـ CSS.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنشوف الفرق بين لينك عادي وزرار، وبنعرف إنهم نفس الحاجة.</div></div><div class=\"row\"><div class=\"t\">٧ دقايق</div><div>عرض: بعمل لينك، بغيّر شكله لزرار، وبضغط عليه قدامكم.</div></div><div class=\"row\"><div class=\"t\">٢٠ دقيقة</div><div>إنت بتشتغل: لينك، وشكله، ولون تاني.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>كل واحد يدوس على زراره، ويوري المكان اللي وداه.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>تجميع وواجب.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">الجديد: <code class=\"inl\">.btn</code> في الـ CSS، وسطر <code class=\"inl\">&lt;a&gt;</code> في الآخر.</p>\n<div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;ul&gt;\n        &lt;li&gt;الكورة&lt;/li&gt;\n        &lt;li&gt;الرسم&lt;/li&gt;\n        &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"https://ar.wikipedia.org\"\n         target=\"_blank\"&gt;موقع بحبه&lt;/a&gt;\n    &lt;/div&gt;\n\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;ul&gt;\n        &lt;li&gt;الكورة&lt;/li&gt;\n        &lt;li&gt;الرسم&lt;/li&gt;\n        &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"https://ar.wikipedia.org\"\n         target=\"_blank\"&gt;موقع بحبه&lt;/a&gt;\n    &lt;/div&gt;\n\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>&lt;a&gt;</code></span><span class=\"ex\">تاج اللينك. a يعني anchor. اللي بين الفتحة والقفلة هو الكلام اللي بتدوس عليه.</span></li><li><span class=\"pc\"><code>href=\"https://...\"</code></span><span class=\"ex\">هنا بتحط عنوان المكان اللي اللينك هيفتحه.</span></li><li><span class=\"pc\"><code>target=\"_blank\"</code></span><span class=\"ex\">بيخلي الصفحة تفتح في تاب جديد، وصفحتك تفضل مفتوحة.</span></li><li><span class=\"pc\"><code>class=\"btn\"</code></span><span class=\"ex\">بيدّي اللينك شكل الزرار اللي في الـ CSS.</span></li><li><span class=\"pc\"><code>display: inline-block</code></span><span class=\"ex\">بيخلي اللينك يتصرف زي الصندوق، فالحشو يشتغل عليه.</span></li><li><span class=\"pc\"><code>text-decoration: none</code></span><span class=\"ex\">بيشيل الخط اللي تحت اللينك. من غيره الزرار هيبقى فيه خط.</span></li><li><span class=\"pc\"><code>color: #ffffff</code></span><span class=\"ex\">لون الكلام جوه الزرار، لازم يبان على الغامق.</span></li><li><span class=\"pc\"><code>padding: 12px 24px</code></span><span class=\"ex\">فوق وتحت 12، يمين وشمال 24. ده اللي بيعمل شكل الزرار.</span></li><li><span class=\"pc\"><code>border-radius: 999px</code></span><span class=\"ex\">رقم كبير = أركان مدوّرة خالص، فبيطلع شكل كبسولة.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">إيه اللي بيخلّي اللينك يودّي لمكان؟</span><p>التاج a بيقول للمتصفح إن الجزء ده لينك. العنوان في href هو المكان اللي هيفتحه لما حد يدوس.</p><p>class=\"btn\" بيغيّر شكل اللينك بس. لو العنوان غلط، هيبان زرار حلو لكن مش هيوصل للمكان الصح.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">جرّب اللينك قبل ما تحطه</span><p>افتح اللينك لوحده الأول. لو مش شغال عندك، مش هيشتغل عند اللي بيفتح صفحتك.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<ol class=\"steps\"><li>افتح صفحتك من الحصة اللي فاتت.</li><li>جوه الـ style، تحت <code class=\"inl\">img</code>، زوّد <code class=\"inl\">.btn { ... }</code> بالخصائص اللي في الكود.</li><li>في آخر الـ body، جوه صندوق جديد، اكتب <code class=\"inl\">&lt;a class=\"btn\" href=\"https://ar.wikipedia.org\" target=\"_blank\"&gt;موقع بحبه&lt;/a&gt;</code>.</li><li>دوس تشغيل. المفروض تشوف كبسولة زرقا مكتوب فيها «موقع بحبه».</li><li>دوس عليها. لازم تفتح تاب جديد.</li><li>غيّر الكلام اللي جوه اللينك لحاجة إنت بتحبها.</li><li>غيّر اللينك لمكان إنت فعلًا بتحبه، وجرّبه.</li><li>غيّر لون الزرار لـ <code class=\"inl\">#d94f4f</code>، وشوف شكله.</li><li>قول «تم».</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">الزرار مش بيتفتح لما بدوس عليه</p><p class=\"why\">نسيت <code class=\"inl\">href</code>، أو كتبته من غير علامات تنصيص.</p><p class=\"how\"><b>الحل:</b> لازم: <code class=\"inl\">href=\"https://...\"</code> بالعلامات.</p></div>\n<div class=\"mist\"><p class=\"what\">الزرار فيه خط تحت الكلام</p><p class=\"why\">ناقص <code class=\"inl\">text-decoration: none;</code></p><p class=\"how\"><b>الحل:</b> حطها في <code class=\"inl\">.btn</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">الزرار شكله كلام عادي</p><p class=\"why\">ناقص <code class=\"inl\">padding</code> أو خلفية، أو <code class=\"inl\">class=\"btn\"</code> مش مكتوب على اللينك.</p><p class=\"how\"><b>الحل:</b> اتأكد إن الـ class على اللينك، وإن الـ CSS فيها خلفية وحشو.</p></div>\n<div class=\"mist\"><p class=\"what\">اللينك فتح جوه صفحتي</p><p class=\"why\">مفيش <code class=\"inl\">target=\"_blank\"</code>.</p><p class=\"how\"><b>الحل:</b> حطها لو عايز تاب جديد، وشيلها لو عايز نفس التاب.</p></div>\n<div class=\"mist\"><p class=\"what\">اللينك بيودّي لصفحة مش موجودة</p><p class=\"why\">العنوان فيه غلطة حرف، أو الصفحة اتقفلت.</p><p class=\"how\"><b>الحل:</b> افتح اللينك بنفسك الأول، وبعدين حطه.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>غيّر اللينك لحاجة بتحبها فعلًا: لعبة، أو فيديو، أو موقع كورة. وغيّر لون الزرار.</p></div>\n<p class=\"outro\">بقى في صفحتك زرار بيودّي مكان تاني. الحصة الجاية هنطلع الصفحة دي على النت.</p>",
  "files": [
   {
    "name": "index.html",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحتي</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"page\">\n\n    <div class=\"box\">\n      <h1>أنا يوسف</h1>\n      <p>عندي ١١ سنة،\n         وبحب الكورة والرسم.</p>\n    </div>\n\n    <div class=\"box\">\n      <img src=\"photo.png\"\n           alt=\"صورة عن الكورة\">\n    </div>\n\n    <div class=\"box\">\n      <ul>\n        <li>الكورة</li>\n        <li>الرسم</li>\n        <li>أفلام الكرتون</li>\n      </ul>\n    </div>\n\n    <div class=\"box\">\n      <a class=\"btn\"\n         href=\"https://ar.wikipedia.org\"\n         target=\"_blank\">موقع بحبه</a>\n    </div>\n\n  </div>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "تاج اللينك إيه؟",
    "a": [
     "⁦<link>⁩",
     "⁦<url>⁩",
     "⁦<a>⁩",
     "⁦<go>⁩"
    ],
    "c": 2,
    "e": "a يعني anchor. الكلام اللي بين الفتحة والقفلة هو اللي بتدوس عليه."
   },
   {
    "q": "href=\"https://...\" ده بيعني إيه؟",
    "a": [
     "العنوان اللي اللينك بيودّي له",
     "لون اللينك",
     "حجم الزرار",
     "اسم الملف"
    ],
    "c": 0,
    "e": "href يعني reference: اللينك بيودّي فين."
   },
   {
    "q": "target=\"_blank\" بيعمل إيه؟",
    "a": [
     "بيقفل الصفحة",
     "بيفتح اللينك في تاب جديد",
     "بيغيّر لون الزرار",
     "بيكبّر الكلام"
    ],
    "c": 1,
    "e": "الصفحة بتفتح في تاب جديد، وصفحتك تفضل مفتوحة زي ما هي."
   },
   {
    "q": "اللينك طالع وفيه خط تحته. تشيله إزاي؟",
    "a": [
     "⁦color: white⁩",
     "⁦text-decoration: none⁩",
     "⁦border-radius: 999px⁩",
     "⁦display: block⁩"
    ],
    "c": 1,
    "e": "text-decoration: none بتشيل الخط اللي تحت اللينك."
   },
   {
    "q": "عايز اللينك يبقى شكله كبسولة مدوّرة. تكتب إيه؟",
    "a": [
     "⁦border-radius: 999px⁩",
     "⁦font-size: 999px⁩",
     "⁦padding: none⁩",
     "⁦margin: 999px⁩"
    ],
    "c": 0,
    "e": "رقم كبير في border-radius = أركان مدوّرة خالص، فيطلع كبسولة."
   }
  ]
 },
 {
  "n": 6,
  "title": "الرفع على النت",
  "goal": "النهاردة صفحتك هتطلع من جهازك للنت، وتاخد لينك تبعته لأي حد.",
  "body": "<p class=\"intro\">الحصة دي هي اللي بتغيّر كل حاجة. الصفحة هتسيب جهازك، وتبقى لينك يفتح عند أي حد في الدنيا.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">رابط صفحتك هيظهر بعد النشر</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:20px 14px\">\n<h4 style=\"color:#1c3f94;font-size:22px;margin:0 0 6px\">أنا يوسف</h4>\n<p style=\"color:#22252b;margin:0 0 10px;font-size:15px\">عندي ١١ سنة، وبحب الكورة والرسم.</p>\n<span style=\"display:inline-block;background:#1c3f94;color:#fff;padding:9px 20px;border-radius:999px;font-weight:800;font-size:14px\">موقع بحبه</span>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">نفس الصفحة، بس اللينك فوق بقى حقيقي. ده اللينك اللي هتبعته.</p>\n\n<ul class=\"clean\"><li>لينك بيبدأ بـ <code class=\"inl\">https://</code>، بيفتح على موبايل باباك أو مامتك.</li><li>الملف اللي بنرفعه اسمه <code class=\"inl\">index.html</code> بالظبط. الاسم ده هو شرط إن اللينك يفتح لوحده.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنفتح صفحة حد فينا على موبايل، ونشوف اللينك. ده الهدف النهاردة.</div></div><div class=\"row\"><div class=\"t\">١٠ دقايق</div><div>المعلم بيشرح رفع الملف قدامكم، وبعدها يوريكم صفحة Pages.</div></div><div class=\"row\"><div class=\"t\">١٥ دقيقة</div><div>إنت بتجهّز ملفك. المعلم أو ولي أمرك ينشره من حسابه، وإنت ما تدخلش على حسابه.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٧ دقايق</div><div>كل واحد يبعت اللينك في الشات، وندوس عليه من موبايل تاني.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>تجميع وواجب.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">مفيش كود جديد النهاردة. المهم اسم الملف، وشكل اللينك.</p>\n<div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">اسم الملف: index.html\n\nبعد النشر، انسخ رابط الصفحة من Pages.</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;title&gt;صفحتي على النت&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;h1&gt;صفحتي على النت&lt;/h1&gt;\n  &lt;p&gt;هنا هتشوف صفحتك بعد ما تنشرها.&lt;/p&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>index.html</code></span><span class=\"ex\">لازم الاسم ده بالظبط. index معناه «ابدأ من هنا»، والمتصفح بيدوّر عليه أول حاجة.</span></li><li><span class=\"pc\"><code>index.html.txt</code></span><span class=\"ex\">أشهر غلطة في الكورس. لو في .txt في الآخر، المتصفح مش هيعرفها صفحة.</span></li><li><span class=\"pc\"><code>github.com</code></span><span class=\"ex\">الموقع اللي هنرفع عليه. مجاني، وبيخلي أي حد يفتح صفحتك.</span></li><li><span class=\"pc\"><code>Repository</code></span><span class=\"ex\">فولدر على النت، فيه ملفات مشروعك. بنسميه ريبو بالاختصار.</span></li><li><span class=\"pc\"><code>Settings ثم Pages</code></span><span class=\"ex\">المكان اللي بنقول فيه للموقع: خلّي الملفات دي تبقى صفحة على النت.</span></li><li><span class=\"pc\"><code>main</code></span><span class=\"ex\">اسم الفرع الأساسي. بنختاره في إعدادات Pages.</span></li><li><span class=\"pc\"><code>رابط الصفحة</code></span><span class=\"ex\">بعد النشر، انسخ الرابط اللي يظهر في صفحة Pages. شكله بيختلف حسب الحساب واسم المستودع.</span></li><li><span class=\"pc\"><code>وقت النشر</code></span><span class=\"ex\">ممكن ياخد النشر لحد ١٠ دقايق. لو الصفحة ما ظهرتش، استنى شوية وجرب الرابط تاني.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">إزاي الصفحة بتظهر على النت؟</span><p>GitHub Pages بياخد الملفات من الفرع والمجلد اللي اختارهم المسؤول عن النشر. وبيدوّر على index.html عشان يعرف أنهي صفحة يفتحها أول واحدة.</p><p>الرابط يفتح للناس على الإنترنت، والنشر ممكن ياخد لحد ١٠ دقايق. عشان كده ما نحطش معلومات خاصة في الصفحة.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">معلومة مهمة</span><p>GitHub بيشترط إن مستخدمه يكون عمره 13 سنة على الأقل. لو عمرك أقل من 13، ما تعملش حساب وما تدخلش على حساب حد تاني.</p><p>جهّز الملف، وخلي المعلم أو ولي أمرك ينشره من حسابه. الصفحة هتبقى متاحة على الإنترنت، فما تكتبش فيها رقمك أو عنوان بيتك، واستأذن ولي أمرك قبل النشر.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<ol class=\"steps\"><li>جهّز ملف صفحتك وسمّيه <code class=\"inl\">index.html</code> بالظبط.</li><li>لو عمرك أقل من 13 سنة، ما تعملش حساب GitHub. المعلم أو ولي أمرك هو اللي يكمل النشر من حسابه، وإنت ما تدخلش عليه.</li><li>المعلم أو ولي أمرك ينشئ مستودع جديد باسم <code class=\"inl\">my-page</code>، ويخليه Public عشان الصفحة تفتح بالرابط.</li><li>يرفع ملف <code class=\"inl\">index.html</code> في أول المستودع ويختار Commit changes.</li><li>يفتح Settings، وبعدها Pages. تحت Build and deployment يختار Deploy from a branch.</li><li>يختار الفرع <code class=\"inl\">main</code> والمجلد <code class=\"inl\">/ (root)</code>، وبعدين يضغط Save.</li><li>بعد ما يحفظ الإعدادات، ممكن النشر ياخد لحد ١٠ دقايق. لو الصفحة ما ظهرتش، استنى شوية وجرب تاني.</li><li>افتحوا الرابط على موبايل تاني. لو الصفحة ظهرت، كده بقت على النت.</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">صفحتك لسه ما ظهرتش</p><p class=\"why\">النشر بياخد وقت أول مرة.</p><p class=\"how\"><b>الحل:</b> ولي أمرك يتأكد من إعدادات Pages، وبعدها يستنى لحد ١٠ دقايق ويجرب تاني.</p></div>\n<div class=\"mist\"><p class=\"what\">اللينك بيفتح صفحة فيها اسم الملف مكتوب</p><p class=\"why\">الملف اسمه مش <code class=\"inl\">index.html</code> بالظبط، غالبًا بقى <code class=\"inl\">index.html.txt</code>.</p><p class=\"how\"><b>الحل:</b> غيّر الاسم، وارفعه تاني.</p></div>\n<div class=\"mist\"><p class=\"what\">اللينك بيقول Not Found والملف موجود</p><p class=\"why\">الملف اترفع جوه فولدر، مش في أول الريبو.</p><p class=\"how\"><b>الحل:</b> الملف لازم يكون في أول الريبو، جنب README لو موجود.</p></div>\n<div class=\"mist\"><p class=\"what\">الرابط شغال عندك ومش ظاهر على موبايل تاني</p><p class=\"why\">الموقع ممكن لسه بيجهّز الصفحة.</p><p class=\"how\"><b>الحل:</b> المعلم أو ولي أمرك يتأكد إن النشر متاح بالرابط، ويستنى لحد ١٠ دقايق قبل ما يجرب تاني.</p></div>\n<div class=\"mist\"><p class=\"what\">المسؤول عن النشر نسي كلمة المرور</p><p class=\"why\">ده يحصل عادي.</p><p class=\"how\"><b>الحل:</b> ولي الأمر أو المعلم يستخدم استعادة الحساب بنفسه. ما تبعتش كلمة المرور لأي حد.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>ابعت اللينك لواحد من أهلك، وخلّيه يفتحه من موبايله، واسأله: الصفحة ظهرت؟ ده أهم واجب في الكورس.</p></div>\n<p class=\"outro\">صفحتك بقت على النت. من هنا ورايح، أي حد تقوله «شوف دي» يقدر يشوفها.</p>",
  "files": [
   {
    "name": "index.html",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>صفحتي</title>\n</head>\n<body>\n  <h1>أنا ...</h1>\n  <p>اكتب هنا جملة واحدة عنك.</p>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "اسم الملف الأول في صفحتك لازم يبقى إيه؟",
    "a": [
     "⁦home.html⁩",
     "⁦index.html⁩",
     "صفحة.html",
     "⁦index.txt⁩"
    ],
    "c": 1,
    "e": "index معناه «ابدأ من هنا»، والمتصفح بيدوّر عليه أول حاجة."
   },
   {
    "q": "الملف اسمه index.html.txt. إيه المشكلة؟",
    "a": [
     "المتصفح مش هيعرفها صفحة",
     "هتفتح بسرعة زيادة",
     "الحروف هتطلع رموز",
     "اللون مش هيبان"
    ],
    "c": 0,
    "e": "الاسم لازم يبقى index.html بالظبط. أي حاجة زيادة في الآخر بتلغيه."
   },
   {
    "q": "الريبو (Repository) إيه؟",
    "a": [
     "برنامج على الموبايل",
     "نوع من اللينكات",
     "فولدر على النت فيه ملفات مشروعك",
     "حساب على النت"
    ],
    "c": 2,
    "e": "الريبو فولدر على النت، بنحط فيه ملفات الصفحة."
   },
   {
    "q": "فين بنقول للموقع يخلّي الملفات تبقى صفحة على النت؟",
    "a": [
     "Settings ثم Pages",
     "Settings ثم Password",
     "جوه ملف index.html",
     "في الـ README"
    ],
    "c": 0,
    "e": "من Settings، وPages، بنختار الفرع main والملفات تطلع على النت."
   },
   {
    "q": "أول مرة الصفحة بتاخد وقت قد إيه لحد ما تفتح؟",
    "a": [
     "دقيقة أو دقيقتين",
     "جزء من الثانية",
     "ساعة كاملة",
     "يوم كامل"
    ],
    "c": 0,
    "e": "أول مرة بس. مش عطل، استنى دقيقة أو دقيقتين."
   }
  ]
 },
 {
  "n": 7,
  "title": "صفحة تانية ولينك بينهم",
  "goal": "النهاردة عندك صفحتين على النت، وكل واحدة فيها زرار يوديك للتانية.",
  "body": "<p class=\"intro\">المواقع الكبيرة مش صفحة واحدة. عندها صفحة رئيسية، وصفحات تانية، وكلهم بيمشوا لبعض.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:16px 12px\">\n<div class=\"box\"><h4 style=\"color:#1c3f94;font-size:21px;margin:0 0 6px\">أنا يوسف</h4><p style=\"color:#22252b;margin:0;font-size:15px\">عندي ١١ سنة، وبحب الكورة والرسم.</p></div>\n<div class=\"box\"><span style=\"display:inline-block;background:#1c3f94;color:#fff;padding:10px 22px;border-radius:999px;font-weight:800;font-size:14px\">هواياتي بالتفصيل</span></div>\n</div>\n<div class=\"browserbar\" style=\"margin-top:10px\">hobbies.html</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:16px 12px\">\n<div class=\"box\"><h4 style=\"color:#1c3f94;font-size:21px;margin:0 0 6px\">هواياتي</h4><p style=\"color:#22252b;margin:0;font-size:15px\">الكورة · الرسم · أفلام الكرتون</p></div>\n<div class=\"box\"><span style=\"display:inline-block;background:#1c3f94;color:#fff;padding:10px 22px;border-radius:999px;font-weight:800;font-size:14px\">رجوع للصفحة الأولى</span></div>\n</div>\n\n<ul class=\"clean\"><li>ملفين في نفس الفولدر: <code class=\"inl\">index.html</code> و <code class=\"inl\">hobbies.html</code>.</li><li>كل ملف فيه زرار يودّي للتاني.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنفتح موقع حقيقي فيه أكتر من صفحة، ونشوف اللينكات بينهم.</div></div><div class=\"row\"><div class=\"t\">٨ دقايق</div><div>عرض: بنسخ الملف، بنغيّر اسمه، وبنعمل لينك بينهم في دقيقة.</div></div><div class=\"row\"><div class=\"t\">١٩ دقيقة</div><div>إنت بتشتغل: ملف تاني، ومحتواه، ولينك رايح ولينك راجع.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>كل واحد يورّي إن اللينك شغال، ويودّي وييجي قدامنا.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>تجميع وواجب.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">الملفين في نفس الفولدر، جنب بعض. ده شرط اللينك يشتغل.</p>\n<p class=\"small\" style=\"margin:0 0 6px\">index.html</p><div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحة يوسف&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"hobbies.html\"&gt;هواياتي بالتفصيل&lt;/a&gt;\n    &lt;/div&gt;\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحة يوسف&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"hobbies.html\"&gt;هواياتي بالتفصيل&lt;/a&gt;\n    &lt;/div&gt;\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<p class=\"small\" style=\"margin:0 0 6px\">hobbies.html</p><div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;هواياتي&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    ul {\n      list-style: none;\n      padding: 0;\n      margin: 0;\n      text-align: start;\n    }\n    li {\n      padding: 8px 0;\n      border-bottom: 1px solid #eeeeee;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;هواياتي&lt;/h1&gt;\n      &lt;ul&gt;\n        &lt;li&gt;الكورة: بلعب كل جمعة.&lt;/li&gt;\n        &lt;li&gt;الرسم: برسم عربيات.&lt;/li&gt;\n        &lt;li&gt;أفلام الكرتون: مغامرات.&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"index.html\"&gt;رجوع للصفحة الأولى&lt;/a&gt;\n    &lt;/div&gt;\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>hobbies.html</code></span><span class=\"ex\">لينك لملف جنب ملفك. اسمه بس، من غير أي حاجة قبله.</span></li><li><span class=\"pc\"><code>href=\"index.html\"</code></span><span class=\"ex\">ده الرجوع. index هو ملفك الأول، فبنناديه باسمه.</span></li><li><span class=\"pc\"><code>اسم الملف بالإنجليزي</code></span><span class=\"ex\">من غير مسافات ومن غير حروف عربية. المسافة بتكسر اللينك.</span></li><li><span class=\"pc\"><code>.html في اللينك</code></span><span class=\"ex\">لازم في اللينك كمان. من غيرها المتصفح بيدوّر على ملف مش موجود.</span></li><li><span class=\"pc\"><code>نفس الفولدر</code></span><span class=\"ex\">لو الملفين في مكانين مختلفين، اللينك لازم يقول التاني فين.</span></li><li><span class=\"pc\"><code>&lt;title&gt; مختلف</code></span><span class=\"ex\">كل صفحة ليها عنوان في التاب. لو العنوانين زي بعض، مش هتعرف إنت فين.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">إزاي المتصفح يلاقي الصفحة التانية؟</span><p>لما تكتب اسم hobbies.html بس، المتصفح بيدوّر على الملف جنب الصفحة اللي إنت فاتحها.</p><p>لو الاسم أو مكان الملف مختلف، الرابط مش هيلاقيه. عشان كده لازم اسم الملفين يبقى مضبوط وفي نفس المجلد.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">لينك لمكان تاني ولا لينك لصفحة عندك؟</span><p>لو الصفحة عندك: اسم الملف بس، زي <code class=\"inl\">href=\"hobbies.html\"</code>. لو موقع تاني: العنوان كامل من أول <code class=\"inl\">https://</code>.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<div class=\"callout tip\"><span class=\"lbl\">معلومة مهمة</span><p>لو عمرك أقل من 13 سنة، ما تعملش حساب GitHub وما تدخلش على حساب حد تاني. جهّز الملف، وخلي المعلم أو ولي أمرك ينشره من حسابه.</p><p>قبل ما تنشر: الصفحة هتبقى متاحة لأي حد على الإنترنت. ما تكتبش رقمك أو عنوان بيتك، واستأذن ولي أمرك قبل النشر.</p></div>\n<ol class=\"steps\"><li>افتح صفحتك، وانسخ الملف كله في ملف جديد اسمه <code class=\"inl\">hobbies.html</code>.</li><li>في الملف الجديد، غيّر الـ title لـ «هواياتي»، وغيّر <code class=\"inl\">&lt;h1&gt;</code> لـ «هواياتي».</li><li>امسح الصورة، وحط مكانها قايمة <code class=\"inl\">&lt;ul&gt;</code> فيها ٣ حاجات بتحبها وكلام عن كل واحدة.</li><li>غيّر الزرار في الملف الجديد لـ <code class=\"inl\">&lt;a class=\"btn\" href=\"index.html\"&gt;رجوع للصفحة الأولى&lt;/a&gt;</code>.</li><li>ارجع لـ <code class=\"inl\">index.html</code>، وغيّر الزرار لـ <code class=\"inl\">&lt;a class=\"btn\" href=\"hobbies.html\"&gt;هواياتي بالتفصيل&lt;/a&gt;</code>.</li><li>دوس على الزرار. لازم تروح للصفحة التانية.</li><li>دوس على «رجوع». لازم ترجع.</li><li>جهّز الملفين، وخلي المعلم أو ولي أمرك يرفعهم على GitHub في نفس المستودع.</li><li>افتح اللينك، وجرّب تروح وتيجي من الموبايل. قول «تم».</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">دوست على الزرار وطلع 404</p><p class=\"why\">اسم الملف في اللينك مش زي اسم الملف الحقيقي، أو الملف في فولدر تاني.</p><p class=\"how\"><b>الحل:</b> بص على اسم الملف بالظبط، وحطه في اللينك حرف بحرف.</p></div>\n<div class=\"mist\"><p class=\"what\">الملف الجديد اسمه hobbies.html.txt</p><p class=\"why\">الجهاز بيخفي الامتداد، فإنت كتبت .html وهو زوّد .txt.</p><p class=\"how\"><b>الحل:</b> خلّي الامتدادات ظاهرة في إعدادات الفولدر، وامسح .txt.</p></div>\n<div class=\"mist\"><p class=\"what\">اللينك شغال عندك ومش شغال على النت</p><p class=\"why\">نسيت ترفع الملف التاني، أو رفعته في فولدر تاني.</p><p class=\"how\"><b>الحل:</b> الملفين لازم يكونوا في نفس المكان على GitHub بالظبط.</p></div>\n<div class=\"mist\"><p class=\"what\">كتبت اسم الملف بمسافة في اللينك</p><p class=\"why\">المسافة بتكسر اللينك.</p><p class=\"how\"><b>الحل:</b> من غير مسافات. لو عايز تفصل، استخدم شرطة: <code class=\"inl\">my-hobbies.html</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">رجعت بزرار المتصفح ومفيش زرار رجوع في الصفحة</p><p class=\"why\">الصفحة التانية مش فيها لينك رجوع.</p><p class=\"how\"><b>الحل:</b> كل صفحة لازم يبقى فيها طريق يرجع منه الزائر.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>اعمل صفحة تالتة عن حاجة بتحبها في المدرسة، من غير ما تكتب اسم المدرسة أو معلومات خاصة، وحط لينك ليها من الصفحة الأولى.</p></div>\n<p class=\"outro\">بقى عندك موقع صغير، مش صفحة. الحصة الجاية هنظبطه على الموبايل.</p>",
  "files": [
   {
    "name": "الصفحة الأولى",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحة يوسف</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"page\">\n    <div class=\"box\">\n      <h1>أنا يوسف</h1>\n      <p>عندي ١١ سنة،\n         وبحب الكورة والرسم.</p>\n    </div>\n    <div class=\"box\">\n      <img src=\"photo.png\"\n           alt=\"صورة عن الكورة\">\n    </div>\n    <div class=\"box\">\n      <a class=\"btn\"\n         href=\"hobbies.html\">هواياتي بالتفصيل</a>\n    </div>\n  </div>\n</body>\n</html>"
   },
   {
    "name": "الصفحة التانية",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>هواياتي</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    ul {\n      list-style: none;\n      padding: 0;\n      margin: 0;\n      text-align: start;\n    }\n    li {\n      padding: 8px 0;\n      border-bottom: 1px solid #eeeeee;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"page\">\n    <div class=\"box\">\n      <h1>هواياتي</h1>\n      <ul>\n        <li>الكورة: بلعب كل جمعة.</li>\n        <li>الرسم: برسم عربيات.</li>\n        <li>أفلام الكرتون: مغامرات.</li>\n      </ul>\n    </div>\n    <div class=\"box\">\n      <a class=\"btn\"\n         href=\"index.html\">رجوع للصفحة الأولى</a>\n    </div>\n  </div>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "عندك ملفين جنب بعض: index.html و hobbies.html. اللينك للتاني يتكتب إزاي؟",
    "a": [
     "⁦href=\"https://hobbies\"⁩",
     "⁦href=\"hobbies.html\"⁩",
     "⁦href=\"hobbies\"⁩",
     "⁦href=\"#hobbies\"⁩"
    ],
    "c": 1,
    "e": "اسم الملف بس، من غير أي حاجة قبله، لأنه جنبه في نفس الفولدر."
   },
   {
    "q": "ليه اسم الملف لازم يبقى بالإنجليزي ومن غير مسافات؟",
    "a": [
     "لأن العربي مش مدعوم في المتصفحات",
     "لأن المسافة والحروف العربية بتكسر اللينك",
     "لأن الإنجليزي أسرع",
     "لأن الشركة بتطلب كده"
    ],
    "c": 1,
    "e": "اللينك بيلف على اسم الملف بالظبط. المسافة والرموز بتلخبطه."
   },
   {
    "q": "نسيت .html من اللينك. بيحصل إيه؟",
    "a": [
     "بيشتغل عادي",
     "المتصفح بيدوّر على ملف مش موجود",
     "بيفتح جوجل",
     "الخط بيكبر"
    ],
    "c": 1,
    "e": ".html لازم تبقى في اللينك كمان، مش في اسم الملف بس."
   },
   {
    "q": "الملفين لازم يكونوا فين عشان اللينك يشتغل؟",
    "a": [
     "في نفس الفولدر",
     "على سيرفرين مختلفين",
     "جوه الـ head",
     "جوه ملف واحد"
    ],
    "c": 0,
    "e": "نفس الفولدر = اللينك بيلاقيه على طول باسمه."
   },
   {
    "q": "ليه كل صفحة ليها ⁦<title>⁩ مختلف؟",
    "a": [
     "عشان تعرف إنت في أي صفحة من التاب",
     "عشان اللون يبان",
     "عشان الصفحة تفتح أسرع",
     "عشان الصور تتحمّل"
    ],
    "c": 0,
    "e": "العنوان اللي فوق في التاب. لو الاتنين زي بعض، مش هتعرف إنت فين."
   }
  ]
 },
 {
  "n": 8,
  "title": "الشكل على الموبايل",
  "goal": "النهاردة صفحتك هتتظبط على الموبايل: الخط مش صغير، ومفيش حاجة طالعة بره الشاشة.",
  "body": "<p class=\"intro\">أغلب الناس هتفتح صفحتك من موبايل. لو الشكل مش مظبوط هناك، مش هيقروا حاجة.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html — على الموبايل</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:12px 10px;max-width:280px;margin:0 auto\">\n<div class=\"box\" style=\"padding:12px\"><h4 style=\"color:#1c3f94;font-size:19px;margin:0 0 5px\">أنا يوسف</h4><p style=\"color:#22252b;margin:0;font-size:14px\">عندي ١١ سنة، وبحب الكورة والرسم.</p></div>\n<div class=\"box\" style=\"padding:10px\"><div class=\"ph\" style=\"width:100%;height:96px;margin:0\"></div></div>\n<div class=\"box\" style=\"padding:10px\"><span style=\"display:block;background:#1c3f94;color:#fff;padding:10px;border-radius:999px;font-weight:800;font-size:14px\">هواياتي بالتفصيل</span></div>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">الصورة واخدة عرض الشاشة، والزرار بعرض الصفحة، والخط مناسب للإيد.</p>\n\n<ul class=\"clean\"><li>سطر <code class=\"inl\">viewport</code> في الـ head، عشان الموبايل يفتح الصفحة بمقاسها الصح.</li><li>قاعدة <code class=\"inl\">@media</code> بتشتغل بس لما الشاشة تبقى صغيرة.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنفتح صفحتنا على موبايل حقيقي، ونشوف إيه اللي مش مظبوط.</div></div><div class=\"row\"><div class=\"t\">٨ دقايق</div><div>عرض: بنشيل سطر الـ viewport، ونشوف الفرق، وبعدين نرجّعه.</div></div><div class=\"row\"><div class=\"t\">١٩ دقيقة</div><div>إنت بتشتغل: viewport، وقاعدة الموبايل، والصورة والزرار.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>كل واحد يوري صفحته على موبايل اللي جنبه.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>تجميع وواجب.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">الجديد: سطر <code class=\"inl\">viewport</code> فوق، وبلوك <code class=\"inl\">@media</code> في الآخر.</p>\n<div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحة يوسف&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n\n    /* الشاشات الصغيرة: الموبايل */\n    @media (max-width: 500px) {\n      h1 { font-size: 28px; }\n      .page { padding: 12px; }\n      .box { padding: 14px; }\n      img { width: 100%; }\n      .btn { display: block; }\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"hobbies.html\"&gt;هواياتي بالتفصيل&lt;/a&gt;\n    &lt;/div&gt;\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحة يوسف&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n\n    /* الشاشات الصغيرة: الموبايل */\n    @media (max-width: 500px) {\n      h1 { font-size: 28px; }\n      .page { padding: 12px; }\n      .box { padding: 14px; }\n      img { width: 100%; }\n      .btn { display: block; }\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"hobbies.html\"&gt;هواياتي بالتفصيل&lt;/a&gt;\n    &lt;/div&gt;\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>&lt;meta name=\"viewport\"&gt;</code></span><span class=\"ex\">بيقول للموبايل: اعرض الصفحة بعرض الشاشة الحقيقي، مش بعرض لابتوب مصغّر.</span></li><li><span class=\"pc\"><code>width=device-width</code></span><span class=\"ex\">خد عرض الجهاز نفسه.</span></li><li><span class=\"pc\"><code>initial-scale=1</code></span><span class=\"ex\">ابدأ من غير تصغير ولا تكبير.</span></li><li><span class=\"pc\"><code>@media (max-width: 500px)</code></span><span class=\"ex\">القواعد اللي جواه بتشتغل بس لو الشاشة أصغر من 500 بكسل.</span></li><li><span class=\"pc\"><code>h1 { font-size: 28px; }</code></span><span class=\"ex\">نفس العنوان، بس أصغر على الموبايل. 34 كبير على شاشة صغيرة.</span></li><li><span class=\"pc\"><code>img { width: 100%; }</code></span><span class=\"ex\">الصورة تاخد عرض الصندوق اللي هي جواه، فمش هتطلع بره الشاشة.</span></li><li><span class=\"pc\"><code>.btn { display: block; }</code></span><span class=\"ex\">الزرار ياخد سطر كامل، فيبقى سهل يتدوس بالإيد.</span></li><li><span class=\"pc\"><code>ترتيب القواعد</code></span><span class=\"ex\">قواعد الموبايل في الآخر، عشان هي اللي تغلب.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">إزاي الموبايل يختار شكل الصفحة؟</span><p>سطر viewport بيقول للمتصفح يستخدم عرض شاشة الموبايل الحقيقي، بدل ما يصغّر صفحة كمبيوتر.</p><p>@media قاعدة بشرط: المتصفح يطبق اللي جواها بس لما الشاشة أصغر من الرقم. والقواعد اللي تيجي بعدين ممكن تغيّر نفس الخاصية.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">إزاي تشوف صفحتك زي الموبايل وإنت على لابتوب؟</span><p>كليك يمين، واختار Inspect، وبعدين دوس على أيقونة الموبايل (شكل مستطيل صغير). كده تشوف صفحتك بعرض موبايل من غير ما تفتح موبايل.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<div class=\"callout tip\"><span class=\"lbl\">معلومة مهمة</span><p>لو عمرك أقل من 13 سنة، ما تعملش حساب GitHub وما تدخلش على حساب حد تاني. جهّز الملف، وخلي المعلم أو ولي أمرك ينشره من حسابه.</p><p>قبل ما تنشر: الصفحة هتبقى متاحة لأي حد على الإنترنت. ما تكتبش رقمك أو عنوان بيتك، واستأذن ولي أمرك قبل النشر.</p></div>\n<ol class=\"steps\"><li>افتح صفحتك، واتأكد إن سطر <code class=\"inl\">&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;</code> موجود في الـ head.</li><li>افتح الصفحة على موبايل. لو الكلام صغير جدًا، الـ viewport هو السبب.</li><li>انزل لآخر الـ style، وتحت آخر قاعدة، سيب سطر فاضي.</li><li>اكتب <code class=\"inl\">@media (max-width: 500px) { }</code>، وسيب سطر فاضي جوه الأقواس.</li><li>جوه الأقواس اكتب <code class=\"inl\">h1 { font-size: 28px; }</code>.</li><li>تحتها <code class=\"inl\">.page { padding: 12px; }</code> و <code class=\"inl\">.box { padding: 14px; }</code>.</li><li>تحتها <code class=\"inl\">img { width: 100%; }</code>.</li><li>تحتها <code class=\"inl\">.btn { display: block; }</code>.</li><li>اعمل Refresh على الموبايل، وشوف الفرق.</li><li>خلي المعلم أو ولي أمرك يرفع الملف المحدّث. وبعدها افتحوا الصفحة تاني وقولوا «تم».</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">الصفحة على الموبايل صغيرة جدًا، كأنها صفحة لابتوب مصغّرة</p><p class=\"why\">مفيش سطر <code class=\"inl\">viewport</code>.</p><p class=\"how\"><b>الحل:</b> حطه في الـ head بالظبط زي ما هو في الكود.</p></div>\n<div class=\"mist\"><p class=\"what\">قواعد الموبايل مش شغالة خالص</p><p class=\"why\">الـ <code class=\"inl\">@media</code> مكتوب قبل القواعد العادية، أو الأقواس مش مقفولة.</p><p class=\"how\"><b>الحل:</b> الـ media في الآخر، وكل <code class=\"inl\">{</code> ليها <code class=\"inl\">}</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">الصورة طالعة بره الشاشة</p><p class=\"why\">عرضها ثابت بالبكسل، زي 300px.</p><p class=\"how\"><b>الحل:</b> جوه الـ media حط <code class=\"inl\">img { width: 100%; }</code>.</p></div>\n<div class=\"mist\"><p class=\"what\">الزرار صغير وصعب يتدوس بالإيد</p><p class=\"why\">الزرار بحجم الكلام بس.</p><p class=\"how\"><b>الحل:</b> جوه الـ media حط <code class=\"inl\">.btn { display: block; }</code>، وكبّر الـ padding.</p></div>\n<div class=\"mist\"><p class=\"what\">الشاشة بتتحرك يمين وشمال وإنت بتقرا</p><p class=\"why\">فيه حاجة أعرض من الشاشة، غالبًا صورة أو لينك طويل.</p><p class=\"how\"><b>الحل:</b> حط <code class=\"inl\">img { width: 100%; }</code> و <code class=\"inl\">body { margin: 0; }</code>.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>غيّر <code class=\"inl\">max-width</code> في الـ media لـ <code class=\"inl\">600px</code>، وزوّد قاعدة بتكبّر المسافة بين الصناديق على الموبايل.</p></div>\n<p class=\"outro\">صفحتك بقت مظبوطة على أي شاشة. الحصة الجاية بنجمع كل حاجة.</p>",
  "files": [
   {
    "name": "index.html",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحة يوسف</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n\n    /* الشاشات الصغيرة: الموبايل */\n    @media (max-width: 500px) {\n      h1 { font-size: 28px; }\n      .page { padding: 12px; }\n      .box { padding: 14px; }\n      img { width: 100%; }\n      .btn { display: block; }\n    }\n  </style>\n</head>\n<body>\n  <div class=\"page\">\n    <div class=\"box\">\n      <h1>أنا يوسف</h1>\n      <p>عندي ١١ سنة،\n         وبحب الكورة والرسم.</p>\n    </div>\n    <div class=\"box\">\n      <img src=\"photo.png\"\n           alt=\"صورة عن الكورة\">\n    </div>\n    <div class=\"box\">\n      <a class=\"btn\"\n         href=\"hobbies.html\">هواياتي بالتفصيل</a>\n    </div>\n  </div>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "سطر ⁦<meta name=\"viewport\">⁩ بيعمل إيه؟",
    "a": [
     "بيغيّر لون الصفحة",
     "بيخلي الموبايل يعرض الصفحة بعرض الشاشة الحقيقي",
     "بيكبّر الخط",
     "بيسرّع التحميل"
    ],
    "c": 1,
    "e": "من غيره الموبايل بيعرض الصفحة كأنها على لابتوب ويصغّرها، فالكلام يبقى صغير."
   },
   {
    "q": "@media (max-width: 500px) معناها إيه؟",
    "a": [
     "القواعد جواها تشتغل بس لو الشاشة أصغر من ٥٠٠ بكسل",
     "للشاشات الكبيرة بس",
     "للطباعة بس",
     "للصور بس"
    ],
    "c": 0,
    "e": "القاعدة بتشتغل على الموبايل بس، والشاشة الكبيرة بتاخد القواعد العادية."
   },
   {
    "q": "الصورة على الموبايل طلعت بره الشاشة. إيه الحل؟",
    "a": [
     "⁦img { color: red; }⁩",
     "⁦img { width: 100%; }⁩",
     "⁦img { margin: 0; }⁩",
     "⁦img { display: none; }⁩"
    ],
    "c": 1,
    "e": "width: 100% بيخلي الصورة تاخد عرض الصندوق اللي هي جواه."
   },
   {
    "q": "قواعد الموبايل في الـ CSS تتكتب فين؟",
    "a": [
     "في الآخر، بعد القواعد العادية",
     "في الأول خالص",
     "في ملف تاني",
     "جوه الـ body"
    ],
    "c": 0,
    "e": "اللي بييجي في الآخر بيغلب، فقواعد الموبايل تتكتب في الآخر."
   },
   {
    "q": "عايز الزرار ياخد سطر كامل على الموبايل. تكتب إيه؟",
    "a": [
     "⁦display: none⁩",
     "⁦display: block⁩",
     "⁦color: white⁩",
     "⁦padding: 0⁩"
    ],
    "c": 1,
    "e": "display: block بيخلي الزرار واخد السطر كله، فيبقى سهل يتدوس بالإيد."
   }
  ]
 },
 {
  "n": 9,
  "title": "صفحتك الكاملة",
  "goal": "النهاردة صفحتك بتبقى كاملة، وبعدها نعمل صفحة الفصل اللي فيها كل الولاد.",
  "body": "<p class=\"intro\">النهاردة مش هتتعلم حاجة جديدة. هتجمع اللي اتعلمته كله في صفحة واحدة تحبها.</p>\n<h2>النهاردة هنعمل إيه</h2>\n\n<div class=\"browserbar\">index.html</div>\n<div class=\"mock\" style=\"background:#fdf6e3;padding:12px 10px\">\n<div class=\"box\" style=\"padding:12px\"><h4 style=\"color:#1c3f94;font-size:20px;margin:0 0 5px\">أنا يوسف</h4><p style=\"color:#22252b;margin:0;font-size:14px\">عندي ١١ سنة، وبحب الكورة والرسم.</p></div>\n<div class=\"box\" style=\"padding:10px\"><div class=\"ph\" style=\"width:120px;height:80px;margin:0 auto\"></div></div>\n<div class=\"box\" style=\"padding:12px\"><h4 style=\"color:#1c3f94;font-size:17px;margin:0 0 6px\">هواياتي</h4><ul style=\"max-width:none\"><li>الكورة</li><li>الرسم</li><li>أفلام الكرتون</li></ul></div>\n<div class=\"box\" style=\"padding:10px\"><span style=\"display:block;background:#1c3f94;color:#fff;padding:10px;border-radius:999px;font-weight:800;font-size:14px\">هواياتي بالتفصيل</span></div>\n</div>\n<p class=\"small\" style=\"margin-top:8px\">دي الصفحة اللي هتتبعت لأهلك في آخر الكورس.</p>\n\n<ul class=\"clean\"><li>صفحتك النهائية، فيها كل حاجة اتعلمتها في ٨ حصص.</li><li>وصفحة تانية اسمها صفحة الفصل، فيها اسم كل واحد في المجموعة ولينكه.</li></ul>\n<h2>٤٥ دقيقة هنمشي كده</h2>\n<div class=\"plan\"><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بنشوف صفحة كاملة، وبنعدّ فيها الحاجات اللي اتعلمناها.</div></div><div class=\"row\"><div class=\"t\">٨ دقايق</div><div>عرض: بجمّع الصفحة الكاملة قدامكم من الملفات القديمة.</div></div><div class=\"row\"><div class=\"t\">٢٠ دقيقة</div><div>إنت بتكمّل صفحتك: ناقص إيه؟ صورة؟ قايمة؟ زرار؟ مسافات؟</div></div><div class=\"row\"><div class=\"t\">٥ دقايق</div><div>بريك.</div></div><div class=\"row\"><div class=\"t\">٤ دقايق</div><div>صفحة الفصل: كل واحد يبعت لينكه، وأنا بجمعهم في صفحة واحدة.</div></div><div class=\"row\"><div class=\"t\">٣ دقايق</div><div>مراجعة سريعة، وبعدين كل واحد يورّي صفحته.</div></div></div>\n<h2>الكود اللي هنكتبه</h2>\n<p class=\"small\">الكود الأول هو صفحتك إنت. الكود التاني بيتعمل مرة واحدة للمجموعة كلها.</p>\n<p class=\"small\" style=\"margin:0 0 6px\">صفحتك الكاملة</p><div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحة يوسف&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    h2 {\n      color: #1c3f94;\n      font-size: 21px;\n      margin: 0 0 10px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    ul {\n      list-style: none;\n      padding: 0;\n      margin: 0;\n      text-align: start;\n    }\n    li {\n      padding: 7px 0;\n      border-bottom: 1px solid #eeeeee;\n    }\n    li:last-child {\n      border-bottom: 0;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n\n    @media (max-width: 500px) {\n      h1 { font-size: 28px; }\n      .page { padding: 12px; }\n      img { width: 100%; }\n      .btn { display: block; }\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h2&gt;هواياتي&lt;/h2&gt;\n      &lt;ul&gt;\n        &lt;li&gt;الكورة&lt;/li&gt;\n        &lt;li&gt;الرسم&lt;/li&gt;\n        &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"hobbies.html\"&gt;هواياتي بالتفصيل&lt;/a&gt;\n    &lt;/div&gt;\n\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div><section class=\"playground\" aria-label=\"محرر الأكواد والمعاينة\"><h2>جرّب الكود بنفسك</h2><p>غيّر حاجة صغيرة في الكود، واضغط «شغّل». النتيجة هتظهر تحت. «نسخ الكل» ينسخ الكود، و«مسح الكل» يفضّي المحرر، و«رجّع الكود الأصلي» يرجّع البداية.</p><label for=\"student-code\">الكود</label><textarea id=\"student-code\" rows=\"12\" dir=\"ltr\" spellcheck=\"false\" wrap=\"soft\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحة يوسف&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    h2 {\n      color: #1c3f94;\n      font-size: 21px;\n      margin: 0 0 10px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    ul {\n      list-style: none;\n      padding: 0;\n      margin: 0;\n      text-align: start;\n    }\n    li {\n      padding: 7px 0;\n      border-bottom: 1px solid #eeeeee;\n    }\n    li:last-child {\n      border-bottom: 0;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n\n    @media (max-width: 500px) {\n      h1 { font-size: 28px; }\n      .page { padding: 12px; }\n      img { width: 100%; }\n      .btn { display: block; }\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;أنا يوسف&lt;/h1&gt;\n      &lt;p&gt;عندي ١١ سنة،\n         وبحب الكورة والرسم.&lt;/p&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;img src=\"photo.png\"\n           alt=\"صورة عن الكورة\"&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;h2&gt;هواياتي&lt;/h2&gt;\n      &lt;ul&gt;\n        &lt;li&gt;الكورة&lt;/li&gt;\n        &lt;li&gt;الرسم&lt;/li&gt;\n        &lt;li&gt;أفلام الكرتون&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n\n    &lt;div class=\"box\"&gt;\n      &lt;a class=\"btn\"\n         href=\"hobbies.html\"&gt;هواياتي بالتفصيل&lt;/a&gt;\n    &lt;/div&gt;\n\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</textarea><div class=\"playground-buttons\"><button type=\"button\" id=\"run-code\">شغّل</button><button type=\"button\" id=\"copy-code\">نسخ الكل</button><button type=\"button\" id=\"clear-code\">مسح الكل</button><button type=\"button\" id=\"reset-code\">رجّع الكود الأصلي</button></div><p class=\"editor-status\" id=\"editor-status\" aria-live=\"polite\"></p><h3>المعاينة</h3><iframe id=\"student-preview\" sandbox=\"allow-popups\" title=\"معاينة صفحتك بمقاس الموبايل\"></iframe></section>\n<p class=\"small\" style=\"margin:0 0 6px\">صفحة الفصل</p><div class=\"codewrap\"><button class=\"copy\" type=\"button\">انسخ الكود</button><pre class=\"\">&lt;!DOCTYPE html&gt;\n&lt;html lang=\"ar\" dir=\"rtl\"&gt;\n&lt;head&gt;\n  &lt;meta charset=\"utf-8\"&gt;\n  &lt;meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\"&gt;\n  &lt;title&gt;صفحات فصلنا&lt;/title&gt;\n  &lt;style&gt;\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 30px;\n      margin: 0 0 6px;\n    }\n    ul {\n      list-style: none;\n      padding: 0;\n      margin: 0;\n    }\n    li {\n      padding: 10px 0;\n      border-bottom: 1px solid #eeeeee;\n    }\n    a {\n      color: #1c3f94;\n      font-weight: 800;\n      text-decoration: none;\n    }\n  &lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  &lt;div class=\"page\"&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;h1&gt;صفحات فصلنا&lt;/h1&gt;\n      &lt;p&gt;كل واحد عمل صفحته بإيده.&lt;/p&gt;\n    &lt;/div&gt;\n    &lt;div class=\"box\"&gt;\n      &lt;ul&gt;\n        &lt;li&gt;&lt;a href=\"https://youssef.github.io/my-page/\"&gt;\n          يوسف&lt;/a&gt;&lt;/li&gt;\n        &lt;li&gt;&lt;a href=\"https://maryam.github.io/my-page/\"&gt;\n          مريم&lt;/a&gt;&lt;/li&gt;\n        &lt;li&gt;&lt;a href=\"https://ali.github.io/my-page/\"&gt;\n          علي&lt;/a&gt;&lt;/li&gt;\n        &lt;li&gt;&lt;a href=\"https://nour.github.io/my-page/\"&gt;\n          نور&lt;/a&gt;&lt;/li&gt;\n      &lt;/ul&gt;\n    &lt;/div&gt;\n  &lt;/div&gt;\n&lt;/body&gt;\n&lt;/html&gt;</pre></div>\n<h3>كل سطر بيقول إيه</h3>\n<ul class=\"lines\"><li><span class=\"pc\"><code>كل حاجة في مكانها</code></span><span class=\"ex\">العنوان في صندوق، الصورة في صندوق، الحاجات اللي بتحبها في صندوق، والزرار في صندوق.</span></li><li><span class=\"pc\"><code>h2</code></span><span class=\"ex\">عنوان أصغر من h1، للجزء اللي جوه الصندوق زي «هواياتي».</span></li><li><span class=\"pc\"><code>li:last-child</code></span><span class=\"ex\">آخر عنصر في القايمة بس. بنشيل منه الخط اللي تحته.</span></li><li><span class=\"pc\"><code>border-bottom</code></span><span class=\"ex\">خط رفيع بين كل حاجة والتانية، بيفصلهم من غير زحمة.</span></li><li><span class=\"pc\"><code>@media</code></span><span class=\"ex\">نفس القاعدة اللي في الحصة ٨، بتظبط الصفحة على الموبايل.</span></li><li><span class=\"pc\"><code>رابط صفحة الطالب</code></span><span class=\"ex\">في صفحة الفصل، كل اسم يودّي لصفحة صاحبه بعد ما المعلم يضيف الرابط الحقيقي.</span></li><li><span class=\"pc\"><code>&lt;a&gt; في صفحة الفصل</code></span><span class=\"ex\">اللينك هو اللي بيتدوس عليه، والكلام اللي جواه هو اسم الطفل.</span></li></ul><div class=\"callout tip\"><span class=\"lbl\">إزاي تجمع كل حاجة في صفحة واحدة؟</span><p>كل صندوق بيجمع أجزاء قريبة من بعض. العنوان يوضح بداية كل جزء، والمسافات بتخلي الصفحة سهلة القراءة.</p><p>في صفحة الفصل، كل لينك لازم يكون رابط صفحة حقيقي. لو صفحة حد ما اتنشرتش، اللينك بتاعه مش هيشتغل لسه.</p></div>\n<div class=\"callout tip\"><span class=\"lbl\">قبل ما ترفع، بص على الحاجات دي</span><p>اسمك مكتوب صح؟ الصورة ظاهرة؟ القايمة فيها ٣ حاجات؟ الزرار بيفتح؟ على الموبايل مفيش حاجة طالعة بره الشاشة؟ لو كل ده تمام، ارفع.</p></div>\n<h2>امشي معايا خطوة خطوة</h2>\n<p class=\"small\">خطوة واحدة في كل مرة. خلصت خطوة، قول «تم».</p>\n<div class=\"callout tip\"><span class=\"lbl\">معلومة مهمة</span><p>لو عمرك أقل من 13 سنة، ما تعملش حساب GitHub وما تدخلش على حساب حد تاني. جهّز الملف، وخلي المعلم أو ولي أمرك ينشره من حسابه.</p><p>قبل ما تنشر: الصفحة هتبقى متاحة لأي حد على الإنترنت. ما تكتبش رقمك أو عنوان بيتك، واستأذن ولي أمرك قبل النشر.</p></div>\n<ol class=\"steps\"><li>افتح صفحتك، وبص على الكود بتاعك جنب الكود الكامل فوق.</li><li>كمّل اللي ناقص: صندوق لكل جزء، وعنوان <code class=\"inl\">h2</code> للحاجات اللي بتحبها.</li><li>اتأكد إن <code class=\"inl\">@media</code> في الآخر، وإن الصورة <code class=\"inl\">width: 100%</code> على الموبايل.</li><li>افتح صفحتك على الموبايل، وامشي من فوق لتحت. فيه حاجة طالعة بره الشاشة؟ صلّحها.</li><li>خلي المعلم أو ولي أمرك ينشر الصفحة من حسابه. افتحوا الرابط على موبايل تاني للتأكد.</li><li>ابعت لينك صفحتك في الشات.</li><li>في صفحة الفصل، كل لينك بيتحط جنب اسم صاحبه.</li><li>افتح صفحة الفصل، ودوس على كل اسم. كلهم لازم يفتحوا.</li><li>ابعت لينك صفحة الفصل للي جنبك، وخلّيه يدوس على اسمك.</li></ol>\n<h2>لو ظهرلك كذا</h2>\n<div class=\"mist\"><p class=\"what\">صفحتي فيها حاجات أكتر من صفحة صاحبي</p><p class=\"why\">كل واحد زوّد حاجة بحبها. ده عادي، مش غلط.</p><p class=\"how\"><b>الحل:</b> المهم إن كل جزء في صندوقه، والمسافات مظبوطة.</p></div>\n<div class=\"mist\"><p class=\"what\">لينك في صفحة الفصل بيفتح 404</p><p class=\"why\">اسم الحساب أو الريبو مكتوب غلط، أو الصفحة لسه مش مرفوعة.</p><p class=\"how\"><b>الحل:</b> افتح لينك كل واحد الأول، وبعدين حطه في صفحة الفصل.</p></div>\n<div class=\"mist\"><p class=\"what\">الصفحة على الموبايل بتتحرك يمين وشمال</p><p class=\"why\">حاجة أعرض من الشاشة، غالبًا الصورة.</p><p class=\"how\"><b>الحل:</b> شوف قاعدة <code class=\"inl\">img { width: 100%; }</code> جوه الـ media.</p></div>\n<div class=\"mist\"><p class=\"what\">الألوان بقت مش متناسقة</p><p class=\"why\">كل مرة بتحط لون جديد من غير ما تشيل القديم.</p><p class=\"how\"><b>الحل:</b> اختار لونين أو تلاتة بس، واستخدمهم في كل الصفحة.</p></div>\n<div class=\"mist\"><p class=\"what\">نسيت ترفع آخر تعديل</p><p class=\"why\">شغال على الملف عندك بس، مش على النت.</p><p class=\"how\"><b>الحل:</b> كل تعديل بتحبه: ارفع الملف تاني، واستنى دقيقة، واعمل Refresh.</p></div>\n<h2>واجبك</h2>\n<div class=\"callout fix\"><span class=\"lbl\">حاجة صغيرة، ٥ دقايق</span><p>جهّز صفحتك للعرض، واتأكد إن كل حاجة شغالة وإنك عارف تشرحها.</p></div>\n<p class=\"outro\">خلصت الكورس. خليك فخور بصفحتك، وورّيها للي بتحبهم.</p>",
  "files": [
   {
    "name": "الصفحة الأولى",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحة يوسف</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 34px;\n      margin: 0 0 8px;\n    }\n    h2 {\n      color: #1c3f94;\n      font-size: 21px;\n      margin: 0 0 10px;\n    }\n    img {\n      width: 200px;\n      border-radius: 16px;\n    }\n    ul {\n      list-style: none;\n      padding: 0;\n      margin: 0;\n      text-align: start;\n    }\n    li {\n      padding: 7px 0;\n      border-bottom: 1px solid #eeeeee;\n    }\n    li:last-child {\n      border-bottom: 0;\n    }\n    .btn {\n      display: inline-block;\n      background-color: #1c3f94;\n      color: #ffffff;\n      padding: 12px 24px;\n      border-radius: 999px;\n      text-decoration: none;\n      font-weight: 800;\n    }\n\n    @media (max-width: 500px) {\n      h1 { font-size: 28px; }\n      .page { padding: 12px; }\n      img { width: 100%; }\n      .btn { display: block; }\n    }\n  </style>\n</head>\n<body>\n  <div class=\"page\">\n\n    <div class=\"box\">\n      <h1>أنا يوسف</h1>\n      <p>عندي ١١ سنة،\n         وبحب الكورة والرسم.</p>\n    </div>\n\n    <div class=\"box\">\n      <img src=\"photo.png\"\n           alt=\"صورة عن الكورة\">\n    </div>\n\n    <div class=\"box\">\n      <h2>هواياتي</h2>\n      <ul>\n        <li>الكورة</li>\n        <li>الرسم</li>\n        <li>أفلام الكرتون</li>\n      </ul>\n    </div>\n\n    <div class=\"box\">\n      <a class=\"btn\"\n         href=\"hobbies.html\">هواياتي بالتفصيل</a>\n    </div>\n\n  </div>\n</body>\n</html>"
   },
   {
    "name": "الصفحة التانية",
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\"\n        content=\"width=device-width,\n                 initial-scale=1\">\n  <title>صفحات فصلنا</title>\n  <style>\n    body {\n      background-color: #fdf6e3;\n      color: #22252b;\n      font-size: 18px;\n      text-align: center;\n    }\n    .page {\n      max-width: 420px;\n      margin: 0 auto;\n      padding: 18px;\n    }\n    .box {\n      background-color: #ffffff;\n      border-radius: 18px;\n      padding: 16px;\n      margin-bottom: 14px;\n    }\n    h1 {\n      color: #1c3f94;\n      font-size: 30px;\n      margin: 0 0 6px;\n    }\n    ul {\n      list-style: none;\n      padding: 0;\n      margin: 0;\n    }\n    li {\n      padding: 10px 0;\n      border-bottom: 1px solid #eeeeee;\n    }\n    a {\n      color: #1c3f94;\n      font-weight: 800;\n      text-decoration: none;\n    }\n  </style>\n</head>\n<body>\n  <div class=\"page\">\n    <div class=\"box\">\n      <h1>صفحات فصلنا</h1>\n      <p>كل واحد عمل صفحته بإيده.</p>\n    </div>\n    <div class=\"box\">\n      <ul>\n        <li><a href=\"https://youssef.github.io/my-page/\">\n          يوسف</a></li>\n        <li><a href=\"https://maryam.github.io/my-page/\">\n          مريم</a></li>\n        <li><a href=\"https://ali.github.io/my-page/\">\n          علي</a></li>\n        <li><a href=\"https://nour.github.io/my-page/\">\n          نور</a></li>\n      </ul>\n    </div>\n  </div>\n</body>\n</html>"
   }
  ],
  "quiz": [
   {
    "q": "صفحتك الكاملة بتتقسم إزاي؟",
    "a": [
     "صفحة واحدة من غير أي تقسيم",
     "صناديق (div) لكل جزء: الاسم، الصورة، الهوايات",
     "صور بس",
     "ملفات كتير"
    ],
    "c": 1,
    "e": "كل جزء في صندوق لوحده، والصفحة تبقى مرتبة."
   },
   {
    "q": "إيه الفرق بين ⁦<h1>⁩ و ⁦<h2>⁩؟",
    "a": [
     "h2 عنوان أصغر جوه جزء من الصفحة",
     "h2 أكبر من h1",
     "مفيش فرق خالص",
     "h2 بيتكتب للينكات"
    ],
    "c": 0,
    "e": "h1 أكبر عنوان، وh2 عنوان أصغر جوه جزء زي «هواياتي»."
   },
   {
    "q": "li:last-child بتختار إيه؟",
    "a": [
     "أول عنصر في القايمة",
     "آخر عنصر في القايمة",
     "كل العناصر",
     "الصور بس"
    ],
    "c": 1,
    "e": "آخر عنصر بس، بنشيل منه الخط اللي تحته عشان الشكل يبقى نضيف."
   },
   {
    "q": "border-bottom بيعمل إيه؟",
    "a": [
     "بيشيل العنصر",
     "بيحط خط رفيع تحت العنصر يفصل بينهم",
     "بيلوّن الكلام",
     "بيكبّر الخط"
    ],
    "c": 1,
    "e": "خط رفيع بين كل حاجة والتانية، بيفصلهم من غير زحمة."
   },
   {
    "q": "صفحة الفصل فيها إيه؟",
    "a": [
     "اسم كل طالب وجنبه لينك صفحته",
     "صور بس",
     "كود بس",
     "أسماء من غير لينكات"
    ],
    "c": 0,
    "e": "كل اسم جنبه لينك صفحته الكامل، فأي حد يدوس يروح للصفحة."
   }
  ]
 }
];
