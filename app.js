/* ============================================================
   خطة البكالوريا · سنة كاملة — منطق الصفحة
   ============================================================ */
(function () {
  'use strict';
  var MOZA_PLAN_ID = 'bac-plan';
  var MOZA_W = 'https://moza-codes.moza-moza11222.workers.dev';
  var MOZA_CK = 'moza.plan.code.' + MOZA_PLAN_ID;
  function mozaSaved(){ try { return localStorage.getItem(MOZA_CK) || ''; } catch (e) { return ''; } }
  function mozaAsk(code){
    var url = MOZA_W + (code ? '/unlock' : '/preview');
    var body = code ? { plan: MOZA_PLAN_ID, code: code } : { plan: MOZA_PLAN_ID };
    return fetch(url, { method:'POST', headers:{ 'content-type':'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); });
  }
  function mozaSay(t){
    var el = document.createElement('div');
    el.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:600 15px system-ui,Tahoma,sans-serif;background:#050b08;color:#eaf6f0';
    el.textContent = t;
    document.body.appendChild(el);
  }
  function mozaBoot() {
  'use strict';

  /* ---------- 1. محتوى الخطة (سنة كاملة: 40 يوم × 5 أجزاء، بلوكات 20 يوم) ---------- */
  var PLAN = window.__PLAN__ || [];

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
  var TOTAL_TICKS = PLAN.length * DAY_TICKS;
  var DAY_NAMES = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var MONTH_NAMES = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

  var KEY = 'bac-plan.v1' + ((window.MOZA_TRACK && window.MOZA_TRACK !== 'eng') ? '.' + window.MOZA_TRACK : '');
  var OLD_KEY = 'bac-plan.v0' + ((window.MOZA_TRACK && window.MOZA_TRACK !== 'eng') ? '.' + window.MOZA_TRACK : '');

  /* ---------- إعدادات نسخة المتجر (سطر واحد لكل حاجة) ---------- */
  var CONFIG = {
    price: 200,                       /* ← السعر بالجنيه بعد العرض */
    currency: 'جنيه',
    trialMinutes: 2880,                /* التجربة يومين كاملين (48 ساعة) */
    storeUrl: null,                    /* null = زرار الشراء يفتح واتساب على طول */
    launch: {price: 80, endsAt: '2026-12-18T23:59:00+02:00'},   /* عرض الافتتاح: ساعتين يوم وبعدها يرجع 200 لوحده */
    whatsapp: '201276840850',          /* رقم معاذ على واتساب */
    unlockHash: (window.MOZA_UNLOCK_HASH || 'a55cc18a7b95fe6937437f51af07c0c6a77a9076ef6a75aaacf3a88c30d78079')   /* SHA-256 لكود الفتح */
  };
  var TRIAL_KEY = 'bac-plan.trial' + ((window.MOZA_TRACK && window.MOZA_TRACK !== 'eng') ? '.' + window.MOZA_TRACK : '');
  var UNLOCK_KEY = 'bac-plan.unlocked' + ((window.MOZA_TRACK && window.MOZA_TRACK !== 'eng') ? '.' + window.MOZA_TRACK : '');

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
  if (['eng','med','biz','arts'].indexOf(S.track) < 0) S.track = 'eng';
  if (['eng','med','biz','arts'].indexOf(window.MOZA_TRACK) >= 0) S.track = window.MOZA_TRACK;
  if (typeof S.spec !== 'string' || !S.spec) S.spec = 'prog';
  if (!(typeof S.restDay === 'number' && S.restDay >= 0 && S.restDay <= 6)) S.restDay = null;
  if (!(typeof S.hoursPerSubject === 'number' && S.hoursPerSubject >= 1 && S.hoursPerSubject <= 6)) S.hoursPerSubject = 2.5;
  if (S.setupDone !== true) S.setupDone = false;
  if (!S.slotMap || typeof S.slotMap !== 'object') S.slotMap = {};


  /* ---------- 10.6 مادة كل شق في كل يوم ---------- */
  function trackSubjects(){
    return ['عربي', 'إنجليزي', 'تاريخ', specDef().name];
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
  var SPEC_EXTRA = {
    'phys': {name: 'الفيزياء', topics: [
      'متجهات السرعة والسرعة النسبية',
      'حركة المقذوفات الأفقية',
      'حركة المقذوفات بزاوية',
      'عزم القوة + اتزان القوى',
      'القدرة والكفاءة',
      'كمية التحرك والدفع',
      'حفظ كمية الحركة',
      'كمية التحرك والطاقة الميكانيكية',
      'الحركة الدائرية المنتظمة والقوة المركزية',
      'الحركة الدائرية: الأفقية والرأيية + قوانين كبلر والجاذبية الكونية',
      'الحركة التوافقية البسيطة',
      'البندول الزنبركي',
      'البندول البسيط',
      'الموجات الجيبية',
      'تداخل الموجات والموجات الموقوفة',
      'انكسار الموجات',
      'تداخل موجات الصوت + تأثير دوبلر',
      'انكسار الضوء والانعكاس الكلي الداخلي',
      'العدسات والصور',
      'تجربة الشق المزدوج ليونج وختام المنهج'
    ]},
    'math': {name: 'الرياضيات', topics: [
      'الفصل الأول - المفهوم الأول: مثلث باسكال ومبرهنة ذات الحدين والحد العام',
      'الفصل الأول - المفهوم الثاني: قسمة كثيرات الحدود وخوارزمية القسمة',
      'الفصل الأول - المفهوم الثالث: المقادير النسبية وتبسيط الكسور المركبة',
      'الفصل الأول - المفهوم الرابع: المتطابقات الجبرية العادية والشرطية وإثباتها',
      'الفصل الأول - المفهوم الخامس (1): إثبات المتباينات الجبرية الشرطية وغير الشرطية',
      'الفصل الأول والثاني: متباينة المتوسط الحسابي والهندسي ومفهوم المتتابعات والحسابية',
      'الفصل الثاني - المفهوم الأول: مجموع المتتابعة الحسابية ومجموع الأعداد الطبيعية',
      'الفصل الثاني - المفهوم الثاني والثالث: المتتابعة الهندسية ورمز التجميع Σ وخواصه',
      'الفصل الثاني - تابع المفهوم الثالث والمفهوم الرابع: حساب الحد العام ومتتابعات الفروق والمتتابعات المجمّعة',
      'الفصل الثاني - المفهوم الرابع والخامس: علاقات التكرار ومبدأ الاستقراء الرياضي',
      'الفصل الثاني والثالث: تطبيقات الاستقراء الرياضي ومقدمة الأعداد المركبة',
      'الفصل الثالث - المفهوم الأول والثاني: الجذور التربيعية السالبة وحل المعادلات التربيعية والمميز',
      'الفصل الثالث - تابع المفهوم الثاني: تكوين المعادلة التربيعية ودراسة إشارتي الجذرين',
      'الفصل الثالث - المفهوم الثالث: نظرية الباقي والعوامل والقسمة التركيبية',
      'الفصل الثالث - المفهوم الرابع: المعادلة التكعيبية والجذور التكعيبية للواحد الصحيح (أوميجا)',
      'الفصل الرابع - المفهوم الأول: الهندسة الإحداثية وتقسيم القطعة المستقيمة والتماثل',
      'الفصل الرابع - المفهوم الثاني: المستقيمات المتوازية والمتعامدة والبعد بين نقطة ومستقيم',
      'الفصل الرابع - المفهوم الثالث (1): معادلة الدائرة وصورها المختلفة',
      'الفصل الرابع - المفهوم الثالث (2): العلاقة بين المستقيم والدائرة ومعادلة المماس والدوائر المتقاطعة',
      'تدريبات ومراجعة: الفصل الأول - المفهوم الأول: مثلث باسكال ومبرهنة ذات الحدين والحد العا'
    ]},
    'acc': {name: 'المحاسبة', topics: [
      'مدخل المحاسبة وماهية المبادئ والأسس المحاسبية',
      'المعادلة المحاسبية وقاعدة القيد المزدوج وميزان المراجعة',
      'إعداد الحسابات الختامية والأمثلة التطبيقية وسؤال JRE بالوحدة الأولى',
      'الوحدة الثانية: مفاهيم القيد المزدوج ومنطق المدين والدائن',
      'دفتر اليومية العامة وحسابات الأستاذ وترحيل المعاملات',
      'ميزان المراجعة واكتشاف الأخطاء والتطبيق العملي لمنشأة أمل',
      'التفسير المدعوم بالأدلة والحالة العملية المحلولة للوحدة الثانية',
      'الوحدة الثالثة: دفاتر اليومية المساعدة ودفتري المبيعات والمشتريات',
      'دفاتر المردودات والخصم التجاري والخصم النقدي',
      'دفتر النقدية ودفتر المصروفات النثرية',
      'التطبيق الشامل والتفسير المدعوم بالأدلة والحالة العملية للوحدة الثالثة',
      'الوحدة الرابعة: إعداد ميزان المراجعة والأخطاء المحاسبية',
      'الحسابات المعلّقة وتصحيح الأخطاء والتطبيق المتكامل لشركة زيد',
      'التفسير المدعوم بالأدلة والحالة العملية للوحدة الرابعة',
      'الوحدة الخامسة: حساب المتاجرة والأرباح والخسائر والتسويات الجردية',
      'قائمة المركز المالي والتطبيق المتكامل والتفسير الختامي للكتاب',
      'تدريبات ومراجعة: مدخل المحاسبة وماهية المبادئ والأسس المحاسبية',
      'تدريبات ومراجعة: المعادلة المحاسبية وقاعدة القيد المزدوج وميزان المراجعة',
      'تدريبات ومراجعة: إعداد الحسابات الختامية والأمثلة التطبيقية وسؤال JRE بالوحدة الأولى',
      'تدريبات ومراجعة: الوحدة الثانية: مفاهيم القيد المزدوج ومنطق المدين والدائن'
    ]},
    'bus': {name: 'إدارة الأعمال', topics: [
      'الوحدة الأولى - الدرس الأول: مدخل إلى الأعمال وفهم المنظمات من خلال القرارات',
      'الوحدة الأولى - الدرس الثاني: الاحتياجات والرغبات والقيمة وتعارض مصالح أصحاب المصلحة',
      'الوحدة الأولى - الدرس الثالث: قطاعات النشاط الاقتصادي وتطبيق المفاهيم عبر دراسات الحالة',
      'الوحدة الأولى - الدرس الرابع: بنك أسئلة التدريب ومحور الحكم والاستدلال',
      'الوحدة الثانية - الدرس الأول: أنواع منظمات الأعمال والمنظمة الفردية',
      'الوحدة الثانية - الدرس الثاني: شركات الأشخاص وشركات الأموال ومقارنة الهياكل',
      'الوحدة الثانية - الدرس الثالث: تطبيق المفاهيم وبنك أسئلة التدريب للوحدة الثانية',
      'الوحدة الثانية - الدرس الرابع: محور الحكم والاستدلال وهياكل الملكية',
      'الوحدة الثالثة - الدرس الأول: أهداف منظمات الأعمال وتغيرها بحسب المرحلة',
      'الوحدة الثالثة - الدرس الثاني: أدوار أصحاب المصلحة والأخلاقيات والمسؤولية الاجتماعية',
      'الوحدة الثالثة - الدرس الثالث: تطبيق المفاهيم وبنك أسئلة التدريب للوحدة الثالثة',
      'الوحدة الثالثة - الدرس الرابع: محور الحكم والاستدلال وأولويات أصحاب المصلحة',
      'الوحدة الرابعة - الدرس الأول: البيئة الداخلية للمنظمة والعوامل المباشرة',
      'الوحدة الرابعة - الدرس الثاني: البيئة الخارجية وتحليل PESTEL وظروف السوق',
      'الوحدة الرابعة - الدرس الثالث: تطبيق المفاهيم وبنك أسئلة التدريب للوحدة الرابعة',
      'الوحدة الرابعة - الدرس الرابع: محور الحكم والاستدلال والتحكم في البيئة',
      'الوحدة الخامسة - الدرس الأول: الإدارة ووظائفها الأربع',
      'الوحدة الخامسة - الدرس الثاني: أساليب القيادة واتخاذ القرار الإداري ودراسات الحالة',
      'الوحدة الخامسة - الدرس الثالث: بنك أسئلة التدريب ومحور الحكم والاستدلال والتأمل الختامي',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الأول: مدخل إلى الأعمال وفهم المنظمات من خلال ال'
    ]},
    'psy': {name: 'علم النفس', topics: [
      'تاريخ نشأة علم النفس: من الفلسفة اليونانية القديمة إلى المعمل التجريبي (فونت)',
      'مدارس واتجاهات علم النفس الحديث والمهمة الأدائية للدرس الأول',
      'مفهوم علم النفس وطبيعة السلوك والمثيرات (الداخلية والخارجية) + أهداف علم النفس الأربعة وأهميته في الحياة اليومية وموضوعاته الرئيسية',
      'تعدد مجالات علم النفس والمجالات النظرية الأساسية',
      'المجالات التطبيقية لعلم النفس والعلاقة التكاملية بين النظرية والتطبيق',
      'كيف يفكر عالم النفس؟ الملاحظة العلمية وأدوات جمع البيانات',
      'مناهج البحث العلمي وتصميم الخطة البحثية وتدريبات الوحدة الأولى الشاملة',
      'بداية الوحدة الثانية ومفهوم الإحساس وأعضاء الحس والجهاز العصبي + العتبات الحسية والتفسير المعرفي للمثيرات وتدريبات الدرس الأول',
      'عملية الانتباه الانتقائي وأنواعه والعوامل المؤثرة فيه',
      'الإدراك وقوانينه والتحيزات الإدراكية وأخطاء الفهم',
      'مفهوم الذاكرة والعلاقة بين التعلم والذاكرة وأنواع الذاكرة',
      'مراحل الذاكرة واستراتيجيات تحسين التعلم وتدريبات الدرس الثالث',
      'التفكير الإنساني وخصائص التفكير النقدي والتفكير الإبداعي + خطوات حل المشكلات واتخاذ القرار وتدريبات الوحدة الثانية الشاملة',
      'افتتاحية الوحدة الثالثة ومفهوم النمو الإنساني وقوانينه العامة',
      'مراحل الطفولة والفروق الفردية وتأثير التكنولوجيا وتدريبات الدرس الأول',
      'المراهقة وتكوين الهوية والتغيرات النفسية والاجتماعية',
      'تأثير جماعة الأقران ووسائل التواصل والمهمة الأدائية للهوية',
      'مفهوم الانفعالات ومكوناتها وتصنيفها وآثارها في السلوك + استراتيجيات التنظيم الانفعالي والذكاء الوجداني وتدريبات الدرس الثالث',
      'مهارات الحياة والتكيف النفسي ومهارات التواصل وإدارة الضغوط',
      'المرونة النفسية والتدريبات الشاملة للوحدة الثالثة'
    ]},
    'lang': {name: 'اللغة الأجنبية الثانية', topics: [
      'الوحدة الأولى - الدرس الأول (1.1): وجبات اليوم - الفهم والمفردات',
      'الوحدة الأولى - الدرس الأول (1.1): أدوات التجزئة والأفعال والصوتيات',
      'الوحدة الأولى - الدرس الثاني (1.2): الأطعمة والمشروبات - الفهم والمفردات',
      'الوحدة الأولى - الدرس الثالث (1.3): في السوبر ماركت - الفهم والمفردات',
      'الوحدة الأولى - الدرس الثالث (1.3): المستقبل القريب وحروف الجر والصوتيات',
      'الوحدة الأولى - الدرس الرابع (1.4): في المطعم - الفهم والمفردات',
      'الوحدة الأولى: التقييم العام والمجلة الثقافية',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الأول (1.1): وجبات اليوم - الفهم والمفردات',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الأول (1.1): أدوات التجزئة والأفعال والصوتيات',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الثاني (1.2): الأطعمة والمشروبات - الفهم والمفرد',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الثالث (1.3): في السوبر ماركت - الفهم والمفردات',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الثالث (1.3): المستقبل القريب وحروف الجر والصوتي',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الرابع (1.4): في المطعم - الفهم والمفردات',
      'تدريبات ومراجعة: الوحدة الأولى: التقييم العام والمجلة الثقافية',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الأول (1.1): وجبات اليوم - الفهم والمفردات',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الأول (1.1): أدوات التجزئة والأفعال والصوتيات',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الثاني (1.2): الأطعمة والمشروبات - الفهم والمفرد',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الثالث (1.3): في السوبر ماركت - الفهم والمفردات',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الثالث (1.3): المستقبل القريب وحروف الجر والصوتي',
      'تدريبات ومراجعة: الوحدة الأولى - الدرس الرابع (1.4): في المطعم - الفهم والمفردات'
    ]}
  };

  var TRACKS = {
    eng:  {name: 'الهندسة وعلوم الحاسب', specs: ['prog', 'chem']},
    med:  {name: 'الطب وعلوم الحياة', specs: ['phys', 'math']},
    biz:  {name: 'إدارة الأعمال', specs: ['acc', 'bus']},
    arts: {name: 'الآداب والفنون', specs: ['psy', 'lang']}
  };
  var TRACK_ORDER = ['eng', 'med', 'biz', 'arts'];
  var FORCED_TRACK = (typeof window !== 'undefined' && window.MOZA_TRACK && TRACKS[window.MOZA_TRACK]) ? window.MOZA_TRACK : null;
  function specEntry(id){
    if (SPEC_LIST[id]) return SPEC_LIST[id];
    return SPEC_EXTRA[id] || SPEC_LIST.prog;
  }
  function trackDef(){ return TRACKS[S.track] || TRACKS.eng; }
  function specDef(){
    var t = trackDef(), id = S.spec;
    if (t.specs.indexOf(id) < 0) id = t.specs[0];
    return {id: id, name: specEntry(id).name, topics: specEntry(id).topics};
  }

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
      var sd = specDef();
      var list = sd.topics;
      var idx = Math.floor(day.d / 2);
      if (list[idx]) day.b = [sd.name, list[idx]];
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
    h.textContent = 'اليوم كله ' + fmtMins(m * 2) + ': ' + fmtMins(m) + ' لكل مادة (' + fmtMins(s) + ' شرح + ' + fmtMins(m - s) + ' حل) × مادتين.';
  }
  function renderSpecButtons(){
    var box = $('#setup-spec');
    if (!box) return;
    var t = trackDef();
    box.innerHTML = t.specs.map(function (id) {
      return '<button class="seg-btn" type="button" data-spec="' + id + '">' + specEntry(id).name + '</button>';
    }).join('');
    $$('#setup-spec .seg-btn').forEach(function (b) {
      b.addEventListener('click', function () { setSetupSeg('#setup-spec', 'data-spec', b.getAttribute('data-spec')); });
    });
  }
  function renderTrackButtons(){
    var box = $('#setup-track');
    if (!box || box.getAttribute('data-built')) return;
    box.innerHTML = TRACK_ORDER.map(function (id) {
      return '<button class="seg-btn" type="button" data-track="' + id + '">' + TRACKS[id].name + '</button>';
    }).join('');
    box.setAttribute('data-built', '1');
    $$('#setup-track .seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        setSetupSeg('#setup-track', 'data-track', b.getAttribute('data-track'));
        var keep = S.spec;
        S.track = b.getAttribute('data-track');
        renderSpecButtons();
        var first = TRACKS[S.track].specs.indexOf(keep) >= 0 ? keep : TRACKS[S.track].specs[0];
        setSetupSeg('#setup-spec', 'data-spec', first);
        S.track = b.getAttribute('data-track');
      });
    });
  }
  function openSetup(){
    var el = setupEl();
    if (!el) return;
    el.hidden = false;
    document.body.classList.add('locked');
    try {
      wireSetup();
      renderTrackButtons();
      var t = $('#setup-time'); if (t) t.value = S.startTime || '17:00';
      var sd = $('#setup-start'); if (sd) sd.value = S.start || '';
      var r = $('#setup-rest'); if (r) r.value = (typeof S.restDay === 'number') ? String(S.restDay) : '';
      setSetupSeg('#setup-track', 'data-track', S.track);
      renderSpecButtons();
      setSetupSeg('#setup-spec', 'data-spec', specDef().id);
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
    var tb = $('#setup-track .seg-btn.on');
    var prevName = specDef().name;
    if (tb) S.track = tb.getAttribute('data-track');
    if (FORCED_TRACK) S.track = FORCED_TRACK;
    var sb = $('#setup-spec .seg-btn.on');
    var wanted = sb ? sb.getAttribute('data-spec') : null;
    S.spec = (wanted && TRACKS[S.track].specs.indexOf(wanted) >= 0) ? wanted : TRACKS[S.track].specs[0];
    S.setupDone = true;
    var newName = specDef().name;
    if (prevName !== newName && S.slotMap) {
      Object.keys(S.slotMap).forEach(function (k) { if (S.slotMap[k] === prevName) S.slotMap[k] = newName; });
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
  function currentDay(){ return clamp(todayIndex(), 1, PLAN.length); }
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
    for (var i = 1; i <= PLAN.length; i++) {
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
    for (var d = 1; d < now && d <= PLAN.length; d++) {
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
      el.textContent = 'جرس التنبيه فوق بيوصلك 15 دقيقة قبل ميعاد المذاكرة. دوسي عليه عشان تشغليه، وهقولك على طول إذا كان المتصفح سامح بالإشعارات ولا لأ.';
    } else if (api === 'granted' && bellMode() === 'notify') {
      el.textContent = 'التنبيه شغال: بيوصلك إشعار 15 دقيقة قبل المذاكرة، والصفحة مفتوحة أو التطبيق في الخلفية. لو قفلتي التطبيق خالص مش هيوصلك.';
    } else {
      el.textContent = 'التنبيه شغال بس جوه الصفحة: هتشوفي تنبيه 15 دقيقة قبل المذاكرة وانت فاتحة الصفحة. عشان يوصلك والتطبيق مقفول، افتحي اللينك في سفاري أو كروم واسمحي بالإشعارات، ولو على الآيفون ضيفي الصفحة على الشاشة الرئيسية.';
    }
  }
  function bellState(){
    var b = $('#btn-bell');
    b.setAttribute('aria-pressed', S.reminder ? 'true' : 'false');
    b.title = S.reminder ? 'التنبيه شغال — 15 دقيقة قبل المذاكرة' : 'تنبيه قبل المذاكرة — دوسي عشان تشغليه';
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
    if (mode === 'notify') showNotification('التنبيه شغال', 'هوصلك إشعار 15 دقيقة قبل ميعاد المذاكرة.');
  }
  function toggleBell(){
    if (S.reminder) {
      S.reminder = false; save(); bellState();
      toast('التنبيه اتقفل');
      return;
    }
    var api = bellApi();
    if (api === 'granted') { bellOn('notify', 'التنبيه شغال — هيوصلك إشعار 15 دقيقة قبل المذاكرة'); return; }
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
      if (p === 'granted') bellOn('notify', 'التنبيه شغال — هيوصلك إشعار 15 دقيقة قبل المذاكرة');
      else if (p === 'denied') bellOn('page', 'الإشعارات مرفوضة، فهفكرك وانت فاتحة الصفحة. لو عايزة إشعار والتطبيق مقفول، اسمحي بيها من إعدادات الموقع.');
      else if (p === 'default') toast('لسه مستنية موافقتك على الإشعارات. بعد ما تسمحي، دوسي على الجرس تاني.', 7000);
      else bellOn('page', 'مش قادر أشغّل الإشعارات في المتصفح ده، فهفكرك وانت فاتحة الصفحة.');
    });
  }
  function checkBell(){
    if (!S.reminder) return;
    var s = startClock(), now = Date.now(), diff = s.getTime() - now;
    if (!(diff > 0 && diff <= 15 * 60000)) return;
    if (S.lastBell === todayISO()) return;
    S.lastBell = todayISO(); save();
    var title = 'المذاكرة بعد ربع ساعة';
    var body = 'ميعاد المذاكرة الساعة ' + fmtClock(s) + '. جهزي حاجتك.';
    var notify = bellApi() === 'granted' && bellMode() === 'notify';
    if (notify) showNotification(title, body);
    bellAlarm(title, body);
    document.title = '⏰ ' + title + ' · خطة البكالوريا';
  }
  /* منبه جوه الصفحة فيه زرار إقفال، بيشتغل لو الإشعارات مش متاحة أو الصفحة مفتوحة */
  function bellAlarm(title, body){
    var old = document.getElementById('bell-alarm');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var d = document.createElement('div');
    d.id = 'bell-alarm';
    d.setAttribute('role', 'alert');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:16px;z-index:9999;background:#0b1310;' +
      'border:1px solid rgba(30,201,138,.55);border-radius:16px;padding:14px 16px;color:#eaf6f0;' +
      'font-family:inherit;display:flex;align-items:center;gap:12px;box-shadow:0 10px 30px rgba(0,0,0,.5)';
    var wrap = document.createElement('div');
    wrap.style.cssText = 'flex:1;line-height:1.7';
    var b = document.createElement('b');
    b.style.cssText = 'display:block;font-size:15px';
    b.textContent = '⏰ ' + title;
    var sp = document.createElement('span');
    sp.style.cssText = 'font-size:13px;color:#8ba69a';
    sp.textContent = body;
    wrap.appendChild(b); wrap.appendChild(sp);
    var x = document.createElement('button');
    x.type = 'button';
    x.textContent = 'تم';
    x.style.cssText = 'background:#1ec98a;color:#04160e;border:0;border-radius:12px;padding:9px 14px;font:inherit;font-weight:700';
    x.addEventListener('click', function () { if (d.parentNode) d.parentNode.removeChild(d); });
    d.appendChild(wrap); d.appendChild(x);
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 5 * 60000);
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
    if (window.MOZA_SERVER_UNLOCKED) return true;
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
    mozaAsk(code).then(function (d) {
      if (d && d.ok) {
        try { localStorage.setItem(MOZA_CK, code); } catch (e) {}
        setUnlocked();
        input.value = '';
        msg.textContent = ''; msg.className = 'lock-msg';
        if (d.content && d.content.PLAN) { location.reload(); return; }
        renderTrial();
        toast('اتفتحت — يلا نذاكر!', 4000);
      } else if (d && d.error === 'already_used') {
        msg.textContent = 'الكود ده اتستخدم قبل كده. كلّمي معاذ على واتساب وهو يبعتلك كود جديد.';
        msg.className = 'lock-msg bad';
      } else {
        msg.textContent = 'الكود مش صح. راجعي الكود اللي وصلك بعد الدفع وجرّبي تاني.';
        msg.className = 'lock-msg bad';
      }
    }).catch(function () {
      msg.textContent = 'مش قادرين نتأكد من الكود دلوقتي. جرّبي تاني.';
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
        buy.setAttribute('href', 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('عايزة أشتري خطة البكالوريا' + (window.MOZA_TRACK_NAME ? ' — مسار ' + window.MOZA_TRACK_NAME : '')));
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
  checkBell();
  setInterval(checkBell, 30000);
  if (S.imported) { toast('نقلت تقدمك من النسخة القديمة'); }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(window.MOZA_SW || 'sw.js', {scope: window.MOZA_SW_SCOPE || './'}).catch(function () {});
    });
  }
  }
  var mozaCode = mozaSaved();
  mozaAsk(mozaCode).then(function (d) {
    if (mozaCode && !(d && d.ok)) { try { localStorage.removeItem(MOZA_CK); } catch (e) {} }
    var c = (d && d.content) || {};
    window.__PLAN__ = Array.isArray(c.PLAN) ? c.PLAN : [];
    window.MOZA_SERVER_UNLOCKED = !!(d && d.ok && !d.preview);
    if (!window.__PLAN__.length) { mozaSay('مش قادرين نحمّل الخطة دلوقتي. حدّثي الصفحة، ولو المشكلة فضلت كلّمي معاذ على واتساب.'); return; }
    mozaBoot();
  }).catch(function () {
    mozaSay('مفيش نت أو السيرفر مش رادّ. جرّبي تحديث الصفحة.');
  });
})();
