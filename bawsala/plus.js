/* بوصلة التخصص — إضافات سوق العمل والقبول (بيانات + عرض)
   يُحمَّل في صفحة الطالب (bawsala/index.html) وفي دليل الموجّه (bawsala/guide.html).
   لتحديث الأرقام سنويًا: عدّل كتلة DATA فقط، ثم غيّر updated و nextReview. */
(function () {
  'use strict';

  var DATA = {
    updated: '2026-11-18',          // تاريخ آخر تحديث للأرقام
    updatedLabel: 'نوفمبر 2026',
    nextReview: '2027-01-15',       // بعده يظهر للموجّه تنبيه بمراجعة الأرقام

    // المرصد الوطني للعمل — تقرير توظيف الخريجين في سوق العمل السعودي (إصدار 2025):
    // خريجو البكالوريوس السعوديون الذكور لعام 2023، وتوظيفهم حتى 2024، دون القطاع العسكري.
    // emp: نسبة المشتغلين، pay: متوسط أجر أول وظيفة (ريال)، wait: متوسط الانتظار (شهر)، n: عدد الخريجين
    fields: {
      eng:      { name: 'الهندسة والتصنيع والبناء', emp: 91, pay: 8500, wait: 6.5, n: 7467 },
      health:   { name: 'الصحة والرفاه', emp: 81, pay: 9400, wait: 7.3, n: 7894 },
      ict:      { name: 'تقنية المعلومات والاتصالات', emp: 80, pay: 8000, wait: 7.3, n: 3936 },
      services: { name: 'الخدمات', emp: 79, pay: 5000, wait: 7.4, n: 1119 },
      business: { name: 'الأعمال والإدارة والقانون', emp: 75, pay: 5700, wait: 7.8, n: 23209 },
      social:   { name: 'العلوم الاجتماعية والإعلام', emp: 73, pay: 5100, wait: 8.1, n: 2481 },
      science:  { name: 'العلوم الطبيعية والرياضيات والإحصاء', emp: 64, pay: 5000, wait: 7.7, n: 4660 },
      arts:     { name: 'الفنون والعلوم الإنسانية', emp: 64, pay: 4800, wait: 7.8, n: 9502 },
      edu:      { name: 'التعليم', emp: 63, pay: 5000, wait: 7.3, n: 489, note: 'يجمع من توظّف في القطاعين الحكومي والخاص، ولا يفصل التقرير بينهما. ناقش التفاصيل مع موجّهك' },
      agri:     { name: 'الزراعة والبيطرة', emp: 93, pay: 5200, wait: 6.1, n: 156, small: true }
    },
    fieldsSource: 'المرصد الوطني للعمل، تقرير توظيف الخريجين في سوق العمل السعودي (2025): خريجو البكالوريوس السعوديون الذكور 2023 وتوظيفهم حتى 2024، دون القطاع العسكري.',

    payNote: 'أول راتب: متوسط أجر أول وظيفة بعد التخرج في القطاعين الحكومي والخاص، دون القطاع العسكري',

    // ميول هولاند ← مجالات الدراسة القريبة (الأول هو الأقرب)
    holland: {
      R: { name: 'الواقعي', fields: ['eng', 'agri', 'services'] },
      I: { name: 'الاستقصائي', fields: ['science', 'health', 'ict'] },
      A: { name: 'الفني', fields: ['arts', 'social'] },
      S: { name: 'الاجتماعي', fields: ['edu', 'health', 'social'] },
      E: { name: 'المغامر', fields: ['business', 'services'] },
      C: { name: 'التقليدي', fields: ['business', 'ict'] }
    },

    // أين يُدرس المجال في المنطقة الشرقية (الأولوية) — أسماء الجهات فقط
    eastern: {
      eng: ['جامعة الملك فهد للبترول والمعادن', 'جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل', 'جامعة حفر الباطن', 'كلية الجبيل الصناعية'],
      health: ['جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل', 'جامعة حفر الباطن'],
      ict: ['جامعة الملك فهد للبترول والمعادن', 'جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل', 'جامعة حفر الباطن', 'كلية الجبيل الصناعية'],
      business: ['جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل', 'جامعة حفر الباطن', 'جامعة الملك فهد للبترول والمعادن'],
      social: ['جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل'],
      science: ['جامعة الملك فهد للبترول والمعادن', 'جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل'],
      arts: ['جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل'],
      edu: ['جامعة الإمام عبدالرحمن بن فيصل', 'جامعة الملك فيصل', 'جامعة حفر الباطن'],
      agri: ['جامعة الملك فيصل'],
      services: ['الكليات التقنية في المنطقة الشرقية', 'كليات الهيئة الملكية بالجبيل']
    },

    // الهيئة العامة للإحصاء — إحصاءات سوق العمل، الربع الثاني 2026، السعوديون الذكور
    qual: {
      showStudent: false,   // مخفي عن الطالب حتى تُطابق الأرقام بجدول الهيئة؛ اجعلها true لإعادته
      wage: [['ثانوي', 9277], ['دبلوم مشارك', 10810], ['دبلوم متوسط', 10456], ['بكالوريوس', 14328], ['ماجستير', 22674], ['دكتوراه', 32094]],
      unemp: [['ثانوي', 6.1], ['دبلوم مشارك', 5.6], ['دبلوم متوسط', 6.3], ['بكالوريوس', 3.2], ['ماجستير', 1.7]],
      source: 'الهيئة العامة للإحصاء، إحصاءات سوق العمل للربع الثاني 2026 (مسح القوى العاملة)، السعوديون الذكور.'
    },

    // المنطقة الشرقية
    region: {
      unempEast: 3.7, unempKSA: 4.8,          // بطالة السعوديين الذكور — الإحصاء، الربع الثاني 2026
      empEast: 66.2, empKSA: 60.8,            // معدل المشتغلين من السكان، السعوديون الذكور
      youthPerUni: 54, youthPerUniKSA: 37,    // ألف شاب سعودي (20–24) لكل جامعة — ورقة د. علي الفوزان، تقديرات تعداد 2022
      iau: { empMale: 78, payMale: 8323, waitMale: 8.3, top: [['الهندسة والتصنيع والبناء', 83], ['التعليم', 79], ['الصحة والرفاه', 74], ['تقنية المعلومات والاتصالات', 72]] }
    },

    // صيغ النسبة الموزونة: g = الثانوية، q = القدرات، t = التحصيلي (أوزان من 100)
    unis: [
      { id: 'iau', name: 'جامعة الإمام عبدالرحمن بن فيصل', city: 'الدمام', east: true,
        f: [{ label: 'جميع الكليات', g: 30, q: 30, t: 40 }],
        status: 'رسمي', note: 'حاسبة بوابة القبول في الجامعة (2026).', url: 'https://admitportal.iau.edu.sa/Web/Calc/' },
      { id: 'kfupm', name: 'جامعة الملك فهد للبترول والمعادن', city: 'الظهران', east: true,
        f: [{ label: 'المسار الإلحاقي', g: 10, q: 50, t: 40 }],
        status: 'رسمي', note: 'المسار الأساسي: 50% قدرات + 50% اختبار تحصيلي خاص بالجامعة، ويُشترط مستوى في اللغة الإنجليزية (STEP أو ما يعادله).', url: 'https://admissions.kfupm.edu.sa/' },
      { id: 'kfu', name: 'جامعة الملك فيصل', city: 'الأحساء', east: true,
        f: [{ label: 'كليات السنة التحضيرية (صحية، هندسة، حاسب، إدارة، علوم، بيطري)', g: 30, q: 30, t: 40 },
            { label: 'بقية الكليات (بنين)', g: 60, q: 40, t: 0 }],
        status: 'آخر نسخة منشورة 1444–1445هـ', note: 'من صفحة شروط القبول في الجامعة؛ تحقّق من دليل العام الحالي.', url: 'https://www.kfu.edu.sa/' },
      { id: 'uhb', name: 'جامعة حفر الباطن', city: 'حفر الباطن', east: true,
        f: [{ label: 'المسارات العلمية (صيغة شائعة)', g: 30, q: 30, t: 40 }],
        status: 'تقديري', note: 'لم نجد صيغة رسمية منشورة للعام الحالي؛ تحقّق من دليل الجامعة.', url: 'https://www.uhb.edu.sa/' },
      { id: 'other', name: 'بقية الجامعات الحكومية', city: 'خارج الشرقية', east: false,
        f: [{ label: 'الصيغة الشائعة للمسارات العلمية', g: 30, q: 30, t: 40 }],
        status: 'تقديري', note: 'كل جامعة تعلن صيغتها في دليل القبول، وقد تختلف بين الكليات.', url: '' }
    ],

    // الحد الأدنى للنسبة الموزونة في جامعة الملك فيصل (بنين) — آخر نسخة منشورة 1444–1445هـ
    kfuMin: [['الطب، الصيدلة، طب الأسنان (لدخول الاختبار التحريري)', 85], ['العلوم الطبية التطبيقية (لدخول الاختبار التحريري)', 80],
             ['الهندسة، الحاسب، إدارة الأعمال، العلوم، الطب البيطري', 75], ['الحقوق', 75], ['الزراعة، التربية، الآداب، الشريعة، الكلية التطبيقية', 65]],

    otherUnis: ['جامعة الملك سعود (الرياض)', 'جامعة الملك عبدالعزيز (جدة)', 'جامعة الإمام محمد بن سعود الإسلامية (الرياض)', 'جامعة الملك سعود بن عبدالعزيز للعلوم الصحية', 'جامعة القصيم', 'جامعة أم القرى (مكة المكرمة)', 'جامعة الملك خالد (أبها)', 'جامعة طيبة (المدينة المنورة)', 'جامعة الأمير سطام بن عبدالعزيز (الخرج)'],

    // مسارات غير الجامعة — في الشرقية أولًا
    paths: [
      { name: 'الكليات التقنية (المؤسسة العامة للتدريب التقني والمهني)', where: 'الدمام والأحساء والجبيل وغيرها', what: 'دبلوم تقني في سنتين تقريبًا، والقبول يُفتح عادة مرتين في السنة.', url: 'https://www.tvtc.gov.sa/' },
      { name: 'كليات الهيئة الملكية بالجبيل (منها كلية الجبيل الصناعية)', where: 'الجبيل الصناعية', what: 'دبلوم وبكالوريوس تقني في الهندسة التطبيقية والحاسب والإدارة، قريبة من مصانع الجبيل.', url: 'https://www.rcjy.gov.sa/' },
      { name: 'برنامج أرامكو للابتعاث الجامعي لخريجي الثانوية', where: 'الظهران', what: 'برنامج تنافسي يجمع الدراسة الجامعية والتوظيف، وشروطه ومواعيده تُعلن كل سنة.', url: 'https://www.aramco.com/' },
      { name: 'الدبلوم ثم التجسير', where: 'جامعات ومعاهد عدة', what: 'يبدأ بالدبلوم ثم يكمل البكالوريوس لاحقًا عبر برامج التجسير.', url: '' }
    ],

    // خطوات عملية حسب الجاهزية
    steps: {
      'جاهزية منخفضة': ['اكتب ثلاثة أشياء تحبها وثلاثة تجيدها، وأحضرها لجلستك مع الموجّه.', 'اقرأ عن مجالين من المجالات أعلاه في منصة تخصصي أو موقع جامعة في الشرقية.', 'احجز جلسة مع الموجّه الطلابي خلال أسبوعين.'],
      'جاهزية متوسطة': ['اختر مجالين من القائمة واقرأ خطتهما الدراسية في موقع جامعة في الشرقية.', 'اعرف مواعيد اختبار القدرات والتحصيلي في موقع هيئة تقويم التعليم والتدريب.', 'اسأل طالبًا جامعيًا يدرس أحد المجالين عن يومه الدراسي.'],
      'جاهزية عالية': ['حدّد تخصصك الأول وبديلين له.', 'اعرف شروط القبول ومواعيده في جامعات الشرقية، واحسب نسبتك الموزونة التقريبية.', 'ضع خطة أسبوعية للاستعداد للقدرات والتحصيلي.']
    }
  };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(x) { return '<bdi class="bp-n">' + esc(x) + '</bdi>'; }
  function fmt(x) { return Number(x).toLocaleString('en-US'); }
  function keyByName(name) { for (var k in DATA.holland) if (DATA.holland[k].name === name) return k; return null; }

  var CSS = [
    '.bp-logo{position:absolute;left:0;top:50%;transform:translateY(-50%);height:60px;width:auto;max-width:96px;object-fit:contain}',
    'header.bp-has-logo{position:relative;padding-left:104px}',
    '.bp-n{unicode-bidi:isolate;direction:ltr;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif}',
    '.bp-card{margin-top:14px}',
    '.bp-new{align-self:flex-start;background:#fff4d6;color:#6b4e00;border-radius:99px;padding:3px 12px;font-size:12px;font-weight:700}',
    '.bp-sub{font-size:12.5px;color:var(--muted,#5c686d);line-height:1.8;margin:0}',
    '.bp-h3{margin:0;font-size:17px;color:var(--ink,#15445a);line-height:1.6}',
    '.bp-h4{margin:4px 0 0;font-size:14px;color:var(--ink,#15445a)}',
    '.bp-fc{border:1.5px solid var(--line,#e0e6e9);border-radius:14px;padding:12px 13px;display:flex;flex-direction:column;gap:9px}',
    '.bp-fc .hd{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}',
    '.bp-fc .hd b{color:var(--ink,#15445a);font-size:15px}',
    '.bp-why{font-size:11.5px;color:#0b6e6c;background:#e7f5f4;border-radius:99px;padding:2px 10px;font-weight:700}',
    '.bp-st{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}',
    '.bp-st div{background:#f3f8f9;border-radius:10px;padding:8px 4px;text-align:center}',
    '.bp-st strong{display:block;font-size:17px;color:var(--ink,#15445a)}',
    '.bp-st span{font-size:11.5px;color:var(--muted,#5c686d)}',
    '.bp-where{font-size:12.5px;color:#33454c;line-height:1.8}',
    '.bp-where b{color:var(--green,#05623c)}',
    '.bp-lm{display:flex;flex-direction:column;gap:7px}',
    '.bp-lm .r{display:grid;grid-template-columns:92px 1fr 60px;gap:8px;align-items:center;font-size:13px}',
    '.bp-lm .r>span:first-child{font-weight:700}',
    '.bp-lm .v{font-weight:700;color:var(--ink,#15445a);text-align:left}',
    '.bp-lm .t{height:9px;border-radius:99px;background:#e3eaec;overflow:hidden}',
    '.bp-lm .t i{display:block;height:100%;border-radius:99px;background:#0da9a6}',
    '.bp-lm .hl>span:first-child{color:var(--green,#05623c)}',
    '.bp-lm .hl .t i{background:var(--green,#05623c)}',
    '.bp-steps{margin:0;padding:0 20px 0 0;display:flex;flex-direction:column;gap:8px;font-size:14.5px;line-height:1.8}',
    '.bp-src{font-size:11.5px;color:var(--muted,#5c686d);line-height:1.7;margin:0}'
  ].join('\n');

  function injectCss() {
    if (document.getElementById('bp-css')) return;
    var s = document.createElement('style'); s.id = 'bp-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  function bars(rows, max, hiLabel, fmtv) {
    return '<div class="bp-lm">' + rows.map(function (r) {
      return '<div class="r' + (r[0] === hiLabel ? ' hl' : '') + '"><span>' + esc(r[0]) + '</span><div class="t"><i style="width:' + (r[1] / max * 100).toFixed(1) + '%"></i></div><span class="v">' + num(fmtv(r[1])) + '</span></div>';
    }).join('') + '</div>';
  }

  function fieldCard(key, why) {
    var f = DATA.fields[key]; if (!f) return '';
    var where = (DATA.eastern[key] || []).slice(0, 4);
    return '<div class="bp-fc"><div class="hd"><b>' + esc(f.name) + '</b>' + (why ? '<span class="bp-why">' + esc(why) + '</span>' : '') + '</div>' +
      '<div class="bp-st"><div><strong>' + num(f.emp + '%') + '</strong><span>يعملون</span></div><div><strong>' + num(fmt(f.pay)) + '</strong><span>أول راتب (ريال)</span></div><div><strong>' + num(f.wait) + '</strong><span>أشهر انتظار</span></div></div>' +
      (f.note ? '<div class="bp-src">' + esc(f.note) + '</div>' : '') +
      (where.length ? '<div class="bp-where"><b>في الشرقية:</b> ' + where.map(esc).join('، ') + '</div>' : '') +
      (f.small ? '<div class="bp-src">عدد خريجي هذا المجال قليل، فخذ الأرقام بحذر.</div>' : '') + '</div>';
  }

  // نتائج الطالب ← رموز الميول وتصنيف الجاهزية
  function readResult(r) {
    var codes = [], band = '';
    (r || []).forEach(function (x) {
      if (x && x.code) codes = String(x.code).split('');
      else if (x && x.tags && x.tags.length) {
        var ks = x.tags.map(keyByName).filter(Boolean);
        if (ks.length) codes = ks;
        else if (/^جاهزية/.test(x.tags[0])) band = x.tags[0];
      }
    });
    return { codes: codes.slice(0, 3), band: band };
  }

  function doneHtml(result) {
    injectCss();
    var rr = readResult(result), used = {}, cards = [];
    rr.codes.forEach(function (k) {
      var h = DATA.holland[k]; if (!h) return;
      for (var i = 0; i < h.fields.length; i++) {
        if (!used[h.fields[i]]) { used[h.fields[i]] = 1; cards.push(fieldCard(h.fields[i], 'ميلك ' + h.name)); break; }
      }
    });
    var out = '';
    if (cards.length) {
      out += '<div class="card bp-card"><span class="bp-new">جديد</span><h3 class="bp-h3">🎓 مجالات قريبة من ميولك… وماذا حدث لخريجيها؟</h3>' +
        '<p class="bp-sub">خريجو البكالوريوس السعوديون الذكور لعام 2023، وتوظيفهم حتى 2024</p>' + cards.join('') +
        '<p style="font-size:13.5px">الأرقام تصف ما حدث لخريجين سابقين، ولا تحدد مستقبلك. اختيار مجال تحبه وتتميّز فيه أهم من رقم واحد.</p>' +
        '<p class="bp-src">المصدر: ' + esc(DATA.fieldsSource) + '</p></div>';
    }
    if (DATA.qual.showStudent) out += '<div class="card bp-card"><h3 class="bp-h3">📊 قيمة المؤهل في سوق العمل</h3><p class="bp-sub">للسعوديين الذكور في المملكة، الربع الثاني 2026</p>' +
      '<h4 class="bp-h4">متوسط الأجر الشهري حسب المؤهل (ريال)</h4>' + bars(DATA.qual.wage, 32094, 'بكالوريوس', fmt) +
      '<h4 class="bp-h4">نسبة البطالة حسب المؤهل</h4>' + bars(DATA.qual.unemp, 8, 'بكالوريوس', function (x) { return x + '%'; }) +
      '<p style="font-size:13.5px">الدبلوم والبكالوريوس يرفعان الأجر غالبًا ويخفضان البطالة. وإن لم تكن الجامعة خيارك الآن، فالدبلوم التقني في الشرقية طريق جيد أيضًا.</p>' +
      '<p class="bp-src">المصدر: ' + esc(DATA.qual.source) + '</p></div>';
    var st = DATA.steps[rr.band] || DATA.steps['جاهزية متوسطة'];
    out += '<div class="card bp-card"><h3 class="bp-h3">✅ خطواتك القادمة</h3><ol class="bp-steps">' + st.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<p class="bp-sub">سيطلب منك الموجّه إعادة استبانة نضج القرار في الفصل القادم لترى تقدّمك.</p></div>';
    out += '<p class="bp-src" style="text-align:center;margin-top:10px">آخر تحديث للأرقام: ' + esc(DATA.updatedLabel) + '</p>';
    return out;
  }

  function header(schoolName) {
    try {
      injectCss();
      if (!/الإمام محمد بن سعود/.test(schoolName || '')) return;
      var h = document.querySelector('header'); if (!h || h.querySelector('.bp-logo')) return;
      var im = document.createElement('img'); im.className = 'bp-logo'; im.alt = 'شعار ' + schoolName; im.src = 'imam-logo.png';
      im.onerror = function () { im.remove(); h.classList.remove('bp-has-logo'); };
      h.classList.add('bp-has-logo'); h.appendChild(im);
    } catch (e) {}
  }

  window.BawsalaPlus = { DATA: DATA, esc: esc, num: num, fmt: fmt, bars: bars, fieldCard: fieldCard, injectCss: injectCss, doneHtml: doneHtml, header: header, readResult: readResult };
})();

