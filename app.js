/* ============================================================
   خطة البكالوريا · سنة كاملة — منطق الصفحة
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. محتوى الخطة (سنة كاملة: 40 يوم × 5 أجزاء، بلوكات 20 يوم) ---------- */
  var PLAN = [
    {d:1, a:['عربي','الوحدة ١ · د١ العلم بين القانون والضمير + نحو: الأسماء الخمسة'], b:['برمجة','ف١ · ١-١ تطور تكنولوجيا المعلومات والتحول الاجتماعي'], g:['ثقافة مالية','الادخار: ليه بندخر وإزاي'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:2, a:['إنجليزي','Unit 1 · A: Social Media and Self-Image / Exploring Modern Lifestyles'], b:['تاريخ','و١ · د١ بناء الدولة المصرية واستمرارها عبر التاريخ'], g:['ثقافة مالية','إعداد ميزانية شخصية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:3, a:['عربي','د٢ الخلق جوهر الفضيلة + نحو: تابع الأسماء الخمسة والتطبيق'], b:['برمجة','١-٢ كيف يعمل الذكاء الاصطناعي + ١-٣ الذكاء الاصطناعي في الحياة اليومية والصناعة'], g:['ثقافة مالية','الاستثمار والمخاطر'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:4, a:['إنجليزي','Unit 1 · B: Whose Responsibility Is It? / Understanding Mental Health'], b:['تاريخ','د٢ الدولة المصرية القديمة ومقاومة الاحتلال'], g:['ثقافة مالية','التمويل الرقمي والمحافظ الإلكترونية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:5, a:['عربي','د٣ العلم نور (نص شعري) + مراجعة الوحدة الأولى'], b:['برمجة','١-٤ القضايا الأخلاقية للذكاء الاصطناعي + مراجعة الفصل الأول'], g:['ثقافة مالية','الضرائب ببساطة'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:6, a:['إنجليزي','Unit 2 · A: Screen Time and Young People / Creative Arts as Leisure Activities'], b:['تاريخ','د٣ التحولات الكبرى في مصر (العصر الوسيط)'], g:['ثقافة مالية','التأمين: ليه مهم'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:7, a:['عربي','الوحدة ٢ · د١ التقنية وصناعة الرأي العام + نحو: الممنوع من الصرف'], b:['برمجة','ف٢ · ٢-١ تقنيات التشفير والمصادقة'], g:['ثقافة مالية','الادخار: ليه بندخر وإزاي'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:8, a:['إنجليزي','Unit 2 · B: Sport and Physical Activity / Not Exactly a Relaxing Day + Review A'], b:['تاريخ','د٤ التحولات الكبرى في مصر (العصر الحديث) + تقييم الوحدة الأولى'], g:['ثقافة مالية','إعداد ميزانية شخصية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:9, a:['عربي','د٢ بين الذَّوق والعقل + نحو: تابع الممنوع من الصرف والتطبيق'], b:['برمجة','٢-٢ تصميم أمن الشبكات'], g:['ثقافة مالية','الاستثمار والمخاطر'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:10, a:['إنجليزي','Unit 3 · A: Sites of Memory / The Museum as a Storyteller'], b:['تاريخ','و٢ · د١ سياسات الاحتلال بمصر في العصر الحديث'], g:['ثقافة مالية','التمويل الرقمي والمحافظ الإلكترونية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:11, a:['عربي','د٣ أثر الكلمة وحفظ اللسان (نص شعري) + مراجعة الوحدة الثانية'], b:['برمجة','٢-٣ الاستجابة للحوادث الأمنية وإدارة المخاطر + مراجعة الفصل الثاني'], g:['ثقافة مالية','الضرائب ببساطة'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:12, a:['إنجليزي','Unit 3 · B: The Viral Past / Social Media and Historical Events'], b:['تاريخ','د٢ صمود الشعب المصري ومقاومة الاحتلال'], g:['ثقافة مالية','التأمين: ليه مهم'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:13, a:['عربي','الوحدة ٣ · د١ حقوق الإنسان بين العالمية والخصوصية + نحو: النعت والبدل'], b:['برمجة','ف٣ · ٣-١ البنية العامة لتطبيقات الويب + ٣-٢ طرق الاتصال في تطبيقات الويب'], g:['ثقافة مالية','الادخار: ليه بندخر وإزاي'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:14, a:['إنجليزي','Unit 4 · A: Food Waste / Beyond the Brand'], b:['تاريخ','د٣ ثورة ٢٣ يوليو والتحولات الكبرى في مصر'], g:['ثقافة مالية','إعداد ميزانية شخصية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:15, a:['عربي','د٢ الحرية الفكرية + نحو: العطف'], b:['برمجة','٣-٣ أساسيات تكنولوجيا الواجهة الأمامية + مراجعة الفصل الثالث'], g:['ثقافة مالية','الاستثمار والمخاطر'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:16, a:['إنجليزي','Unit 4 · B: Digital Consumption / Black Friday and Sales Culture + Review B'], b:['تاريخ','د٤ الهُوية الوطنية في مواجهة الاستعمار الجديد + تقييم الوحدة الثانية'], g:['ثقافة مالية','التمويل الرقمي والمحافظ الإلكترونية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:17, a:['عربي','د٣ يا أخي الإنسان (نص شعري) + مراجعة الوحدة الثالثة'], b:['برمجة','ف٤ · ٤-١ أنواع الوسائط وخصائصها + ٤-٢ تصميم المعلومات وتجربة المستخدم'], g:['ثقافة مالية','الضرائب ببساطة'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:18, a:['إنجليزي','Unit 5 · A: The Climate Crisis / Renewable Energy – Powering a Sustainable Future'], b:['تاريخ','و٣ · د١ حركات التحرر ضد الاحتلال الفرنسي والإيطالي + د٢ ضد البريطاني والإسباني'], g:['ثقافة مالية','التأمين: ليه مهم'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:19, a:['عربي','مراجعة النحو الثمانية + تدريب مقالي واختيار من متعدد على الوحدات الثلاث'], b:['برمجة','٤-٣ أساليب تقييم المواقع + ٤-٤ التحسين التكراري + مراجعة الفصل الرابع'], g:['ثقافة مالية','الادخار: ليه بندخر وإزاي'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:20, a:['إنجليزي','Unit 5 · B: Greening Projects in Egypt / Individual and Collective Actions'], b:['تاريخ','د٣ مرتكزات الدور المصري إقليميًا ودوليًا + د٤ دور مصر في دعم حركات التحرر'], g:['ثقافة مالية','إعداد ميزانية شخصية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:21, a:['عربي','الوحدة ٤ · د١ المرأة وبناء الدولة الحديثة'], b:['برمجة','ف٥ · ٥-١ طرق جمع البيانات'], g:['ثقافة مالية','الاستثمار والمخاطر'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:22, a:['إنجليزي','Unit 6 · The Space We Share — A World for All'], b:['تاريخ','و٤ · د١ مقدمات الحرب العالمية الأولى'], g:['ثقافة مالية','التمويل الرقمي والمحافظ الإلكترونية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:23, a:['عربي','الوحدة ٤ · د٢ مصر الحقيقة والمرأة المصرية'], b:['برمجة','ف٥ · ٥-٢ تنقية البيانات وتحويلها'], g:['ثقافة مالية','الضرائب ببساطة'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:24, a:['إنجليزي','Unit 6 · Reading, vocabulary and grammar practice'], b:['تاريخ','و٤ · د٢ الحرب العالمية الأولى: المعارك الكبرى'], g:['ثقافة مالية','التأمين: ليه مهم'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:25, a:['عربي','الوحدة ٤ · د٣ نص شعري: أهواك يا وطني'], b:['برمجة','ف٥ · ٥-٣ البيانات المفتوحة وواجهات برمجة التطبيقات'], g:['ثقافة مالية','الادخار: ليه بندخر وإزاي'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:26, a:['إنجليزي','Unit 7 · Discovering Your Passion — Passion & Purpose'], b:['تاريخ','و٤ · د٣ مقدمات الحرب العالمية الثانية'], g:['ثقافة مالية','إعداد ميزانية شخصية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:27, a:['عربي','الوحدة ٥ · د١ التفاوض… إستراتيجية القيادة الواعية'], b:['برمجة','ف٦ · ٦-١ الاستدلال الإحصائي'], g:['ثقافة مالية','الاستثمار والمخاطر'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:28, a:['إنجليزي','Unit 7 · Reading, vocabulary and grammar practice'], b:['تاريخ','و٤ · د٤ من الحرب العالمية الثانية إلى الحرب الباردة'], g:['ثقافة مالية','التمويل الرقمي والمحافظ الإلكترونية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:29, a:['عربي','الوحدة ٥ · د٢ القيادة أمانة وعدل'], b:['برمجة','ف٦ · ٦-٢ تحليل الانحدار وتقييمه'], g:['ثقافة مالية','الضرائب ببساطة'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:30, a:['إنجليزي','Unit 8 · Pathways to Progress — Identity Across Time'], b:['تاريخ','و٥ · د١ القضية الفلسطينية والتحولات الدولية حتى ١٩٤٨'], g:['ثقافة مالية','التأمين: ليه مهم'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:31, a:['عربي','الوحدة ٥ · د٣ نص شعري: دعوة إلى السلام'], b:['برمجة','ف٦ · ٦-٣ تمثيل البيانات المرئي والتواصل'], g:['ثقافة مالية','الادخار: ليه بندخر وإزاي'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:32, a:['إنجليزي','Unit 8 · Reading, vocabulary and grammar practice'], b:['تاريخ','و٥ · د٢ مصر والصراع العربي الإسرائيلي'], g:['ثقافة مالية','إعداد ميزانية شخصية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:33, a:['عربي','الوحدة ٦ · د١ المثقف في العصر الرقمي'], b:['برمجة','ف٧ · ٧-١ أساسيات التعلم الآلي'], g:['ثقافة مالية','الاستثمار والمخاطر'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:34, a:['إنجليزي','Unit 9 · Circles of Belonging — Belonging & Well-being'], b:['تاريخ','و٥ · د٣ حرب أكتوبر ١٩٧٣ (ملحمة العبور والنصر)'], g:['ثقافة مالية','التمويل الرقمي والمحافظ الإلكترونية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:35, a:['عربي','الوحدة ٦ · د٢ الثقافة أداة الحلية'], b:['برمجة','ف٧ · ٧-٢ الشبكات العصبية والتعلم العميق'], g:['ثقافة مالية','الضرائب ببساطة'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:36, a:['إنجليزي','Unit 9 · Reading, vocabulary and grammar practice'], b:['تاريخ','و٥ · د٤ مصر والقضية الفلسطينية بعد ١٩٧٣'], g:['ثقافة مالية','التأمين: ليه مهم'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:37, a:['عربي','الوحدة ٦ · د٣ نص شعري: غربة وحنين'], b:['برمجة','ف٧ · ٧-٣ نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي'], g:['ثقافة مالية','الادخار: ليه بندخر وإزاي'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:38, a:['إنجليزي','Unit 10 · Behind the Buy — Invisible Consumption'], b:['تاريخ','و٦ · د١+د٢ مفهوم السلام العالمي وتحديات تحقيقه'], g:['ثقافة مالية','إعداد ميزانية شخصية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
    {d:39, a:['عربي','مراجعة الوحدات ٤–٦ + تدريب على النصوص والقواعد'], b:['برمجة','مشروع تطبيقي + مراجعة الفصول ٥–٧'], g:['ثقافة مالية','الاستثمار والمخاطر'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: عربي']},
    {d:40, a:['إنجليزي','Unit 10 · Practice + review Units 6–10'], b:['تاريخ','و٦ · د٣+د٤ المنظمات الدولية ودور مصر في السلام + مراجعة'], g:['ثقافة مالية','التمويل الرقمي والمحافظ الإلكترونية'], n:['مراجعة','مراجعة سريعة: أهم نقاط اليوم اللي فات'], p:['مصطلحات','مصطلحات النهاردة: إنجليزي']},
  ];

  var SUBJECTS = {
    'عربي':                  {v:'--c-ar',    ic:'i-book'},
    'إنجليزي':               {v:'--c-eng',   ic:'i-globe'},
    'تاريخ':                 {v:'--c-hist',  ic:'i-column'},
    'برمجة':                 {v:'--c-prog',  ic:'i-code'},
    'كيمياء':                {v:'--c-ger',   ic:'i-calc'},
    'ثقافة مالية':           {v:'--c-ger',   ic:'i-calc'},
    'مراجعة':                {v:'--c-phil',  ic:'i-spark'},
    'مصطلحات':               {v:'--c-math',  ic:'i-book'}
  };
  var MAIN_SIDES = ['a', 'b'];
  var LIGHT_SIDES = ['g', 'n', 'p'];
  var LIGHT_FLAG = {g:'مش في المجموع', n:'مراجعة سريعة', p:'مصطلحات'};
  var ALL_SIDES = ['a', 'b', 'g', 'n', 'p'];
  var PART_LABEL = {s:'شرح', h:'حل'};
  var PART_SHORT = {s:'شرح', h:'حل'};
  var LENS = [15, 25, 45, 50, 60, 90];
  var DAY_TICKS = 10;
  var TOTAL_TICKS = 200;
  var DAY_NAMES = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var MONTH_NAMES = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

  var KEY = 'bac-plan.v1';
  var OLD_KEY = 'bac-plan.v0';

  /* ---------- إعدادات نسخة المتجر (سطر واحد لكل حاجة) ---------- */
  var CONFIG = {
    price: 200,                       /* ← السعر بالجنيه بعد العرض */
    currency: 'جنيه',
    trialMinutes: 2880,                /* التجربة يومين كاملين (48 ساعة) */
    storeUrl: null,                    /* null = زرار الشراء يفتح واتساب على طول */
    launch: {price: 80, endsAt: '2026-12-16T23:10:00+02:00'},   /* عرض الافتتاح: ساعتين يوم وبعدها يرجع 200 لوحده */
    whatsapp: '201276840850',          /* رقم معاذ على واتساب */
    unlockHash: 'a55cc18a7b95fe6937437f51af07c0c6a77a9076ef6a75aaacf3a88c30d78079'   /* SHA-256 لكود الفتح */
  };
  var TRIAL_KEY = 'bac-plan.trial';
  var UNLOCK_KEY = 'bac-plan.unlocked';

  /* ---------- 2. الحالة ---------- */
  function pad(n){ return String(n).padStart(2, '0'); }
  function isoOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayISO(){ return isoOf(new Date()); }
  function parseISO(s){
    var p = String(s || '').split('-').map(Number);
    if (p.length !== 3 || !p[0] || !p[1] || !p[2]) return new Date();
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function freshState(){
    return {
      start: todayISO(), startTime: '17:00', theme: 'dark', done: {}, len: 50,
      rollover: true, reminder: false, bellMode: 'page', lastBell: '', imported: false,
      trialStart: 0, unlocked: false,
      cycles: {date: todayISO(), n: 0, focus: 0, brk: 0}
    };
  }
  function mergeInto(st, o){
    if (!o || typeof o !== 'object') return;
    if (typeof o.start === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.start)) st.start = o.start;
    if (typeof o.startTime === 'string' && /^\d{1,2}:\d{2}$/.test(o.startTime)) st.startTime = o.startTime;
    if (o.theme === 'light' || o.theme === 'dark') st.theme = o.theme;
    if (typeof o.len === 'number' && o.len >= 5 && o.len <= 240) st.len = o.len;
    if (typeof o.rollover === 'boolean') st.rollover = o.rollover;
    if (o.bellMode === 'notify' || o.bellMode === 'page') st.bellMode = o.bellMode;
    if (typeof o.reminder === 'boolean') st.reminder = o.reminder;
    if (typeof o.lastBell === 'string') st.lastBell = o.lastBell;
    if (typeof o.trialStart === 'number' && o.trialStart > 0) st.trialStart = o.trialStart;
    if (o.unlocked === true) st.unlocked = true;
    if (o.done && typeof o.done === 'object') {
      Object.keys(o.done).forEach(function (k) { if (o.done[k]) st.done[k] = true; });
    }
    if (o.cycles && o.cycles.date === todayISO()) {
      st.cycles = {
        date: todayISO(),
        n: Number(o.cycles.n) || 0,
        focus: Number(o.cycles.focus) || 0,
        brk: Number(o.cycles.brk) || 0
      };
    }
  }
  function loadState(){
    var st = freshState(), raw = null, fromOld = false;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    if (!raw) {
      try { raw = localStorage.getItem(OLD_KEY); } catch (e) {}
      if (raw) fromOld = true;
    }
    if (raw) { try { mergeInto(st, JSON.parse(raw)); } catch (e) {} }
    if (fromOld) st.imported = true;
    /* العلامة القديمة الواحدة للألماني والبرمجة = شرح + حل */
    Object.keys(st.done).forEach(function (k) {
      var m = /^(\d{1,2})([gnp])$/.exec(k);
      if (m) { st.done[m[1] + m[2] + 's'] = true; st.done[m[1] + m[2] + 'h'] = true; delete st.done[k]; }
    });
    if (!st.cycles || st.cycles.date !== todayISO()) {
      st.cycles = {date: todayISO(), n: 0, focus: 0, brk: 0};
    }
    return st;
  }

  var S = loadState();

  /* --- إعدادات الخطة: قيم آمنة للمستخدمين القدامى --- */
  if (S.spec !== 'chem' && S.spec !== 'prog') S.spec = 'prog';
  if (!(typeof S.restDay === 'number' && S.restDay >= 0 && S.restDay <= 6)) S.restDay = null;
  if (!(typeof S.hoursPerSubject === 'number' && S.hoursPerSubject >= 1 && S.hoursPerSubject <= 6)) S.hoursPerSubject = 2.5;
  if (S.setupDone !== true) S.setupDone = false;
  if (!S.slotMap || typeof S.slotMap !== 'object') S.slotMap = {};


  /* ---------- 10.6 مادة كل شق في كل يوم ---------- */
  function trackSubjects(){
    return ['عربي', 'إنجليزي', 'تاريخ', SPEC_LIST[S.spec === 'chem' ? 'chem' : 'prog'].name];
  }
  function defaultSubject(side, day){ return day[side][0]; }
  function defaultTopic(side, day){ return day[side][1]; }
  function slotMapResolved(){
    var map = {}, allowed = trackSubjects();
    PLAN.forEach(function (day) {
      ['a', 'b'].forEach(function (side) {
        var k = day.d + side;
        var v = (S.slotMap && typeof S.slotMap[k] === 'string') ? S.slotMap[k] : defaultSubject(side, day);
        if (allowed.indexOf(v) < 0) v = defaultSubject(side, day);
        map[k] = v;
      });
    });
    return map;
  }
  function topicPools(){
    var pools = {};
    PLAN.forEach(function (day) {
      ['a', 'b'].forEach(function (side) {
        var sub = defaultSubject(side, day);
        if (!pools[sub]) pools[sub] = [];
        pools[sub].push(defaultTopic(side, day));
      });
    });
    return pools;
  }
  function slotSubject(side, day){
    if (side !== 'a' && side !== 'b') return defaultSubject(side, day);
    return slotMapResolved()[day.d + side];
  }
  function slotTopic(side, day){
    if (side !== 'a' && side !== 'b') return defaultTopic(side, day);
    var map = slotMapResolved(), sub = map[day.d + side];
    var pool = topicPools()[sub] || [];
    if (!pool.length) return defaultTopic(side, day);
    var count = 0, stop = false;
    PLAN.forEach(function (dd) {
      ['a', 'b'].forEach(function (sd) {
        if (stop) return;
        if (dd.d === day.d && sd === side) { stop = true; return; }
        if (map[dd.d + sd] === sub) count++;
      });
    });
    return pool[count % pool.length];
  }
  function subjectSelect(day, side, cur){
    var opts = trackSubjects().map(function (s) {
      return '<option value="' + s + '"' + (s === cur ? ' selected' : '') + '>' + s + '</option>';
    }).join('');
    return '<select class="subj-sel" data-day="' + day.d + '" data-side="' + side + '" ' +
      'aria-label="مادة الشق ' + (side === 'a' ? 'الأول' : 'التاني') + '">' + opts + '</select>';
  }
  function setSlotSubject(dayNum, side, sub){
    if (!S.slotMap || typeof S.slotMap !== 'object') S.slotMap = {};
    var day = PLAN[dayNum - 1];
    if (!day) return;
    if (sub === defaultSubject(side, day)) delete S.slotMap[dayNum + side];
    else S.slotMap[dayNum + side] = sub;
    save();
    renderPlan(); renderTimer(); bellState();
    toast('اتغيرت مادة اليوم ' + dayNum + ' — تقدّمك زي ما هو', 3500);
  }

  /* ---------- 10.5 إعداد الخطة (وقت البداية، يوم الراحة، التخصص، ساعات المادة) ---------- */
  var SPEC_LIST = {
    prog: {name:'برمجة', topics: [
    'الفصل 1: مقدمة في الذكاء الاصطناعي (الدرس 1–3)',
    'الفصل 1: تطبيقات الذكاء الاصطناعي وأخلاقياته (الدرس 4–5)',
    'الفصل 2: أساسيات البرمجة بلغة بايثون (الدرس 1–3)',
    'الفصل 2: المتغيرات والمدخلات والمخرجات (الدرس 4–6)',
    'الفصل 2: الشروط والتكرار (الدرس 7–9)',
    'الفصل 3: الدوال والمكتبات (الدرس 1–4)',
    'الفصل 4: هيكلة البيانات: القوائم والقواميس (الدرس 1–4)',
    'الفصل 5: تحليل البيانات بـ pandas (الدرس 1–4)',
    'الفصل 6: مقدمة تعلّم الآلة (الدرس 1–3)',
    'الفصل 7: مشروع تطبيقي + مراجعة الفصول 1–7',
    'ف٥ · ٥-١ طرق جمع البيانات',
    'ف٥ · ٥-٢ تنقية البيانات وتحويلها',
    'ف٥ · ٥-٣ البيانات المفتوحة وواجهات برمجة التطبيقات',
    'ف٦ · ٦-١ الاستدلال الإحصائي',
    'ف٦ · ٦-٢ تحليل الانحدار وتقييمه',
    'ف٦ · ٦-٣ تمثيل البيانات المرئي والتواصل',
    'ف٧ · ٧-١ أساسيات التعلم الآلي',
    'ف٧ · ٧-٢ الشبكات العصبية والتعلم العميق',
    'ف٧ · ٧-٣ نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي',
    'مشروع تطبيقي + مراجعة الفصول ٥–٧'
  ]},
    chem: {name:'كيمياء', topics: [
    'ف١ حالات المادة: تغيرات الحالة واتزان السائل والبخار',
    'ف١ مخطط الطور وقوانين الغازات',
    'ف١ معادلة الغاز المثالي والضغط الكلي والجزئي',
    'ف١ الغاز المثالي والحقيقي وخصائص المحاليل',
    'ف١ ارتفاع الغليان وانخفاض التجمد والضغط الأسموزي والغرويات',
    'ف١ بنية البلورات الفلزية والأيونية + مراجعة ف١',
    'ف٢ التغير والاتزان: التفاعلات وتغيرات الإنثالبي وقانون هس',
    'ف٢ الخلية الكهروكيميائية والتفاعلات عند الأقطاب والتحليل الكهربائي',
    'ف٢ سرعة التفاعل والعوامل المؤثرة والاتزان الكيميائي ومبدأ لوشاتيليه',
    'ف٢ الاتزان الأيوني والأملاح والمحاليل المائية وحاصل الإذابة + مراجعة ف٢',
    'ف٣ · ٣-١ الهيدروجين والغازات النبيلة + ٣-٢ الهالوجينات ومركباتها',
    'ف٣ · ٣-٣ الأكسجين والكبريت + ٣-٤ النيتروجين والفوسفور ومركباتهما',
    'ف٣ · ٣-٥ الكربون والسيليكون + ٣-٦ الفلزات القلوية ومركباتها',
    'ف٣ · ٣-٧ العناصر الأرضية القلوية + ٣-٨ الفلزات الممثلة',
    'ف٣ · ٣-٩ و٣-١٠ العناصر الانتقالية ومركباتها (١) و(٢)',
    'ف٣ · ٣-١١ تفاعلات الترسيب وفصل أيونات الفلزات + مراجعة ف٣',
    'ف٤ · ٤-١ الروابط التساهمية + ٤-٢ خصائص وتراكيب المركبات العضوية + ٤-٣ الصيغ البنائية',
    'ف٤ · ٤-٤ المشبعة + ٤-٥ الألكينات + ٤-٦ الألكاينات',
    'ف٤ · ٤-٧ الكحولات والإيثرات + ٤-٨ الألدهيدات والكيتونات + ٤-٩ الأحماض الكربوكسيلية + ٤-١٠ الإسترات',
    'ف٤ · ٤-١١ الدهون والزيوت والصابون + ٤-١٢ الهيدروكربونات الأروماتية + ٤-١٣ الفينولات + ٤-١٤ الأمينات + مراجعة ف٤'
  ]}
  };
  function specFor(dayNum){
    /* السيم بتاع اختيار المادة لكل يوم: لو اتقرر إن الطالب يختار مادة كل يوم،
       بيتحط هنا override لكل يوم (S.perDay[dayNum]) وبس. */
    return S.spec === 'chem' ? 'chem' : 'prog';
  }
  function applySpec(){
    PLAN.forEach(function (day) {
      if (day.d % 2 === 0) return;
      var key = specFor(day.d);
      var list = SPEC_LIST[key].topics;
      var idx = Math.floor(day.d / 2);
      if (list[idx]) day.b = [SPEC_LIST[key].name, list[idx]];
    });
  }
  function fmtMins(m){
    m = Math.round(m || 0);
    var h = Math.floor(m / 60), r = m % 60;
    var hs = h === 0 ? '' : (h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h + ' ساعات');
    var rs = r === 0 ? '' : (r === 1 ? 'دقيقة' : r === 2 ? 'دقيقتين' : r + ' دقيقة');
    if (hs && rs) return hs + ' و' + rs;
    return hs || rs;
  }
  function partMinutes(p){
    var m = Math.round((S.hoursPerSubject || 2.5) * 60);
    var s = Math.round(m * 0.6);
    return p === 's' ? s : (m - s);
  }
  function lensList(){
    var out = [partMinutes('s'), partMinutes('h')];
    [15, 25, 45, 50, 60, 90].forEach(function (n) { if (out.indexOf(n) < 0) out.push(n); });
    out.sort(function (a, b) { return a - b; });
    return out;
  }
  function refreshPartLabels(){
    PART_LABEL.s = 'شرح · ' + fmtMins(partMinutes('s'));
    PART_LABEL.h = 'حل · ' + fmtMins(partMinutes('h'));
  }
  function setupEl(){ return $('#setup'); }
  function curHours(){
    var b = $('#setup-hours .seg-btn.on');
    var v = b ? parseFloat(b.getAttribute('data-hours')) : (S.hoursPerSubject || 2.5);
    return isFinite(v) && v >= 1 && v <= 6 ? v : 2.5;
  }
  function setSetupSeg(sel, attr, val){
    $$(sel + ' .seg-btn').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute(attr) === String(val));
    });
  }
  function updateSetupHint(){
    var h = $('#setup-hint');
    if (!h) return;
    var m = Math.round(curHours() * 60), s = Math.round(m * 0.6);
    h.textContent = fmtMins(m) + ' للمادة = ' + fmtMins(s) + ' شرح + ' + fmtMins(m - s) + ' حل، وبتتكرر مع المادتين.';
  }
  function openSetup(){
    var el = setupEl();
    if (!el) return;
    el.hidden = false;
    document.body.classList.add('locked');
    try {
      wireSetup();
      var t = $('#setup-time'); if (t) t.value = S.startTime || '17:00';
      var sd = $('#setup-start'); if (sd) sd.value = S.start || '';
      var r = $('#setup-rest'); if (r) r.value = (typeof S.restDay === 'number') ? String(S.restDay) : '';
      setSetupSeg('#setup-spec', 'data-spec', S.spec === 'chem' ? 'chem' : 'prog');
      setSetupSeg('#setup-hours', 'data-hours', String(S.hoursPerSubject || 2.5));
      updateSetupHint();
    } catch (e) {}
  }
  function closeSetup(){
    var el = setupEl();
    if (el) el.hidden = true;
    if (canUse()) document.body.classList.remove('locked');
  }
  function saveSetup(){
    var t = $('#setup-time'), r = $('#setup-rest');
    if (t && t.value) S.startTime = t.value;
    var sd = $('#setup-start'); if (sd && sd.value) S.start = sd.value;
    if (r) S.restDay = r.value === '' ? null : parseInt(r.value, 10);
    S.hoursPerSubject = curHours();
    var sb = $('#setup-spec .seg-btn.on');
    var prevSpec = S.spec;
    S.spec = (sb && sb.getAttribute('data-spec') === 'chem') ? 'chem' : 'prog';
    S.setupDone = true;
    if (prevSpec !== S.spec && S.slotMap) {
      var oldName = SPEC_LIST[prevSpec === 'chem' ? 'chem' : 'prog'].name;
      var newName = SPEC_LIST[S.spec === 'chem' ? 'chem' : 'prog'].name;
      Object.keys(S.slotMap).forEach(function (k) { if (S.slotMap[k] === oldName) S.slotMap[k] = newName; });
    }
    S.len = partMinutes('s');
    applySpec(); refreshPartLabels();
    if (!T.running) setPhase('focus', S.len, false);
    save();
    closeSetup();
    refresh(); renderTimer(); bellState();
    if (typeof renderGate === 'function') renderGate();
    if (typeof renderTrial === 'function') renderTrial();
    toast('الخطة اتظبطت — بالتوفيق!', 4000);
  }
  function canUse(){
    try {
      if (typeof gateOpen === 'function' && !gateOpen()) return false;
      if (typeof isUnlocked === 'function' && isUnlocked()) return true;
      if (typeof trialLeft === 'function') return trialLeft() > 0;
    } catch (e) {}
    return true;
  }
  function maybeSetup(){
    var el = setupEl();
    if (!el || el.hidden === false) return;
    if (S.setupDone) return;
    if (!canUse()) return;
    openSetup();
  }
  function wireSlotSelect(){
    document.addEventListener('change', function (ev) {
      var sel = ev.target;
      if (!sel || !sel.classList || !sel.classList.contains('subj-sel')) return;
      setSlotSubject(parseInt(sel.getAttribute('data-day'), 10), sel.getAttribute('data-side'), sel.value);
    });
  }
  function wireSetup(){
    var el = setupEl();
    if (!el || el.getAttribute('data-wired')) return;
    el.setAttribute('data-wired', '1');
    var saveBtn = $('#setup-save');
    if (saveBtn) saveBtn.addEventListener('click', saveSetup);
    $$('#setup-spec .seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        setSetupSeg('#setup-spec', 'data-spec', b.getAttribute('data-spec'));
      });
    });
    $$('#setup-hours .seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        setSetupSeg('#setup-hours', 'data-hours', b.getAttribute('data-hours'));
        updateSetupHint();
      });
    });
    var btn = $('#btn-setup');
    if (btn) btn.addEventListener('click', openSetup);
  }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  save();

  /* ---------- 3. أدوات ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function clamp(v, a, b){ return Math.min(b, Math.max(a, v)); }
  function keyOf(d, side, part){ return d + side + part; }
  function subjectOf(side, day){ return slotSubject(side, day); }
  function topicOf(side, day){ return slotTopic(side, day); }
  function subjStyle(name){
    var m = SUBJECTS[name] || {v:'--c-ar', ic:'i-book'};
    return 'style="--c:var(' + m.v + ')"';
  }
  function subjIcon(name){
    var m = SUBJECTS[name] || {ic:'i-book'};
    return '<svg><use href="#' + m.ic + '"/></svg>';
  }
  function startDate(){ return parseISO(S.start); }
  function restDay(){ return (typeof S.restDay === 'number' && S.restDay >= 0 && S.restDay <= 6) ? S.restDay : null; }
  function studyDates(){
    var out = [], x = startDate(), r = restDay();
    while (out.length < PLAN.length) {
      if (r === null || x.getDay() !== r) out.push(new Date(x.getTime()));
      x.setDate(x.getDate() + 1);
    }
    return out;
  }
  function dateOfDay(d){ return studyDates()[Math.max(0, Math.min(PLAN.length, d) - 1)]; }
  function todayIndex(){
    var s = startDate(); s.setHours(0, 0, 0, 0);
    var n = new Date(); n.setHours(0, 0, 0, 0);
    var today = new Date(n.getTime()).getTime();
    var dates = studyDates(), idx = 0;
    for (var i = 0; i < dates.length; i++) {
      var dd = new Date(dates[i].getTime()); dd.setHours(0, 0, 0, 0);
      if (dd.getTime() <= today) idx = i + 1;
    }
    return Math.max(1, idx);
  }
  function currentDay(){ return clamp(todayIndex(), 1, 20); }
  function fmtDate(d){ return DAY_NAMES[d.getDay()] + ' ' + d.getDate() + ' ' + MONTH_NAMES[d.getMonth()]; }
  function fmtClock(d){ var h = d.getHours(), m = d.getMinutes(), ap = h < 12 ? 'ص' : 'م'; h = h % 12 || 12; return h + ':' + pad(m) + ' ' + ap; }
  function startClock(){
    var p = String(S.startTime).split(':').map(Number);
    var d = new Date(); d.setHours(p[0] || 0, p[1] || 0, 0, 0); return d;
  }
  function dayTicks(d){
    var n = 0;
    ALL_SIDES.forEach(function (side) {
      ['s', 'h'].forEach(function (p) { if (S.done[keyOf(d, side, p)]) n++; });
    });
    return n;
  }
  function allTicks(){
    var n = 0;
    PLAN.forEach(function (day) { n += dayTicks(day.d); });
    return n;
  }
  function dayDone(d){ return dayTicks(d) >= DAY_TICKS; }
  function doneDays(){ var n = 0; PLAN.forEach(function (x) { if (dayDone(x.d)) n++; }); return n; }
  function streak(){
    var i = currentDay(), n = 0;
    while (i >= 1 && dayDone(i)) { n++; i--; }
    return n;
  }
  function toast(msg, ms){
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.classList.remove('on'); }, ms || 2600);
  }
  function todayCycle(){
    if (!S.cycles || S.cycles.date !== todayISO()) S.cycles = {date: todayISO(), n: 0, focus: 0, brk: 0};
    return S.cycles;
  }

  /* ---------- 4. التنقل ---------- */
  var VIEWS = ['overview', 'plan', 'timer', 'progress'];
  function currentView(){
    var h = (location.hash || '').replace(/^#\/?/, '');
    return VIEWS.indexOf(h) >= 0 ? h : 'overview';
  }
  function switchView(v, silent){
    if (VIEWS.indexOf(v) < 0) v = 'overview';
    VIEWS.forEach(function (name) {
      var sec = document.getElementById('view-' + name);
      if (sec) sec.classList.toggle('on', name === v);
    });
    $$('.tab').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-view') === v); });
    if (!silent && ('#/' + v) !== location.hash) {
      try { history.replaceState(null, '', '#/' + v); } catch (e) { location.hash = '#/' + v; }
    }
    if (v === 'timer') renderTimer();
    if (v === 'progress') renderProgress();
    window.scrollTo({top:0, behavior:'instant' in document.documentElement.style ? 'instant' : 'auto'});
  }

  /* ---------- 5. نظرة عامة ---------- */
  function tickButton(day, side, part, small){
    var k = keyOf(day.d, side, part);
    var on = !!S.done[k];
    return '<button type="button" class="tick' + (small ? ' small' : '') + '" data-tick="' + k + '" aria-pressed="' + on + '">' +
      '<span class="tick-dot"><svg><use href="#i-check"/></svg></span>' +
      '<span class="tick-label">' + (small ? PART_SHORT[part] : PART_LABEL[part]) + '</span>' +
      '</button>';
  }
  function subjectCard(day, side){
    var name = subjectOf(side, day), topic = topicOf(side, day);
    var n = 0;
    ['s', 'h'].forEach(function (p) { if (S.done[keyOf(day.d, side, p)]) n++; });
    return '<article class="subj-card" ' + subjStyle(name) + '>' +
      '<div class="subj-head">' +
        '<div>' + subjectSelect(day, side, name) + '<p class="subj-day">اليوم ' + day.d + ' · ' + n + '/2</p></div>' +
        '<span class="subj-ic">' + subjIcon(name) + '</span>' +
      '</div>' +
      '<p class="subj-topic">' + topic + '</p>' +
      '<div class="ticks">' + tickButton(day, side, 's') + tickButton(day, side, 'h') + '</div>' +
      '</article>';
  }
  function lightCard(day, side){
    var name = subjectOf(side, day), topic = topicOf(side, day);
    return '<article class="subj-card light-card" ' + subjStyle(name) + '>' +
      '<div class="lc-top">' +
        '<span class="subj-ic">' + subjIcon(name) + '</span>' +
        '<div style="min-width:0">' +
          '<h4 class="subj-name">' + name + '</h4>' +
          '<span class="lc-flag">' + (LIGHT_FLAG[side] || '١٥ دقيقة') + '</span>' +
        '</div>' +
        '<div class="lc-ticks">' + tickButton(day, side, 's', true) + tickButton(day, side, 'h', true) + '</div>' +
      '</div>' +
      '<p class="subj-topic">' + topic + '</p>' +
      '</article>';
  }

  function renderOverview(){
    var d = currentDay(), day = PLAN[d - 1];
    var ticks = allTicks();
    var pct = Math.round(ticks / TOTAL_TICKS * 100);
    $('#hero-day').textContent = 'اليوم ' + d + ' من ' + PLAN.length;
    $('#hero-date').textContent = fmtDate(dateOfDay(d));
    $('#hero-pct').textContent = pct + '%';
    var C = 2 * Math.PI * 52;
    var fill = $('#hero-ring-fill');
    fill.style.strokeDasharray = C.toFixed(1);
    fill.style.strokeDashoffset = (C * (1 - ticks / TOTAL_TICKS)).toFixed(1);

    $('#chip-left').textContent = 'فاضل ' + (PLAN.length + 1 - d) + ' يوم';
    var st = streak();
    $('#chip-streak').textContent = st + (st === 1 ? ' يوم' : ' يوم') + ' ورا بعض';

    var dots = '';
    for (var i = 1; i <= 20; i++) {
      var t = dayTicks(i);
      dots += '<i class="' + (t >= DAY_TICKS ? 'full' : t > 0 ? 'part' : '') + (i === d ? ' now' : '') + '"></i>';
    }
    $('#hero-dots').innerHTML = dots;

    var todayTicks = dayTicks(d);
    var pill = $('#today-status');
    pill.textContent = todayTicks === 0 ? 'لسه ما بدأتش' : todayTicks >= DAY_TICKS ? 'خلصت النهاردة' : todayTicks + ' من 10';
    pill.classList.toggle('ok', todayTicks >= DAY_TICKS);

    var html = '';
    MAIN_SIDES.forEach(function (s) { html += subjectCard(day, s); });
    LIGHT_SIDES.forEach(function (s) { html += lightCard(day, s); });
    $('#today-grid').innerHTML = html;

    renderRollover();
    $('#today-stats').innerHTML = statsHtml();
  }

  function statsHtml(){
    var c = todayCycle();
    return '' +
      '<div class="stat"><b>' + c.n + '</b><span>دورات النهاردة</span></div>' +
      '<div class="stat"><b>' + c.focus + '</b><span>دقيقة تركيز</span></div>' +
      '<div class="stat"><b>' + c.brk + '</b><span>دقيقة بريك</span></div>';
  }

  function renderRollover(){
    var card = $('#rollover-card'), list = $('#rollover-list');
    if (!card) return;
    if (!S.rollover) { card.classList.add('hidden'); return; }
    var now = currentDay(), items = [];
    for (var d = 1; d < now && d <= 20; d++) {
      var day = PLAN[d - 1];
      ALL_SIDES.forEach(function (side) {
        ['s', 'h'].forEach(function (p) {
          if (!S.done[keyOf(d, side, p)]) items.push({d:d, side:side, part:p, name:subjectOf(side, day)});
        });
      });
    }
    if (!items.length) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    var shown = items.slice(0, 10).map(function (it) {
      return '<div class="ro-item">' +
        '<span class="ro-day">يوم ' + it.d + '</span>' +
        '<span>' + it.name + ' · ' + PART_SHORT[it.part] + '</span>' +
        tickButton({d:it.d}, it.side, it.part, true) +
        '</div>';
    }).join('');
    if (items.length > 10) shown += '<p class="fineprint">و' + (items.length - 10) + ' جزء كمان في الخطة.</p>';
    list.innerHTML = shown;
  }

  /* ---------- 6. الخطة ---------- */
  var planFilter = 'all';
  var openDays = {};

  function dayMatches(d){
    var t = dayTicks(d);
    if (planFilter === 'left') return t < DAY_TICKS;
    if (planFilter === 'done') return t >= DAY_TICKS;
    if (planFilter === 'today') return d === currentDay();
    return true;
  }
  function renderPlan(){
    var now = currentDay(), done = doneDays();
    $('#plan-count').textContent = done + ' / ' + PLAN.length + ' يوم';
    var html = '<div class="block-head">البلوك الأول · 20 يوم</div>';
    PLAN.forEach(function (day) {
      if (!dayMatches(day.d)) return;
      var t = dayTicks(day.d), isOpen = !!openDays[day.d];
      var title = subjectOf('a', day) + ' + ' + subjectOf('b', day);
      var sub = topicOf('a', day) + ' · ' + topicOf('b', day);
      var body = '';
      MAIN_SIDES.forEach(function (s) { body += subjectCard(day, s); });
      LIGHT_SIDES.forEach(function (s) { body += lightCard(day, s); });
      if (day.d === 21) html += '<div class="block-head">البلوك التاني · 20 يوم</div>';
      html += '<article class="day' + (isOpen ? ' open' : '') + (day.d === now ? ' now' : '') + '" data-day="' + day.d + '">' +
        '<button class="day-head" type="button" data-day-toggle="' + day.d + '" aria-expanded="' + isOpen + '">' +
          '<span class="day-num' + (t >= DAY_TICKS ? ' done' : '') + '">' + (t >= DAY_TICKS ? '✓' : day.d) + '</span>' +
          '<span class="day-txt"><strong>' + title + '</strong><span>' + sub + '</span></span>' +
          '<span class="day-meta">' + (day.d === now ? '<span class="day-flag">النهاردة</span>' : '') + '<span class="day-count">' + t + '/10</span>' +
          '<svg class="chev"><use href="#i-chevron"/></svg></span>' +
        '</button>' +
        '<div class="day-body">' + body + '</div>' +
        '</article>';
    });
    $('#plan-list').innerHTML = html;
    $('#plan-empty').classList.toggle('hidden', html !== '');
    $$('#plan-filters .fchip').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-filter') === planFilter);
    });
  }

  /* ---------- 7. التايمر ---------- */
  var T = {phase:'focus', running:false, left:0, total:0, endAt:0, timer:null, subj:'a', part:'s', breakMin:10};

  function breakLen(len, cycleNo){
    var base = clamp(Math.round(len * 0.2), 3, 20);
    if (cycleNo > 0 && cycleNo % 4 === 0) return Math.min(20, base * 2);
    return base;
  }
  function mmss(ms){
    var t = Math.max(0, Math.round(ms / 1000));
    return pad(Math.floor(t / 60)) + ':' + pad(t % 60);
  }
  function renderTimerControls(){
    var segS = $('#seg-subject');
    var day = PLAN[currentDay() - 1];
    if (true) {
      segS.innerHTML = MAIN_SIDES.map(function (s) {
        return '<button class="seg-btn' + (s === T.subj ? ' on' : '') + '" type="button" data-subj="' + s + '">' + subjectOf(s, day) + '</button>';
      }).join('');
      segS.setAttribute('data-built', '1');
    }
    $$('#seg-subject .seg-btn').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-subj') === T.subj); });
    $$('#seg-part .seg-btn').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-part') === T.part); });
    var lenHtml = lensList().map(function (n) {
      return '<button class="chip' + (n === S.len ? ' on' : '') + '" type="button" data-len="' + n + '">' + n + 'د</button>';
    }).join('');
    $('#seg-len').innerHTML = lenHtml;
    var b = breakLen(S.len, 0), longB = Math.min(20, b * 2);
    $('#break-note').innerHTML =
      'البريك = <b>20%</b> من وقت المذاكرة (من 3 لـ 20 دقيقة).<br>' +
      S.len + ' دقيقة مذاكرة ← <b>' + b + '</b> دقايق بريك، وكل 4 دورات بريك طويل <b>' + longB + '</b> دقايق.';
    $('#timer-stats').innerHTML = statsHtml();
  }
  function renderTimerFace(){
    var C = 2 * Math.PI * 96;
    var fillEl = $('#timer-ring-fill');
    fillEl.style.strokeDasharray = C.toFixed(1);
    var done = T.total > 0 ? (1 - T.left / T.total) : 0;
    fillEl.style.strokeDashoffset = (C * (1 - clamp(done, 0, 1))).toFixed(1);
    $('#timer-time').textContent = mmss(T.left);
    $('#timer-phase').textContent = T.phase === 'focus' ? 'وقت المذاكرة' : 'وقت البريك';
    $('#timer-state').textContent = T.running ? (T.phase === 'focus' ? 'شغال…' : 'ارتاحي شوية') : (T.left < T.total ? 'واقف' : 'جاهز');
    $('#timer-ring').classList.toggle('brk', T.phase === 'break');
    $('#btn-start').querySelector('span').textContent =
      T.running ? 'وقّف مؤقتًا' : (T.left > 0 && T.left < T.total ? 'كمّلي' : 'ابدأ المذاكرة');
  }
  function renderTimer(){ renderTimerControls(); renderTimerFace(); renderSchedule(); }
  function setPhase(phase, minutes, running){
    T.phase = phase;
    T.total = minutes * 60000;
    T.left = T.total;
    T.endAt = running ? Date.now() + T.left : 0;
    T.running = !!running;
  }
  function stopClock(){ if (T.timer) { clearInterval(T.timer); T.timer = null; } }
  function tickClock(){
    T.left = T.endAt - Date.now();
    if (T.left <= 0) { T.left = 0; stopClock(); T.running = false; finishPhase(); return; }
    renderTimerFace();
  }
  function finishPhase(){
    var c = todayCycle();
    if (T.phase === 'focus') {
      var mins = Math.round(T.total / 60000) || S.len;
      c.n += 1; c.focus += mins;
      var bl = breakLen(mins, c.n);
      T.breakMin = bl;
      setPhase('break', bl, false);
      notify('خلصت ' + mins + ' دقيقة مذاكرة', 'خدي بريك ' + bl + ' دقيقة.');
      toast('خلصت جلسة! بريك ' + bl + ' دقيقة');
    } else {
      c.brk += (T.total / 60000) || 0;
      setPhase('focus', S.len, false);
      notify('خلص البريك', 'يلا نرجع نذاكر ' + S.len + ' دقيقة.');
      toast('خلص البريك — يلا نرجع');
    }
    save();
    renderTimer(); renderOverview();
  }
  function notify(title, body){
    try {
      if (S.reminder && 'Notification' in window && Notification.permission === 'granted' && document.hidden) {
        new Notification(title, {body: body, icon: 'icon-192.png', tag: 'moza-plan'});
      }
    } catch (e) {}
  }
  function renderSchedule(){
    var day = PLAN[currentDay() - 1];
    var t = startClock();
    var rows = [], partIndex = 0;
    ['a', 'b'].forEach(function (side) {
      ['s', 'h'].forEach(function (p) {
        var mins = partMinutes(p);
        rows.push({cls:'', name:PART_SHORT[p] + ' ' + subjectOf(side, day), at:new Date(t.getTime()), mins:mins});
        t = new Date(t.getTime() + mins * 60000);
        partIndex++;
        var last = (side === 'b' && p === 'h');
        if (last) return;
        var bl = breakLen(mins, partIndex);
        var long = partIndex % 2 === 0;
        if (long) bl = Math.min(20, bl * 2);
        rows.push({cls:'brk', name:long ? 'بريك طويل' : 'بريك', at:new Date(t.getTime()), mins:bl});
        t = new Date(t.getTime() + bl * 60000);
      });
    });
    $('#schedule-sub').textContent = 'لو بدأت الساعة ' + fmtClock(startClock()) + '، اليوم بيتقسم كده (شرح، بريك، حل):';
    $('#schedule-list').innerHTML = rows.map(function (r) {
      return '<li class="' + r.cls + '"><span class="tl-dot"></span>' +
        '<span class="tl-name">' + r.name + '</span>' +
        '<span class="tl-time">' + fmtClock(r.at) + ' · ' + r.mins + 'د</span></li>';
    }).join('');
  }

  /* ---------- 8. التقدم ---------- */
  function renderProgress(){
    var now = currentDay();
    var heat = '';
    PLAN.forEach(function (day) {
      var t = dayTicks(day.d), lvl = t >= DAY_TICKS ? 'l4' : t >= 7 ? 'l3' : t >= 4 ? 'l2' : t >= 1 ? 'l1' : '';
      heat += '<i class="' + lvl + (day.d === now ? ' now' : '') + '" title="يوم ' + day.d + ' · ' + t + '/10">' + day.d + '</i>';
    });
    $('#heat-grid').innerHTML = heat;

    var totals = {}, dones = {};
    PLAN.forEach(function (day) {
      ALL_SIDES.forEach(function (side) {
        var name = subjectOf(side, day);
        totals[name] = (totals[name] || 0) + 2;
        ['s', 'h'].forEach(function (p) { if (S.done[keyOf(day.d, side, p)]) dones[name] = (dones[name] || 0) + 1; });
      });
    });
    var allDone = allTicks();
    $('#subject-note').textContent = allDone === 0
      ? 'لسه ما بدأتش. أول ما تعلّم على أول جزء، الأرقام هنا هتتحرك.'
      : 'خلصت ' + allDone + ' من ' + TOTAL_TICKS + ' جزء في الخطة.';
    $('#subject-bars').innerHTML = Object.keys(totals).map(function (name) {
      var tot = totals[name], dn = dones[name] || 0, pc = tot ? Math.round(dn / tot * 100) : 0;
      return '<div class="bar-row" ' + subjStyle(name) + '>' +
        '<span class="bn">' + name + '</span>' +
        '<span class="bv">' + dn + '/' + tot + ' · ' + pc + '%</span>' +
        '<span class="bar"><i style="width:' + pc + '%"></i></span>' +
        '</div>';
    }).join('');

    var review = {}, topics = {};
    PLAN.forEach(function (day) {
      ALL_SIDES.forEach(function (side) {
        var name = subjectOf(side, day);
        review[name] = (review[name] || 0) + 2;
        topics[name] = (topics[name] || 0) + 1;
      });
    });
    $('#review-grid').innerHTML = Object.keys(topics).map(function (name) {
      return '<div><b>' + topics[name] + '</b><span>' + name + '</span></div>';
    }).join('');

    $('#set-start').value = S.start;
    $('#set-time').value = S.startTime;
    $('#set-rollover').checked = !!S.rollover;
  }

  /* ---------- 9. جرس التنبيه ---------- */
  function bellApi(){
    try {
      if (typeof window.Notification === 'undefined') return 'none';
      if (typeof Notification.requestPermission !== 'function') return 'none';
      return Notification.permission || 'default';
    } catch (e) { return 'none'; }
  }
  function bellMode(){ return S.bellMode === 'notify' ? 'notify' : 'page'; }
  function bellNote(){
    var el = $('#bell-note'); if (!el) return;
    var api = bellApi();
    if (!S.reminder) {
      el.textContent = 'جرس التنبيه فوق بيوصلك 30 دقيقة قبل ميعاد المذاكرة. دوسي عليه عشان تشغليه، وهقولك على طول إذا كان المتصفح سامح بالإشعارات ولا لأ.';
    } else if (api === 'granted' && bellMode() === 'notify') {
      el.textContent = 'التنبيه شغال: بيوصلك إشعار 30 دقيقة قبل المذاكرة، والصفحة مفتوحة أو التطبيق في الخلفية. لو قفلتي التطبيق خالص مش هيوصلك.';
    } else {
      el.textContent = 'التنبيه شغال بس جوه الصفحة: هتشوفي تنبيه 30 دقيقة قبل المذاكرة وانت فاتحة الصفحة. عشان يوصلك والتطبيق مقفول، افتحي اللينك في سفاري أو كروم واسمحي بالإشعارات، ولو على الآيفون ضيفي الصفحة على الشاشة الرئيسية.';
    }
  }
  function bellState(){
    var b = $('#btn-bell');
    b.setAttribute('aria-pressed', S.reminder ? 'true' : 'false');
    b.title = S.reminder ? 'التنبيه شغال — 30 دقيقة قبل المذاكرة' : 'تنبيه قبل المذاكرة — دوسي عشان تشغليه';
    bellNote();
  }
  function legacyNotify(title, body){
    try {
      new Notification(title, {body: body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'moza-plan-bell'});
      return true;
    } catch (e) { return false; }
  }
  function showNotification(title, body){
    var opts = {body: body, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'moza-plan-bell', renotify: true, dir: 'rtl', lang: 'ar'};
    var viaSw = null;
    if ('serviceWorker' in navigator && navigator.serviceWorker.ready) {
      viaSw = Promise.race([
        navigator.serviceWorker.ready.then(function (reg) {
          if (!reg || typeof reg.showNotification !== 'function') throw new Error('no showNotification');
          return reg.showNotification(title, opts).then(function () { return true; });
        }),
        new Promise(function (_, reject) { setTimeout(function () { reject(new Error('sw timeout')); }, 4000); })
      ]);
    }
    if (!viaSw) return Promise.resolve(legacyNotify(title, body));
    return viaSw.catch(function () { return legacyNotify(title, body); });
  }
  function askPermission(){
    return new Promise(function (resolve) {
      var settled = false;
      function done(v){ if (!settled) { settled = true; resolve(v); } }
      try {
        var r = Notification.requestPermission(done);
        if (r && typeof r.then === 'function') {
          r.then(done).catch(function () { done('denied'); });
        }
      } catch (e) { done('error'); }
    });
  }
  function bellOn(mode, msg){
    S.reminder = true; S.bellMode = mode; save(); bellState();
    toast(msg, 7000);
    if (mode === 'notify') showNotification('التنبيه شغال', 'هوصلك إشعار 30 دقيقة قبل ميعاد المذاكرة.');
  }
  function toggleBell(){
    if (S.reminder) {
      S.reminder = false; save(); bellState();
      toast('التنبيه اتقفل');
      return;
    }
    var api = bellApi();
    if (api === 'granted') { bellOn('notify', 'التنبيه شغال — هيوصلك إشعار 30 دقيقة قبل المذاكرة'); return; }
    if (api === 'none') {
      bellOn('page', 'الإشعارات مش متاحة في المتصفح ده، فهفكرك وانت فاتحة الصفحة. عشان يوصلك والتطبيق مقفول: افتحي اللينك في سفاري أو كروم، ولو على الآيفون ضيفي الصفحة على الشاشة الرئيسية الأول.');
      return;
    }
    if (api === 'denied') {
      bellOn('page', 'المتصفح رافض إشعارات الموقع، فهفكرك وانت فاتحة الصفحة. عشان ترجعي تشغليها: في كروم دوسي على ⋮ ← إعدادات المواقع ← الإشعارات، ولو الصفحة متثبتة على الشاشة الرئيسية شوفي إعدادات التطبيق.');
      return;
    }
    toast('بنسأل المتصفح يسمح بالإشعارات… اختاري «السماح»', 5000);
    askPermission().then(function (p) {
      if (p === 'granted') bellOn('notify', 'التنبيه شغال — هيوصلك إشعار 30 دقيقة قبل المذاكرة');
      else if (p === 'denied') bellOn('page', 'الإشعارات مرفوضة، فهفكرك وانت فاتحة الصفحة. لو عايزة إشعار والتطبيق مقفول، اسمحي بيها من إعدادات الموقع.');
      else if (p === 'default') toast('لسه مستنية موافقتك على الإشعارات. بعد ما تسمحي، دوسي على الجرس تاني.', 7000);
      else bellOn('page', 'مش قادر أشغّل الإشعارات في المتصفح ده، فهفكرك وانت فاتحة الصفحة.');
    });
  }
  function checkBell(){
    if (!S.reminder) return;
    var s = startClock(), now = Date.now(), diff = s.getTime() - now;
    if (!(diff > 0 && diff <= 30 * 60000)) return;
    if (S.lastBell === todayISO()) return;
    S.lastBell = todayISO(); save();
    var title = 'المذاكرة بعد نص ساعة';
    var body = 'ميعاد المذاكرة الساعة ' + fmtClock(s) + '. جاهزة؟';
    var notify = bellApi() === 'granted' && bellMode() === 'notify';
    if (notify) showNotification(title, body);
    toast('⏰ ' + title + ' — ' + body, 12000);
    document.title = '⏰ المذاكرة بعد نص ساعة · خطة البكالوريا';
  }

  /* ---------- 9ب. التجربة المجانية والقفل ---------- */
  function readNum(k){ try { return Number(localStorage.getItem(k)) || 0; } catch (e) { return 0; } }
  function trialStart(){
    var a = readNum(TRIAL_KEY), b = Number(S.trialStart) || 0;
    var start = (a && b) ? Math.min(a, b) : (a || b);
    if (!start) start = Date.now();
    try { localStorage.setItem(TRIAL_KEY, String(start)); } catch (e) {}
    if (S.trialStart !== start) { S.trialStart = start; save(); }
    return start;
  }
  function isUnlocked(){
    try { if (localStorage.getItem(UNLOCK_KEY) === '1') return true; } catch (e) {}
    return S.unlocked === true;
  }
  function setUnlocked(){
    S.unlocked = true; save();
    try { localStorage.setItem(UNLOCK_KEY, '1'); } catch (e) {}
  }
  function trialLeft(){ return CONFIG.trialMinutes * 60000 - (Date.now() - trialStart()); }
  function fmtLeft(ms){
    var m = Math.max(0, Math.ceil(ms / 60000));
    if (m <= 0) return 'أقل من دقيقة';
    var d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), r = m % 60;
    var out = [];
    if (d > 0) out.push(d === 1 ? 'يوم' : d === 2 ? 'يومين' : (d <= 10 ? d + ' أيام' : d + ' يوم'));
    if (h > 0) out.push(h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : (h <= 10 ? h + ' ساعات' : h + ' ساعة'));
    if (r > 0 && d === 0) out.push(r === 1 ? 'دقيقة' : r === 2 ? 'دقيقتين' : (r <= 10 ? r + ' دقايق' : r + ' دقيقة'));
    return out.join(' و');
  }
  function renderTrial(){
    var bar = $('#trial-bar'), lock = $('#lock');
    if (!bar || !lock) return;
    if (isUnlocked()) {
      bar.hidden = true; lock.hidden = true;
      document.body.classList.remove('trial-on', 'locked');
      return;
    }
    var left = trialLeft();
    if (left > 0) {
      bar.hidden = false;
      var b = bar.querySelector('b');
      if (b) b.textContent = fmtLeft(left);
      document.body.classList.add('trial-on');
      document.body.classList.remove('locked');
      lock.hidden = true;
    } else {
      bar.hidden = true;
      document.body.classList.remove('trial-on');
      document.body.classList.add('locked');
      lock.hidden = false;
    }
    maybeSetup();
  }
  function normCode(v){ return String(v || '').replace(/\s+/g, '').toUpperCase(); }
  function sha256Hex(text){
    if (!(window.crypto && window.crypto.subtle && window.TextEncoder)) return Promise.resolve('');
    var data = new TextEncoder().encode(text);
    return window.crypto.subtle.digest('SHA-256', data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (x) {
        return ('0' + x.toString(16)).slice(-2);
      }).join('');
    });
  }
  function tryUnlock(){
    var input = $('#lock-input'), msg = $('#lock-msg');
    if (!input || !msg) return;
    var code = normCode(input.value);
    if (!code) { msg.textContent = 'اكتبي الكود الأول.'; msg.className = 'lock-msg bad'; return; }
    msg.textContent = 'بنتأكد من الكود…'; msg.className = 'lock-msg';
    sha256Hex(code).then(function (h) {
      if (!h) { msg.textContent = 'مش قادر أتحقق من الكود في المتصفح ده. جرّبي من كروم.'; msg.className = 'lock-msg bad'; return; }
      if (h === CONFIG.unlockHash) {
        setUnlocked();
        input.value = '';
        msg.textContent = ''; msg.className = 'lock-msg';
        renderTrial();
        toast('اتفتحت — يلا نذاكر!', 4000);
      } else {
        msg.textContent = 'الكود مش صح. راجعي الكود اللي وصلك بعد الدفع وجرّبي تاني.';
        msg.className = 'lock-msg bad';
      }
    }).catch(function () {
      msg.textContent = 'حصلت مشكلة في التحقق. جرّبي تاني.';
      msg.className = 'lock-msg bad';
    });
  }

  /* ---------- سعر الإطلاق: 100 جنيه لحد وقت محدد وبعدها بيرجع لوحده ---------- */
  function promoEnds(){
    var l = CONFIG.launch;
    var t = l && l.endsAt ? Date.parse(l.endsAt) : NaN;
    return isFinite(t) ? t : 0;
  }
  function promoOn(){ return promoEnds() && Date.now() < promoEnds(); }
  function priceNow(){ return promoOn() ? CONFIG.launch.price : CONFIG.price; }
  function promoLabel(){
    var d = new Date(promoEnds());
    var h = d.getHours(), m = d.getMinutes();
    var ap = h < 12 ? 'ص' : 'م';
    var h12 = h % 12; if (!h12) h12 = 12;
    return d.getDate() + ' ' + MONTH_NAMES[d.getMonth()] + ' ' + h12 + ':' + pad(m) + ' ' + ap;
  }
  function promoLeftText(){
    var ms = promoEnds() - Date.now();
    if (ms <= 0) return '';
    var mins = Math.floor(ms / 60000), days = Math.floor(mins / 1440), hours = Math.floor((mins % 1440) / 60), mm = mins % 60;
    if (days > 0) return days === 1 ? 'يوم و' + hours + ' ساعة' : days + ' يوم و' + hours + ' ساعة';
    if (hours > 0) return hours === 1 ? 'ساعة و' + mm + ' دقيقة' : hours + ' ساعة و' + mm + ' دقيقة';
    return mm <= 1 ? 'دقيقة' : mm + ' دقيقة';
  }
  function renderPrice(){
    var priceEl = $('#lock-price'), note = $('#lock-note'), on = promoOn();
    var pv = priceNow(), hasPrice = (pv != null);
    if (priceEl) {
      priceEl.innerHTML = hasPrice
        ? (on ? '<s class="price-was">' + CONFIG.price + '</s> ' + pv + ' <small>' + CONFIG.currency + '</small>'
              : pv + ' <small>' + CONFIG.currency + '</small>')
        : '';
    }
    var line = $('#lock-price-line'), none = $('#lock-free-line');
    if (line) line.hidden = !hasPrice;
    if (none) none.hidden = hasPrice;
    if (note) {
      note.hidden = !on;
      if (on) note.innerHTML = 'عرض الافتتاح — فاضل <b>' + promoLeftText() + '</b> وبعدها يرجع ' + CONFIG.price + ' ' + CONFIG.currency + '.';
    }
    document.body.classList.toggle('promo-on', !!on);
  }
  function wireLock(){
    var buy = $('#lock-buy');
    if (buy) {
      if (CONFIG.storeUrl) {
        buy.setAttribute('href', CONFIG.storeUrl);
        buy.setAttribute('target', '_blank');
        buy.setAttribute('rel', 'noopener');
        buy.textContent = 'اشتري الخطة';
      } else {
        buy.setAttribute('href', 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('عايزة أشتري خطة البكالوريا'));
        buy.setAttribute('target', '_blank');
        buy.setAttribute('rel', 'noopener');
        buy.textContent = 'اطلبيها على واتساب';
      }
    }
    renderPrice();
  }

  /* ---------- 10. الأحداث ---------- */
  function applyTheme(){
    document.documentElement.setAttribute('data-theme', S.theme);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', S.theme === 'light' ? '#eef7f1' : '#050a08');
  }
  function refresh(){ renderOverview(); renderPlan(); renderTimerControls(); renderProgress(); bellState(); }

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    var el;

    el = t.closest('[data-go]');
    if (el) { switchView(el.getAttribute('data-go')); return; }

    el = t.closest('.tab');
    if (el) { switchView(el.getAttribute('data-view')); return; }

    el = t.closest('[data-tick]');
    if (el) {
      var k = el.getAttribute('data-tick');
      if (S.done[k]) delete S.done[k]; else S.done[k] = true;
      save();
      var wasOverview = currentView() === 'overview';
      renderOverview();
      if (currentView() === 'plan') renderPlan();
      if (currentView() === 'progress') renderProgress();
      var dayNum = parseInt(k, 10);
      if (S.done[k] && dayDone(dayNum)) toast('خلصت يوم ' + dayNum + ' كامل!');
      return;
    }

    el = t.closest('[data-day-toggle]');
    if (el) {
      var dnum = el.getAttribute('data-day-toggle');
      openDays[dnum] = !openDays[dnum];
      renderPlan();
      return;
    }

    el = t.closest('.fchip');
    if (el) { planFilter = el.getAttribute('data-filter'); renderPlan(); return; }

    el = t.closest('[data-len]');
    if (el) {
      S.len = parseInt(el.getAttribute('data-len'), 10) || 50;
      if (!T.running) setPhase('focus', S.len, false);
      save(); renderTimer(); return;
    }

    el = t.closest('[data-subj]');
    if (el) { T.subj = el.getAttribute('data-subj'); renderTimerControls(); return; }

    el = t.closest('[data-part]');
    if (el) { T.part = el.getAttribute('data-part'); renderTimerControls(); return; }

    switch (t.closest('button') && t.closest('button').id) {
      case 'btn-theme':
        S.theme = S.theme === 'dark' ? 'light' : 'dark';
        save(); applyTheme(); return;
      case 'btn-bell':
        toggleBell(); return;
      case 'btn-start':
        if (T.running) {
          T.running = false; T.left = Math.max(0, T.endAt - Date.now()); stopClock(); renderTimerFace();
        } else {
          if (!T.total) setPhase(T.phase, T.phase === 'focus' ? S.len : T.breakMin, false);
          if (T.left <= 0) T.left = T.total;
          T.endAt = Date.now() + T.left; T.running = true;
          stopClock(); T.timer = setInterval(tickClock, 250);
          renderTimerFace();
        }
        return;
      case 'btn-skip':
        stopClock(); T.running = false;
        if (T.phase === 'focus') {
          setPhase('break', breakLen(S.len, todayCycle().n + 1), false);
          renderTimer(); toast('اتخطّت — بريك ' + T.breakMin + ' دقيقة');
        } else {
          setPhase('focus', S.len, false); renderTimer();
        }
        return;
      case 'btn-reset':
        stopClock(); T.running = false; setPhase('focus', S.len, false); renderTimer(); toast('التايمر اتصفّر');
        return;
      case 'btn-full':
        if (document.fullscreenElement) {
          document.exitFullscreen().then(function () { $('#btn-full-label').textContent = 'شاشة كبيرة'; }).catch(function () {});
        } else if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().then(function () { $('#btn-full-label').textContent = 'خروج'; }).catch(function () {});
        } else { toast('المتصفح ده مش بيدعم الشاشة الكبيرة'); }
        return;
      case 'btn-reset-progress':
        if (window.confirm('هتمسح كل علامات التقدم في الخطة. متأكدة؟')) {
          S.done = {}; S.cycles = {date: todayISO(), n: 0, focus: 0, brk: 0};
          save(); refresh(); toast('التقدم اتمسح');
        }
        return;
    }
  });

  document.addEventListener('change', function (ev) {
    var id = ev.target.id;
    if (id === 'set-start') {
      var v = ev.target.value;
      if (/^\d{4}-\d{2}-\d{2}$/.test(v)) { S.start = v; save(); refresh(); toast('تاريخ البداية اتظبط'); }
    } else if (id === 'set-time') {
      if (/^\d{1,2}:\d{2}$/.test(ev.target.value)) {
        S.startTime = ev.target.value; S.lastBell = ''; save(); renderSchedule(); toast('وقت البداية اتظبط');
      }
    } else if (id === 'set-rollover') {
      S.rollover = ev.target.checked; save(); renderOverview(); toast(S.rollover ? 'الترحيل شغال' : 'الترحيل اتقفل');
    }
  });

  document.addEventListener('click', function (ev) {
    if (ev.target.closest('#lock-submit')) { tryUnlock(); }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'lock-input') { ev.preventDefault(); tryUnlock(); }
  });

  window.addEventListener('hashchange', function () { switchView(currentView(), true); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { bellNote(); checkBell(); renderTrial(); } });

  /* ---------- 11. الإقلاع ---------- */
  applySpec();
  refreshPartLabels();
  applyTheme();
  setPhase('focus', S.len, false);
  refresh();
  switchView(currentView(), true);
  bellState();
  wireLock();
  renderTrial();
  setInterval(function () { renderTrial(); renderPrice(); }, 15000);
  wireSetup();
  wireSlotSelect();
  maybeSetup();
  setTimeout(function () { try { wireSetup(); maybeSetup(); } catch (e) {} }, 350);
  setInterval(checkBell, 30000);
  if (S.imported) { toast('نقلت تقدمك من النسخة القديمة'); }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', {scope:'./'}).catch(function () {});
    });
  }
})();