/* ===== إضافة: زر «احفظ نتيجتي صورة» في آخر صفحة من نتيجة الطالب ===== */
(function () {
  'use strict';
  var B = window.BawsalaPlus; if (!B || B.saveImage) return;
  var D = B.DATA, info = { name: '', grade: '' }, last = null;
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'name') info.name = e.target.value.replace(/\s+/g, ' ').trim(); }, true);
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'grade') info.grade = e.target.value; if (e.target && e.target.id === 'name') info.name = e.target.value.replace(/\s+/g, ' ').trim(); }, true);
  var orig = B.doneHtml; B.doneHtml = function (r) { last = r; return orig.apply(this, arguments); };

  var HCOL = { R: '#3E7CB1', I: '#0DA9A6', A: '#7A5BA6', S: '#0E9F6E', E: '#C9A96B', C: '#15445A' };
  var HDESC = { R: 'يحب العمل بيديه', I: 'يحب الفهم والتحليل', A: 'يحب الإبداع والتعبير', S: 'يحب مساعدة الناس', E: 'يحب القيادة والمبادرة', C: 'يحب التنظيم والدقة' };
  function vizOf(r, id) { for (var i = 0; i < (r || []).length; i++) if (r[i] && r[i].viz && r[i].viz.id === id) return r[i].viz; return null; }

  function saveImage(result, info) {
    info = info || {};
    var W = 1080, H = 1350, P = 56, FF = '"Thmanyah Sans", Tahoma, sans-serif';
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'); c.direction = 'rtl'; c.textBaseline = 'alphabetic';
    function font(sz, b) { c.font = (b ? '700 ' : '400 ') + sz + 'px ' + FF; }
    function rr(x, y, w, h, r, fill) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fillStyle = fill; c.fill(); }
    function txt(s, x, y, sz, col, b, al) { font(sz, b); c.fillStyle = col; c.textAlign = al || 'right'; c.fillText(s, x, y); }
    function wrap(s, maxW, sz, b) { font(sz, b); var w = String(s).split(' '), lines = [], cur = ''; w.forEach(function (x) { var t = cur ? cur + ' ' + x : x; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = x; } else cur = t; }); if (cur) lines.push(cur); return lines; }

    var mat = vizOf(result, 'career-readiness') || {}, hol = vizOf(result, 'riasec') || {}, soft = vizOf(result, 'soft-skills') || {};
    var code = String(hol.code || '').split('').filter(function (k) { return D.holland[k]; }).slice(0, 3);
    if (!code.length) { var rd = B.readResult(result); code = rd.codes; }
    var weak = ''; (mat.axes || []).forEach(function (a) { if (a[0] === mat.weak) weak = a[1]; });
    var band = mat.band || '', steps = D.steps[band] || D.steps['جاهزية متوسطة'];
    var used = {}, rows = [];
    code.forEach(function (k) { var h = D.holland[k]; if (!h) return; for (var i = 0; i < h.fields.length; i++) if (!used[h.fields[i]]) { used[h.fields[i]] = 1; rows.push([k, D.fields[h.fields[i]]]); break; } });
    var R = W - P, L = P, CW = W - 2 * P;

    function draw(logo) {
      c.fillStyle = '#EEF3F4'; c.fillRect(0, 0, W, H);
      var dt = ''; try { dt = new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) {}
      txt('بوصلة التخصص · نتيجتي', R, 78, 26, '#0DA9A6', 1);
      txt(info.name || 'نتيجتي', R, 140, 52, '#15445A', 1);
      txt([info.grade, info.school, dt].filter(Boolean).join(' · '), R, 186, 24, '#5C686D');
      if (logo) { rr(L, 48, 184, 128, 22, '#FFFFFF'); var lh = 108, lw = Math.min(164, logo.width * lh / logo.height); c.drawImage(logo, L + (184 - lw) / 2, 58, lw, lh); }
      var y = 216;
      rr(L, y, CW, 228, 30, '#FFFFFF'); txt('ميولي المهنية الأقرب (هولاند)', R - 32, y + 50, 28, '#15445A', 1);
      var gap = 18, cw = (CW - 64 - gap * 2) / 3;
      code.forEach(function (k, i) { var x = R - 32 - (i + 1) * cw - i * gap; rr(x, y + 74, cw, 128, 22, HCOL[k] || '#15445A'); var cx = x + cw / 2;
        c.direction = 'ltr'; txt(k, cx, y + 124, 46, '#FFFFFF', 1, 'center'); c.direction = 'rtl';
        txt(D.holland[k].name, cx, y + 162, 28, '#FFFFFF', 1, 'center'); txt(HDESC[k] || '', cx, y + 190, 20, 'rgba(255,255,255,.9)', 0, 'center'); });
      y += 228 + 20;
      var hw = (CW - 20) / 2;
      rr(R - hw, y, hw, 176, 30, '#FFFFFF'); txt('جاهزيتي لاختيار التخصص', R - 30, y + 48, 28, '#15445A', 1);
      var pill = band + (mat.score != null ? ' · ' + mat.score + ' من ' + (mat.max || 20) : ''); font(26, 1); var pw = c.measureText(pill).width + 40;
      rr(R - 30 - pw, y + 68, pw, 48, 24, '#F4ECDB'); txt(pill, R - 50, y + 101, 26, '#7A5E22', 1);
      if (weak) { font(24); var lab = 'أبدأ بتقوية: '; txt(lab, R - 30, y + 152, 24, '#5C686D'); txt(weak, R - 30 - c.measureText(lab).width, y + 152, 24, '#B55A2E', 1); }
      rr(L, y, hw, 176, 30, '#FFFFFF'); txt('مهاراتي الناعمة', L + hw - 30, y + 48, 28, '#15445A', 1);
      var sp = soft.band || ''; font(26, 1); var sw = c.measureText(sp).width + 40;
      if (sp) { rr(L + hw - 30 - sw, y + 68, sw, 48, 24, '#E4F2EA'); txt(sp, L + hw - 50, y + 101, 26, '#05623C', 1); }
      txt('تُبنى بالتمرين، وأبدأ بأضعفها', L + hw - 30, y + 152, 24, '#5C686D');
      y += 176 + 20;
      if (rows.length) {
        var fh = 70 + rows.length * 62; rr(L, y, CW, fh, 30, '#FFFFFF');
        txt('مجالات قريبة من ميولي · ماذا حدث لخريجيها؟', R - 32, y + 50, 28, '#15445A', 1);
        rows.forEach(function (rw, i) { var yy = y + 106 + i * 62, f = rw[1];
          c.beginPath(); c.arc(R - 40, yy - 9, 8, 0, 2 * Math.PI); c.fillStyle = HCOL[rw[0]]; c.fill();
          txt(f.name, R - 60, yy, 27, '#15445A', 1);
          c.direction = 'ltr'; txt('أشهر انتظار', L + 32, yy, 23, '#5C686D', 0, 'left'); font(23); var a = c.measureText('أشهر انتظار ').width;
          txt(String(f.wait), L + 32 + a, yy, 26, '#0B6E6C', 1, 'left'); font(26, 1); a += c.measureText(String(f.wait) + '    ').width;
          txt('يعملون', L + 32 + a, yy, 23, '#5C686D', 0, 'left'); font(23); a += c.measureText('يعملون ').width;
          txt(f.emp + '%', L + 32 + a, yy, 26, '#0B6E6C', 1, 'left'); c.direction = 'rtl';
          if (i < rows.length - 1) { c.fillStyle = '#EEF3F4'; c.fillRect(L + 32, yy + 22, CW - 64, 2); } });
        y += fh + 20;
      }
      var sl = steps.map(function (s) { return wrap(s, CW - 64 - 56, 24); }), shh = 70 + sl.reduce(function (n, l) { return n + l.length * 38 + 14; }, 0);
      rr(L, y, CW, shh, 30, '#FFFFFF'); txt('خطواتي القادمة', R - 32, y + 50, 28, '#15445A', 1);
      var yy2 = y + 96;
      sl.forEach(function (lines, i) { c.beginPath(); c.arc(R - 52, yy2 - 9, 20, 0, 2 * Math.PI); c.fillStyle = '#05623C'; c.fill(); txt(String(i + 1), R - 52, yy2 - 1, 22, '#FFFFFF', 1, 'center');
        lines.forEach(function (ln, j) { txt(ln, R - 86, yy2 + j * 38, 24, '#22333A'); }); yy2 += lines.length * 38 + 14; });
      var foot = wrap('نتيجة استرشادية غير مقنّنة، وليست حكمًا نهائيًا. أرقام الخريجين من المرصد الوطني للعمل (خريجو 2023، الذكور، دون القطاع العسكري). أناقشها مع الموجّه الطلابي.', CW - 200, 20);
      foot.forEach(function (ln, i) { txt(ln, R, H - 40 - (foot.length - 1 - i) * 32, 20, '#6A787D'); });
      txt('منصة تمهيد', L, H - 40, 20, '#6A787D', 0, 'left');
    }

    function finish() {
      var fname = 'بوصلة-التخصص-' + ((info.name || 'نتيجتي').split(' ')[0]) + '.png';
      return new Promise(function (res) { cv.toBlob(function (b) { res(b); }, 'image/png'); }).then(function (blob) { preview(blob, cv.toDataURL('image/png'), fname); });
    }
    function preview(blob, url, fname) {
      var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/i.test(ua), mobile = ios || android;
      var file = null; try { file = new File([blob], fname, { type: 'image/png' }); } catch (e) {}
      var canShare = mobile && file && navigator.canShare && navigator.canShare({ files: [file] });
      var hint = ios ? (canShare ? 'اضغط «حفظ أو مشاركة» ثم اختر «حفظ الصورة».' : 'اضغط مطولًا على الصورة ثم اختر «إضافة إلى الصور».')
        : android ? 'اضغط مطولًا على الصورة ثم اختر «تنزيل الصورة»' + (canShare ? '، أو اضغط «حفظ أو مشاركة» لإرسالها لأهلك.' : '، أو اضغط «تنزيل الصورة».')
        : 'اضغط «تنزيل الصورة» لحفظها في جهازك.';
      var ov = document.createElement('div');
      ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'صورة نتيجتك');
      ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,42,54,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px 16px;direction:rtl;font-family:"Thmanyah Sans",Tahoma,sans-serif';
      var bs = 'font:inherit;font-size:16px;font-weight:700;border:0;border-radius:99px;min-height:48px;padding:0 20px;cursor:pointer';
      ov.innerHTML = '<b style="color:#fff;font-size:19px">صورة نتيجتك جاهزة</b>' +
        '<img alt="صورة نتيجتك في بوصلة التخصص" style="max-width:min(92vw,460px);max-height:58vh;border-radius:18px;box-shadow:0 12px 30px rgba(0,0,0,.35);background:#fff;-webkit-touch-callout:default">' +
        '<p style="margin:0;color:#D7E8EA;font-size:14.5px;line-height:1.8;text-align:center;max-width:460px"></p>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">' +
        (canShare ? '<button type="button" data-a="share" style="' + bs + ';background:#0DA9A6;color:#fff">حفظ أو مشاركة</button>' : '') +
        '<button type="button" data-a="dl" style="' + bs + ';background:' + (canShare ? '#fff;color:#15445A' : '#0DA9A6;color:#fff') + '">تنزيل الصورة</button>' +
        '<button type="button" data-a="x" style="' + bs + ';background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.6)">إغلاق</button></div>';
      ov.querySelector('img').src = url; ov.querySelector('p').textContent = hint;
      ov.addEventListener('click', function (e) {
        var a = e.target && e.target.getAttribute && e.target.getAttribute('data-a');
        if (a === 'share') navigator.share({ files: [file], title: 'نتيجتي في بوصلة التخصص' }).catch(function () {});
        else if (a === 'dl') dl(blob, fname);
        else if (a === 'x' || e.target === ov) ov.remove();
      });
      document.body.appendChild(ov);
    }
    function dl(blob, fname) { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = fname; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 1500); }

    var fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('700 28px "Thmanyah Sans"'), document.fonts.load('400 24px "Thmanyah Sans"')]).catch(function () {}) : Promise.resolve();
    var logoP = /الإمام محمد بن سعود/.test(info.school || '') ? new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = 'imam-logo.png'; }) : Promise.resolve(null);
    return Promise.all([fontsReady, logoP]).then(function (a) { draw(a[1]); return finish(); });
  }

  B.saveImage = saveImage;
  var css = document.createElement('style');
  css.textContent = '.rz .sv{background:#0DA9A6;color:#fff;border:0;display:flex;align-items:center;justify-content:center;gap:8px}.rz .svh{font-size:12.5px;color:#5c686d;text-align:center;margin:-4px 0 2px;line-height:1.8}';
  document.head.appendChild(css);
  function inject() {
    var fin = document.getElementById('rzfin'); if (!fin || document.getElementById('rzsave') || !last) return;
    var b = document.createElement('button'); b.className = 'btn sv'; b.id = 'rzsave'; b.type = 'button';
    b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>احفظ نتيجتي صورة';
    var h = document.createElement('p'); h.className = 'svh'; h.textContent = 'صورة واحدة تلخّص نتيجتك، تريها أسرتك وتحضرها لجلستك مع الموجّه';
    fin.parentNode.insertBefore(b, fin); fin.parentNode.insertBefore(h, fin);
    b.onclick = function () {
      if (b.disabled) return; var lbl = b.innerHTML; b.disabled = true; b.textContent = 'جارٍ تجهيز الصورة…';
      var nm = info.name; if (!nm) { var h1 = document.querySelector('.rz .dark h1'); nm = h1 ? h1.textContent.replace(/^أحسنت يا\s*/, '').replace(/!$/, '') : ''; }
      var sc = document.getElementById('school'); sc = sc ? sc.textContent : '';
      saveImage(last, { name: nm, grade: info.grade, school: sc }).catch(function () { alert('تعذّر حفظ الصورة. صوّر الشاشة بدلًا منها.'); }).then(function () { b.disabled = false; b.innerHTML = lbl; });
    };
  }
  new MutationObserver(inject).observe(document.body || document.documentElement, { childList: true, subtree: true });
})();
