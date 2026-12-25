/* Maitha Private Off-Plan Advisory — Trilingual (Emirati Arabic default, English, Spanish) */
(function () {
  const FX_USD = 3.6725;

  const PROJECTS = {
    damac: {
      id: "damac",
      nameAr: "داماك ديستريكت · DDA_9_903",
      nameEn: "DAMAC District · DDA_9_903",
      nameEs: "DAMAC District · DDA_9_903",
      price: 1976000,
      downPct: 10,
      constPct: 50,
      handPct: 40,
      feePct: 4.0,
      feeAdmin: 2540,
      feeLabelAr: "4% دائرة الأراضي + عقود (نتأكد من الإعفاء)",
      feeLabelEn: "4% DLD + Oqood/Title (verify waiver)",
      feeLabelEs: "4% DLD + Oqood/Título (confirmar exención)",
      defaultAppr: 11.2,
      defaultYield: 7.8,
      opex: 20000,
      yearsToHandover: 2.7
    },
    grounds: {
      id: "grounds",
      nameAr: "ذا جراوندز من الدار · Arden 1",
      nameEn: "The Grounds · Arden 1 (3BR TH)",
      nameEs: "The Grounds · Arden 1 (TH 3 hab.)",
      price: 2650000,
      downPct: 5,
      constPct: 55,
      handPct: 40,
      feePct: 4.0,
      feeAdmin: 4200,
      feeLabelAr: "4% دائرة الأراضي + إدارية (دبي)",
      feeLabelEn: "4% DLD + admin (Dubai)",
      feeLabelEs: "4% DLD + gastos admin. (Dubái)",
      defaultAppr: 11.5,
      defaultYield: 7.5,
      opex: 20000,
      yearsToHandover: 4.2
    }
  };

  const I18N = {
    ar: {
      pageTitle: "ميثاء — داماك ديستريكت وذا جراوندز من الدار | استشارات عقارية خاصة",
      pageDesc: "عرض عقاري خاص لميثاء في مجتمعين مسوّرين بدبي: داماك ديستريكت (شقة غرفتين DDA_9_903) وذا جراوندز من الدار (تاون هاوس المرحلة 1) مع الأفلام الرسمية وملفات PDF وحاسبة التمويل للمواطنين الإماراتيين.",
      brandTitle: "ميثاء · للاستشارات",
      brandSub: "استشارات عقارية خاصة · ميثاء",
      drawerTitle: "القائمة والإعدادات",
      navOverview: "الخيارين المختارين",
      navVideos: "الأفلام الرسمية وملفات PDF",
      navMatrix: "المقارنة المباشرة",
      navSim: "محاكي العوائد والتدفق النقدي",
      navMortgage: "حاسبة تمويل المواطنين",
      navTrend: "نمو داماك هيلز الفعلي",
      navGallery: "الصور والمخططات",
      navAudit: "ملاحظاتنا قبل الحجز",
      lblLang: "اللغة",
      lblCurr: "العملة",
      lblTheme: "المظهر",
      lblLight: "فاتح",
      lblDark: "داكن",
      eyebrow: "عرض خاص على الخارطة · مجتمعات مسوّرة فاخرة · دبي",
      heroTitle: "خيارين مميّزين لميثاء في مجتمعات مسوّرة بدبي",
      heroSub: "داماك ديستريكت (شقة غرفتين جاهزة للحجز المباشر) ويّا ذا جراوندز من الدار (تاون هاوس المرحلة الأولى عند محطة الخط الأزرق لمترو دبي) — مع الأفلام الرسمية وملفات PDF وحاسبة التمويل للمواطنين.",
      chip1: "داماك ديستريكت · غرفتان (1.976 مليون)",
      chip2: "ذا جراوندز · تاون هاوس (من 2.65 مليون)",
      chip3: "دفعة أولى 5%–10% · خطط 60/40",
      chip4: "فيديوهات وملفات PDF رسمية مرفقة",
      ctaPrimary: "استعرض الخيارين",
      ctaSecondary: "شاهد الأفلام الرسمية",
      kpi1L: "قيمة تسليم داماك ديستريكت",
      kpi1N: "+656 ألف ربح متوقع (أغسطس 2029)",
      kpi2L: "قيمة تسليم ذا جراوندز",
      kpi2N: "+1.54 مليون ربح متوقع (الربع 1 2031)",
      kpi3L: "الحجز يبدأ من 5% بس",
      kpi3N: "ذا جراوندز · الدار + دبي القابضة",
      kpi4L: "صافي الدخل الشهري المتوقع",
      kpi4N: "يصل إلى +9 آلاف شهريًا بعد القسط",
      optKicker: "اختيار خاص مزدوج",
      optTitle: "داماك ديستريكت وذا جراوندز من الدار",
      optDesc: "مجتمعين مسوّرين من الفئة الأولى في دبي يكمّلون بعض: شقة غرفتين بتسليم أسرع ودخل إيجاري قريب (أغسطس 2029)، وتاون هاوس في المرحلة الأولى لمجمع رئيسي بجانب محطة الخط الأزرق لمترو دبي (2031).",
      damacBadge: "★ عرض مباشر جاهز · غرفتان · دبي",
      damacHandoverPill: "أغسطس 2029",
      damacMetaDev: "داماك · داماك هيلز",
      damacStatusPill: "● عرض مباشر 21 ديسمبر",
      damacCardTitle: "داماك ديستريكت · DDA_9_903",
      damacMini1: "قيمة التسليم (+33.2%)",
      damacMini2: "10% · خطة مرنة",
      damacMini3: "موثوقية المطور",
      accPlan: "خطة الدفع وجدول الأقساط",
      accData: "نمو السوق والمميّزات",
      damacPlanBody: "<div>• <strong>الحجز الأولي:</strong> 9% (177,840 درهم) · <strong>الشهر 1:</strong> 10% (197,600 درهم) · <strong>الشهر 3:</strong> 5% (98,800 درهم)</div><div>• <strong>أقساط شهرية خفيفة:</strong> 0.25%/شهر (4,940 درهم/شهريًا) · <strong>الشهر 12:</strong> 11% (217,360 درهم)</div><div>• <strong>الشهر 18:</strong> 6.5% (128,440 درهم) · <strong>الشهر 30:</strong> 5.5% (108,680 درهم)</div><div>• <strong>عند التسليم (31 أغسطس 2029):</strong> 40% (790,400 درهم) · رسوم التسجيل وعقود بالعرض: 81,580 درهم.</div>",
      damacDataBody: "<div>• <strong>شقة غرفتين 1,133.55 قدم²</strong> بإطلالة على المجمع وموقف سيارة خاص (برج A، وحدة DDA/9/903).</div><div>• <strong>سجل داماك هيلز الفعلي بدائرة الأراضي:</strong> من 1,224 (2023) إلى 1,681 (2026) — نمو <strong>+37.3% (+11.2% سنويًا)</strong>.</div><div>• <strong>الدخل الإيجاري المتوقع:</strong> عائد إجمالي 7.8% · صافي <strong>+6,784 درهم/شهريًا</strong> بعد قسط التمويل.</div>",
      groundsBadge: "★ إطلاق المرحلة 1 · الدار + دبي القابضة",
      groundsHandoverPill: "الربع 1 2031",
      groundsMetaDev: "الدار + دبي القابضة",
      groundsStatusPill: "● المرحلة 1 · Arden 1",
      groundsCardTitle: "ذا جراوندز من الدار · Arden 1",
      groundsPriceSub: "من تاون هاوس 3–4 غرف",
      groundsMini1: "قيمة التسليم (+58.0%)",
      groundsMini2: "دفعة 5% (PP1)",
      groundsMini3: "قيمة الحجز",
      accPlanGrounds: "خطة الدفع وجدول الأقساط (Arden 1 · PP1)",
      accDataGrounds: "المجمع الرئيسي ومحفّز المترو",
      groundsPlanBody: "<div>• <strong>عند الحجز:</strong> 5% (132,500 درهم) · <strong>20 يونيو 2027:</strong> 10% · <strong>20 ديسمبر 2027:</strong> 15%</div><div>• <strong>20 يونيو 2028:</strong> 5% · <strong>20 ديسمبر 2028:</strong> 5% · <strong>20 يونيو 2029:</strong> 5%</div><div>• <strong>20 ديسمبر 2029:</strong> 10% · <strong>20 يونيو 2030:</strong> 5%</div><div>• <strong>عند التسليم (الربع 1 2031):</strong> 40% (1,060,000 درهم) · رسوم دائرة الأراضي 4% منفصلة (~106 ألف درهم).</div>",
      groundsDataBody: "<div>• <strong>مجمع رئيسي قريب من 4 مليون م²</strong> · قيمة تطوير ~34 مليار درهم · <strong>1,081</strong> وحدة في المرحلة الأولى.</div><div>• <strong>محطة مخطّطة للخط الأزرق لمترو دبي</strong> على طرف المجمع مباشرة.</div><div>• <strong>29 كم</strong> مسارات جري ودراجات، <strong>Life Club</strong>، <strong>Vital House</strong>، <strong>71,000 م²</strong> مكاتب فئة A، 5 دقايق من واحة السيليكون ومدينة دبي الأكاديمية.</div><div>• <strong>الدخل الإيجاري المتوقع:</strong> عائد إجمالي 7.5% · صافي <strong>+9,004 درهم/شهريًا</strong> بعد قسط التمويل.</div>",
      btnReserve: "احسب التدفق النقدي",
      btnPdf: "ملف PDF الرسمي",
      vidKicker: "الوسائط والملفات الرسمية من المطورين",
      vidTitle: "الأفلام الرسمية وعروض PDF المعتمدة",
      vidDesc: "شوف الأفلام الرسمية للمشروعين وحمّل المستندات الأصلية من المطور مباشرة.",
      vid1Title: "داماك ديستريكت — الفيلم الرسمي",
      vid1Sub: "داماك العقارية · داماك هيلز، دبي",
      vid1Btn: "📄 تحميل عرض الوحدة PDF (DDA_9_903)",
      vid2Title: "ذا جراوندز من الدار — الفيلم الرسمي",
      vid2Sub: "الدار + دبي القابضة · المرحلة 1 (Arden 1)",
      vid2Btn: "📄 تحميل الكتيب الرسمي PDF",
      vid2SchedBtn: "🗓 جدول دفعات Arden 1",
      matrixKicker: "مقارنة واضحة جنب بعض",
      matrixTitle: "داماك ديستريكت مقابل ذا جراوندز من الدار",
      matrixDesc: "قارن بين مبلغ البداية وموعد التسليم ومحفّزات النمو المتوقعة. تقدر تبدّل العملة من القائمة.",
      thMetric: "المعيار",
      thDamac: "داماك ديستريكت · DDA_9_903",
      thGrounds: "ذا جراوندز من الدار · Arden 1",
      mRow1L: "المطور",
      mRow1D: "داماك العقارية (91.3% موثوقية)",
      mRow1G: "الدار + دبي القابضة (الفئة الأولى)",
      mRow2L: "نوع العقار",
      mRow2D: "شقة غرفتين (~1,134 قدم²)",
      mRow2G: "تاون هاوس / فيلا 3–4 غرف",
      mRow3L: "حجم المجمع",
      mRow3D: "مجمع جولف جاهز ومعروف (داماك هيلز)",
      mRow3G: "~4 مليون م² · ~34 مليار درهم · المرحلة 1",
      mRow4L: "سعر الشراء",
      lblFrom: "ابتداءً من",
      mRow5L: "الدفعة الأولى",
      mRow6L: "خطة الدفع",
      mRow6D: "60/40 مرنة (أقساط شهرية 0.25%)",
      mRow6G: "60/40 PP1 (دفعات نصف سنوية)",
      mRow7L: "موعد التسليم",
      mRow7D: "أغسطس 2029 (إيجار أسرع)",
      mRow7G: "الربع 1 2031 (المرحلة الأولى)",
      mRow8L: "المحفّز الأساسي للنمو",
      mRow8D: "سجل +37.3% فعلي (معروض محدود)",
      mRow8G: "محطة الخط الأزرق لمترو دبي",
      mRow9L: "القيمة المتوقعة عند التسليم",
      mRow10L: "الربح الرأسمالي المتوقع",
      mRow11L: "صافي التدفق الشهري*",
      lblPerMo: "/شهريًا",
      simKicker: "محاكي العوائد المالية",
      simTitle: "دفعة اليوم · الإنشاء · قيمة التسليم · صافي الإيجار بعد القسط",
      simDesc: "محمّل تلقائيًا بمعدلات النمو والإيجار المتوقعة لكل مجمع ويّا تمويل المواطنين لمدة 25 سنة بفائدة 4.5%. حرّك المؤشرات على راحتك لتشوف أي سيناريو تبيه.",
      simTabDamac: "داماك ديستريكت · DDA_9_903",
      simTabGrounds: "ذا جراوندز · Arden 1",
      lblAppr: "معدل النمو السنوي المتوقع",
      lblYield: "العائد الإيجاري السنوي الإجمالي",
      lblRate: "نسبة التمويل البنكي (25 سنة)",
      lblCashDown: "دفعة اليوم (بدون الرسوم)",
      lblCashConst: "أثناء الإنشاء",
      lblCashHand: "رصيد التسليم",
      lblFees: "رسوم التسجيل التقديرية (منفصلة)",
      lblHandVal: "القيمة المتوقعة عند التسليم",
      lblCapGain: "الربح الرأسمالي المتوقع",
      lblMtgMo: "القسط الشهري للبنك (25 سنة)",
      lblNetMo: "صافي التدفق الشهري المتوقع",
      lblCompare: "مقارنة القيمة المتوقعة عند التسليم",
      mtgKicker: "مكتب تمويل المواطنين الإماراتيين",
      mtgTitle: "حاسبة التمويل العقاري للإماراتيين (حتى 85%)",
      mtgDesc: "مخصّصة للمواطنين بأهلية بنكية مضمونة: احسبي تمويل رصيد التسليم 40% أو حتى 85% من قيمة العقار بنظام إسلامي (مرابحة/إجارة) أو تقليدي، وشوفي كيف الإيجار يغطّي القسط ويزيد.",
      mtgTypeIslamic: "تمويل إسلامي (مرابحة / إجارة)",
      mtgTypeConv: "تقليدي ثابت",
      mtgPreset40: "40% رصيد التسليم",
      mtgPreset65: "65% رافعة تمويلية",
      mtgPreset85: "85% الحد الأعلى للمواطنين",
      mtgLblLtv: "نسبة التمويل البنكي (LTV %)",
      mtgLblRate: "معدل الربح / الفائدة السنوي",
      mtgLblYears: "مدة التمويل",
      mtgTabDamacInit: "داماك ديستريكت · 1,976,000 درهم",
      mtgTabGroundsInit: "ذا جراوندز · 2,650,000 درهم",
      mtgYearsInit: "25 سنة",
      mtgUaeNote: "ميزة المواطنين الإماراتيين: تمويل حتى 85% (≤ 5 مليون درهم) · مدة لين 25 سنة · سقف الاستقطاع 50% · متاح لدى ADIB / DIB / FAB الإسلامي / ENBD",
      mtgOutLoan: "مبلغ التمويل",
      mtgOutPay: "القسط الشهري للبنك",
      mtgOutRent: "الإيجار الشهري المتوقع (صافي المصاريف)",
      mtgOutSurplus: "الفائض الشهري بعد القسط",
      mtgOutCov: "تغطية الإيجار للقسط",
      mtgOutSalary: "الحد الأدنى للراتب (50% استقطاع)",
      mtgOutPrin: "أصل التمويل",
      mtgOutInt: "إجمالي الربح / الفائدة",
      mtgOutTotal: "إجمالي السداد",
      mtgOutRegFee: "رسوم تسجيل الرهن (0.25% + 290 درهم) والتقييم التقديري",
      trendKicker: "مؤشر الصفقات الفعلي (2023–2026)",
      trendTitle: "متوسط سعر القدم² في داماك هيلز (2023–2026)",
      trendDesc: "المجتمعات المسوّرة المعروفة تحقّق نمو مستمر وثابت: ارتفعت داماك هيلز +37.3% (~11.2% سنويًا) مع معروض محدود للفترة 2027–2029.",
      trendLegend: "داماك هيلز: 1,224 → 1,394 → 1,486 → 1,681 درهم/قدم² (+37.3% · 11.2% سنويًا)",
      galKicker: "جولة بصرية ومخططات",
      galTitle: "التصاميم، جداول الدفع ومخططات الوحدات",
      galDesc: "اضغط على أي صورة أو جدول دفع أو مخطط رسمي عسب تشوفه بحجم كامل.",
      galCap1: "داماك ديستريكت · واجهة برج A",
      galCap2: "داماك ديستريكت · إطلالة الجولف وقت الغروب",
      galCap3: "داماك ديستريكت · طابع الصالة الداخلية",
      galCap4: "ذا جراوندز · نادي Life Club وأفق دبي",
      galCap5: "ذا جراوندز · المجمع الرئيسي وقت المساء",
      galCap6: "ذا جراوندز · مسارات العافية والحياة",
      galCap7: "داماك ديستريكت · مخطط غرفتين A4",
      galCap8: "ذا جراوندز · جدول دفعات Arden 1",
      audKicker: "رؤية وملاحظات استشارية",
      audTitle: "أهم الملاحظات والخطوات الذكية قبل الحجز",
      audSum1: "ليش هالخيارين يكمّلون بعض بشكل ممتاز؟",
      audBody1: "<div>• <strong>داماك ديستريكت (أغسطس 2029 · غرفتان):</strong> وحدة مباشرة جاهزة للحجز (<code>DDA_9_903</code>) داخل مجمع جولف معروف ومستقر، بميزانية أخف (1.976 مليون درهم) وتسليم أسرع يعطيج دخل إيجاري قريب.</div><div>• <strong>ذا جراوندز من الدار (الربع 1 2031 · تاون هاوس المرحلة 1):</strong> فرصة نادرة للدخول في المرحلة الأولى بمجمع ضخم (~4 مليون م²) للدار ودبي القابضة مع محطة مخطّطة للخط الأزرق لمترو دبي على طرفه، وبحجز أولي <strong>5% بس</strong>.</div><div>• <strong>استراتيجية متوازنة:</strong> الخيارين يجمعون بين عائد إيجاري مستقر في 2029 ونمو رأسمالي قوي لفيلا/تاون هاوس في 2031 داخل أقوى مجتمعات دبي المسوّرة.</div>",
      audSum2: "3 نقاط سريعة نتأكد منها قبل التوقيع",
      audBody2: "<div>• <strong>1. إعفاء رسوم الأراضي في داماك ديستريكت:</strong> نراجع ويّا المطور إذا فيه إعفاء ترويجي على رسوم 4% (79,040 درهم) مقارنة بالبند المذكور في ملف العرض (<code>81,580 درهم</code> إجمالي الرسوم).</div><div>• <strong>2. اختيار وحدة تاون هاوس في ذا جراوندز:</strong> نطلب كشف وحدة 3 غرف مباشرة (<em>صف واحد أو زاوية / corner</em>) تحت سقف 3.0 مليون درهم مع تأكيد المساحات الفعلية.</div><div>• <strong>3. ترتيب السيولة لسنة 2027 (Arden 1):</strong> دفعة الحجز (5%) + يونيو 2027 (10%) + ديسمبر 2027 (15%) تساوي <strong>30% خلال سنة تقريبًا</strong> (~795 ألف درهم على سعر 2.65 مليون)، وعقبها تهدى الدفعات لـ 5% كل 6 شهور لين 2030.</div>",
      footerNote: "ملف مُعدّ خصيصًا لميثاء · داماك ديستريكت (DDA_9_903) وذا جراوندز من الدار (Arden 1) · المستندات الرسمية مرفقة فوق. *صافي التدفق محسوب على إيجار البداية ويّا تمويل المواطنين 25 سنة بفائدة 4.5%."
    },
    en: {
      pageTitle: "Maitha — DAMAC District & The Grounds by Aldar | Private Advisory",
      pageDesc: "Curated Dubai gated-community off-plan portfolio for Maitha: DAMAC District (DDA_9_903, 2BR) and The Grounds by Aldar (Arden 1, Phase 1 Townhouses) with official films, PDFs, and Emirati mortgage calculator.",
      brandTitle: "MAITHA · ADVISORY",
      brandSub: "Private Advisory · Maitha",
      drawerTitle: "Navigation & Controls",
      navOverview: "2 Curated Selections",
      navVideos: "Official Films & PDFs",
      navMatrix: "Side-by-Side Comparison",
      navSim: "Cashflow & Return Sim",
      navMortgage: "Emirati Mortgage Calculator",
      navTrend: "DAMAC Hills DLD Trend",
      navGallery: "Gallery & Floor Plans",
      navAudit: "Advisory Observations",
      lblLang: "Language",
      lblCurr: "Currency",
      lblTheme: "Theme",
      lblLight: "Light",
      lblDark: "Dark",
      eyebrow: "Private Off-Plan Portfolio · Tier-1 Gated Communities · Dubai",
      heroTitle: "Two Gated-Community Off-Plan Selections for Maitha",
      heroSub: "DAMAC District (2BR Apartment, live offer) paired with The Grounds by Aldar (Phase 1 Townhouses, Dubai Metro Blue Line catalyst) — complete with official films, downloadable PDFs, and Emirati mortgage modeling.",
      chip1: "DAMAC District · 2BR (AED 1.976M)",
      chip2: "The Grounds · 3BR TH (From 2.65M)",
      chip3: "5%–10% Entry · 60/40 Plans",
      chip4: "Official Videos & PDFs Included",
      ctaPrimary: "Explore Both Offers",
      ctaSecondary: "Watch Official Films",
      kpi1L: "DAMAC District Handover Value",
      kpi1N: "+AED 656K Projected Gain (Aug 2029)",
      kpi2L: "The Grounds Handover Value",
      kpi2N: "+AED 1.54M Projected Gain (Q1 2031)",
      kpi3L: "Entry From Just 5%",
      kpi3N: "The Grounds · Aldar + Dubai Holding",
      kpi4L: "Projected Monthly Cashflow",
      kpi4N: "Up to +AED 9K/mo post-mortgage",
      optKicker: "Curated Dual-Asset Selection",
      optTitle: "DAMAC District & The Grounds by Aldar",
      optDesc: "Two complementary Tier-1 gated communities in Dubai: one immediate 2BR apartment with faster handover (Aug 2029), and one Phase 1 townhouse master community anchored by the planned Dubai Metro Blue Line (Q1 2031).",
      damacBadge: "★ Live Unit Offer · 2BR · Dubai",
      damacHandoverPill: "Aug 2029",
      damacMetaDev: "DAMAC · DAMAC Hills",
      damacStatusPill: "● Live Offer 21 Dec",
      damacCardTitle: "DAMAC District · DDA_9_903",
      damacMini1: "Handover Value (+33.2%)",
      damacMini2: "10% M1 · Step Plan",
      damacMini3: "Dev Reliability",
      accPlan: "Payment Plan & Schedule",
      accData: "Market Growth & Highlights",
      damacPlanBody: "<div>• <strong>Deposit:</strong> 9% (AED 177,840) · <strong>M1:</strong> 10% (AED 197,600) · <strong>M3:</strong> 5% (AED 98,800)</div><div>• <strong>Step Payments:</strong> 0.25%/mo (AED 4,940/mo) · <strong>M12:</strong> 11% (AED 217,360)</div><div>• <strong>M18:</strong> 6.5% (AED 128,440) · <strong>M30:</strong> 5.5% (AED 108,680)</div><div>• <strong>Handover (31 Aug 2029):</strong> 40% (AED 790,400) · DLD/Oqood PDF: AED 81,580.</div>",
      damacDataBody: "<div>• <strong>1,133.55 sqft 2BR</strong> with Community view &amp; 1 parking (Tower A, Unit DDA/9/903).</div><div>• <strong>DAMAC Hills DLD track record:</strong> AED 1,224 (2023) → AED 1,681 (2026) — <strong>+37.3% (+11.2% CAGR)</strong>.</div><div>• <strong>Projected rental income:</strong> 7.8% gross yield · <strong>+AED 6,784/mo</strong> net post-mortgage (entry base).</div>",
      groundsBadge: "★ Phase 1 Launch · Aldar + Dubai Holding",
      groundsHandoverPill: "Q1 2031",
      groundsMetaDev: "Aldar + Dubai Holding",
      groundsStatusPill: "● Phase 1 · Arden 1",
      groundsCardTitle: "The Grounds by Aldar · Arden 1",
      groundsPriceSub: "From 3–4BR TH",
      groundsMini1: "Handover Value (+58.0%)",
      groundsMini2: "5% Down (PP1)",
      groundsMini3: "Booking Entry",
      accPlanGrounds: "Payment Plan & Schedule (Arden 1 · PP1)",
      accDataGrounds: "Master Community & Metro Catalyst",
      groundsPlanBody: "<div>• <strong>Booking:</strong> 5% (AED 132,500) · <strong>20 Jun 2027:</strong> 10% · <strong>20 Dec 2027:</strong> 15%</div><div>• <strong>20 Jun 2028:</strong> 5% · <strong>20 Dec 2028:</strong> 5% · <strong>20 Jun 2029:</strong> 5%</div><div>• <strong>20 Dec 2029:</strong> 10% · <strong>20 Jun 2030:</strong> 5%</div><div>• <strong>Handover (Q1 2031):</strong> 40% (AED 1,060,000) · DLD 4% separate (~AED 106K).</div>",
      groundsDataBody: "<div>• <strong>~4M sqm master community</strong> · ~AED 34B GDV · <strong>1,081</strong> Phase 1 residences.</div><div>• <strong>Planned Dubai Metro Blue Line station</strong> directly along the community edge.</div><div>• <strong>29 km</strong> restorative/night trails, <strong>Life Club</strong>, <strong>Vital House</strong>, <strong>71,000 sqm</strong> Grade A offices, 5 min Silicon Oasis &amp; Academic City.</div><div>• <strong>Projected rental income:</strong> 7.5% gross yield · <strong>+AED 9,004/mo</strong> net post-mortgage (entry base).</div>",
      btnReserve: "Inspect Cashflow",
      btnPdf: "Official PDF",
      vidKicker: "Official Developer Media & Documentation",
      vidTitle: "Launch Films & Official PDF Offers",
      vidDesc: "Watch the official community films and download the verified developer documents directly.",
      vid1Title: "DAMAC District — Official Launch Film",
      vid1Sub: "DAMAC Properties · DAMAC Hills, Dubai",
      vid1Btn: "📄 Download Unit Offer PDF (DDA_9_903)",
      vid2Title: "The Grounds by Aldar — Official Launch Film",
      vid2Sub: "Aldar + Dubai Holding · Phase 1 (Arden 1)",
      vid2Btn: "📄 Download Factsheet PDF",
      vid2SchedBtn: "🗓 Arden 1 Schedule",
      matrixKicker: "Side-by-Side Comparison",
      matrixTitle: "DAMAC District vs The Grounds by Aldar",
      matrixDesc: "Compare entry liquidity, handover timeline, community catalysts, and projected equity growth. Switch AED / USD in the menu.",
      thMetric: "Metric",
      thDamac: "DAMAC District · DDA_9_903",
      thGrounds: "The Grounds by Aldar · Arden 1",
      mRow1L: "Developer",
      mRow1D: "DAMAC Properties (91.3% reliability)",
      mRow1G: "Aldar + Dubai Holding (Tier-1)",
      mRow2L: "Asset Type",
      mRow2D: "2BR Apartment (~1,134 sqft)",
      mRow2G: "3–4BR Townhouse / Villa",
      mRow3L: "Community Scale",
      mRow3D: "Established DAMAC Hills golf community",
      mRow3G: "~4M sqm · ~AED 34B GDV · Phase 1",
      mRow4L: "Entry Price",
      lblFrom: "From",
      mRow5L: "Down Payment",
      mRow6L: "Construction Plan",
      mRow6D: "60/40 Step Plan (0.25%/mo steps)",
      mRow6G: "60/40 PP1 (semi-annual milestones)",
      mRow7L: "Handover",
      mRow7D: "Aug 2029 (faster rental start)",
      mRow7G: "Q1 2031 (Phase 1 launch horizon)",
      mRow8L: "Key Growth Catalyst",
      mRow8D: "+37.3% DLD track record (low supply)",
      mRow8G: "Planned Dubai Metro Blue Line station",
      mRow9L: "Projected Handover Value",
      mRow10L: "Projected Capital Gain",
      mRow11L: "Projected Net Monthly CF*",
      lblPerMo: "/mo",
      simKicker: "4-Pillar Financial Simulator",
      simTitle: "Today's Cash · Build · Handover Equity · Post-Mortgage Cashflow",
      simDesc: "Pre-loaded with each community's projected growth and rental performance, paired with 25-year Emirati mortgage modeling at 4.5%. Adjust sliders freely to explore custom figures.",
      simTabDamac: "DAMAC District · DDA_9_903",
      simTabGrounds: "The Grounds · Arden 1 (3BR TH)",
      lblAppr: "Annual Growth Rate",
      lblYield: "Gross Annual Rental Yield",
      lblRate: "Mortgage Interest Rate (25 yrs)",
      lblCashDown: "Down Today (Excl. Fees)",
      lblCashConst: "During Construction",
      lblCashHand: "Handover Balance",
      lblFees: "Est. Acquisition Fees (Separate)",
      lblHandVal: "Projected Handover Value",
      lblCapGain: "Projected Capital Gain",
      lblMtgMo: "Monthly Mortgage (25y)",
      lblNetMo: "Projected Net Monthly CF",
      lblCompare: "Projected Handover Value Comparison",
      mtgKicker: "UAE National Financing Desk",
      mtgTitle: "Emirati Mortgage Simulator (Up to 85% LTV)",
      mtgDesc: "Tailored for UAE Nationals with assured bank eligibility: model 40% handover financing or up to 85% LTV equity leverage, Islamic (Murabaha/Ijara) or conventional rates, and see how rental income covers the monthly installment.",
      mtgTypeIslamic: "Islamic (Murabaha / Ijara)",
      mtgTypeConv: "Conventional Fixed",
      mtgPreset40: "40% Handover Balance",
      mtgPreset65: "65% Equity Leverage",
      mtgPreset85: "85% Max Emirati LTV",
      mtgLblLtv: "Loan-to-Value (LTV %)",
      mtgLblRate: "Annual Profit / Interest Rate",
      mtgLblYears: "Loan Tenure",
      mtgTabDamacInit: "DAMAC District · AED 1,976,000",
      mtgTabGroundsInit: "The Grounds · AED 2,650,000",
      mtgYearsInit: "25 yrs",
      mtgUaeNote: "UAE National Priority: Up to 85% LTV (≤ AED 5M) · Max 25-year tenure · 50% Central Bank DBR cap · ADIB / DIB / FAB Islamic / ENBD eligible",
      mtgOutLoan: "Financed Loan Amount",
      mtgOutPay: "Monthly Bank Installment",
      mtgOutRent: "Projected Monthly Rent (Net Opex)",
      mtgOutSurplus: "Net Monthly Surplus After Bank",
      mtgOutCov: "Rent-to-Mortgage Coverage",
      mtgOutSalary: "Min. Salary Guide (50% DBR)",
      mtgOutPrin: "Principal",
      mtgOutInt: "Total Profit / Interest",
      mtgOutTotal: "Total Repaid",
      mtgOutRegFee: "Est. DLD Mortgage Reg. (0.25% + AED 290) & Valuation",
      trendKicker: "Real DLD Historical Benchmark (2023–2026)",
      trendTitle: "DAMAC Hills Median AED/sqft (2023–2026)",
      trendDesc: "Established gated communities deliver steady compounding: DAMAC Hills climbed +37.3% (~11.2% CAGR) with low 2027–2029 oversupply risk — supporting both selections.",
      trendLegend: "DAMAC Hills: 1,224 → 1,394 → 1,486 → 1,681 AED/sqft (+37.3% · 11.2% CAGR)",
      galKicker: "Visual Due Diligence",
      galTitle: "Architecture, Schedules & Floor Plans",
      galDesc: "Tap any visual, payment schedule, or official 2BR layout to inspect full resolution.",
      galCap1: "DAMAC District · Tower A Exterior",
      galCap2: "DAMAC District · Golf Sunset Terrace",
      galCap3: "DAMAC District · 2BR Interior Aesthetic",
      galCap4: "The Grounds · Life Club & Skyline",
      galCap5: "The Grounds · Master Community Dusk",
      galCap6: "The Grounds · Vitality Wellness Trails",
      galCap7: "DAMAC District · 2BR Plan Type A4",
      galCap8: "The Grounds · Arden 1 Payment Plan",
      audKicker: "Strategic Advisory Notes",
      audTitle: "Key Observations & Next Steps Before Reservation",
      audSum1: "Why These Two Selections Pair Seamlessly",
      audBody1: "<div>• <strong>DAMAC District (Aug 2029 · 2BR):</strong> Immediate live unit (<code>DDA_9_903</code>) inside an established golf master community, lower ticket (AED 1.976M), and earlier handover for rental cashflow.</div><div>• <strong>The Grounds by Aldar (Q1 2031 · Phase 1 TH):</strong> Rare Phase 1 entry into a nearly 4M sqm Aldar + Dubai Holding master community with a planned <strong>Dubai Metro Blue Line</strong> station directly at its edge and just <strong>5% booking entry</strong>.</div><div>• <strong>Balanced Strategy:</strong> Together they cover both horizons — steady 2029 rental yield + flagship 2031 townhouse capital growth inside Dubai's strongest gated-community corridors.</div>",
      audSum2: "3 Quick Pre-Booking Verifications",
      audBody2: "<div>• <strong>1. DAMAC District DLD Waiver:</strong> Confirm whether the 4% DLD fee (AED 79,040) has a promotional waiver versus the PDF line item (<code>AED 81,580</code> total fees).</div><div>• <strong>2. The Grounds 3BR Exact Unit Sheet:</strong> Confirm exact plot/BUA and reserve a <em>single-row or corner</em> 3BR townhouse ≤ AED 3.0M from Aldar's live release.</div><div>• <strong>3. 2027 Cashflow Planning (Arden 1):</strong> Note that Booking (5%) + Jun-27 (10%) + Dec-27 (15%) equals <strong>30% within ~12 months</strong> (~AED 795K on AED 2.65M) before tapering down to 5% semi-annual steps through 2030.</div>",
      footerNote: "Prepared exclusively for Maitha · DAMAC District (DDA_9_903) & The Grounds by Aldar (Arden 1) · Official documents linked above. *Projected cashflow modeled on entry rent, 25y Emirati mortgage at 4.5%."
    },
    es: {
      pageTitle: "Maitha — DAMAC District y The Grounds by Aldar | Asesoría Privada",
      pageDesc: "Portafolio privado en comunidades cerradas de Dubái para Maitha: DAMAC District (2 hab. DDA_9_903) y The Grounds by Aldar (Arden 1, Fase 1) con videos oficiales, PDFs y simulador de hipoteca emiratí.",
      brandTitle: "MAITHA · ASESORÍA",
      brandSub: "Asesoría Privada · Maitha",
      drawerTitle: "Navegación y Controles",
      navOverview: "2 Selecciones Curadas",
      navVideos: "Videos Oficiales y PDFs",
      navMatrix: "Comparativa Directa",
      navSim: "Simulador de Flujo y Retorno",
      navMortgage: "Calculadora Hipoteca Emiratí",
      navTrend: "Tendencia DLD DAMAC Hills",
      navGallery: "Galería y Planos",
      navAudit: "Observaciones Previas",
      lblLang: "Idioma",
      lblCurr: "Moneda",
      lblTheme: "Tema",
      lblLight: "Claro",
      lblDark: "Oscuro",
      eyebrow: "Portafolio Privado Sobre Plano · Comunidades Cerradas · Dubái",
      heroTitle: "Dos Selecciones en Comunidades Cerradas para Maitha",
      heroSub: "DAMAC District (apartamento 2 hab., oferta en vivo) junto a The Grounds by Aldar (townhouses Fase 1 con estación planificada de Metro Línea Azul) — con videos oficiales, PDFs descargables y simulador hipotecario emiratí.",
      chip1: "DAMAC District · 2 hab. (AED 1.976M)",
      chip2: "The Grounds · TH 3 hab. (Desde 2.65M)",
      chip3: "Entrada 5%–10% · Planes 60/40",
      chip4: "Videos y PDFs Oficiales Incluidos",
      ctaPrimary: "Explorar Ambas Ofertas",
      ctaSecondary: "Ver Videos Oficiales",
      kpi1L: "Valor Entrega DAMAC District",
      kpi1N: "+AED 656K ganancia proyectada (ago 2029)",
      kpi2L: "Valor Entrega The Grounds",
      kpi2N: "+AED 1.54M ganancia proyectada (Q1 2031)",
      kpi3L: "Entrada Desde Solo 5%",
      kpi3N: "The Grounds · Aldar + Dubai Holding",
      kpi4L: "Flujo Neto Mensual Proyectado",
      kpi4N: "Hasta +AED 9K/mes tras hipoteca",
      optKicker: "Selección Dual Curada",
      optTitle: "DAMAC District y The Grounds by Aldar",
      optDesc: "Dos comunidades cerradas Tier-1 en Dubái que se complementan: un apartamento 2 hab. con entrega más rápida (ago 2029), y una master community Fase 1 junto a la futura Línea Azul del Metro de Dubái (Q1 2031).",
      damacBadge: "★ Oferta Directa · 2 hab. · Dubái",
      damacHandoverPill: "Ago 2029",
      damacMetaDev: "DAMAC · DAMAC Hills",
      damacStatusPill: "● Oferta en vivo 21 dic",
      damacCardTitle: "DAMAC District · DDA_9_903",
      damacMini1: "Valor Entrega (+33.2%)",
      damacMini2: "10% M1 · Cuotas",
      damacMini3: "Fiabilidad",
      accPlan: "Plan de Pagos y Cronograma",
      accData: "Crecimiento y Datos Clave",
      damacPlanBody: "<div>• <strong>Depósito:</strong> 9% (AED 177,840) · <strong>M1:</strong> 10% (AED 197,600) · <strong>M3:</strong> 5% (AED 98,800)</div><div>• <strong>Cuotas mensuales:</strong> 0.25%/mes (AED 4,940/mes) · <strong>M12:</strong> 11% (AED 217,360)</div><div>• <strong>M18:</strong> 6.5% (AED 128,440) · <strong>M30:</strong> 5.5% (AED 108,680)</div><div>• <strong>Entrega (31 ago 2029):</strong> 40% (AED 790,400) · Cargos DLD/Oqood PDF: AED 81,580.</div>",
      damacDataBody: "<div>• <strong>1,133.55 sqft · 2 hab.</strong> con vista a comunidad y 1 estacionamiento (Torre A, unidad DDA/9/903).</div><div>• <strong>Historial real DLD DAMAC Hills:</strong> AED 1,224 (2023) → AED 1,681 (2026) — <strong>+37.3% (+11.2% anual)</strong>.</div><div>• <strong>Renta proyectada:</strong> 7.8% bruto · <strong>+AED 6,784/mes</strong> neto tras hipoteca (base de entrada).</div>",
      groundsBadge: "★ Lanzamiento Fase 1 · Aldar + Dubai Holding",
      groundsHandoverPill: "Q1 2031",
      groundsMetaDev: "Aldar + Dubai Holding",
      groundsStatusPill: "● Fase 1 · Arden 1",
      groundsCardTitle: "The Grounds by Aldar · Arden 1",
      groundsPriceSub: "Desde TH 3–4 hab.",
      groundsMini1: "Valor Entrega (+58.0%)",
      groundsMini2: "5% Inicial (PP1)",
      groundsMini3: "Reserva",
      accPlanGrounds: "Plan de Pagos y Cronograma (Arden 1 · PP1)",
      accDataGrounds: "Master Community y Catalizador Metro",
      groundsPlanBody: "<div>• <strong>Reserva:</strong> 5% (AED 132,500) · <strong>20 jun 2027:</strong> 10% · <strong>20 dic 2027:</strong> 15%</div><div>• <strong>20 jun 2028:</strong> 5% · <strong>20 dic 2028:</strong> 5% · <strong>20 jun 2029:</strong> 5%</div><div>• <strong>20 dic 2029:</strong> 10% · <strong>20 jun 2030:</strong> 5%</div><div>• <strong>Entrega (Q1 2031):</strong> 40% (AED 1,060,000) · DLD 4% aparte (~AED 106K).</div>",
      groundsDataBody: "<div>• <strong>Master community ~4M m²</strong> · ~AED 34B GDV · <strong>1,081</strong> residencias en Fase 1.</div><div>• <strong>Estación planificada del Metro Línea Azul</strong> justo en el borde del proyecto.</div><div>• <strong>29 km</strong> de senderos, <strong>Life Club</strong>, <strong>Vital House</strong>, <strong>71,000 m²</strong> oficinas Grado A, 5 min de Silicon Oasis y Academic City.</div><div>• <strong>Renta proyectada:</strong> 7.5% bruto · <strong>+AED 9,004/mes</strong> neto tras hipoteca (base de entrada).</div>",
      btnReserve: "Ver Flujo de Caja",
      btnPdf: "PDF Oficial",
      vidKicker: "Material Audiovisual y Documentos Oficiales",
      vidTitle: "Videos de Lanzamiento y PDFs Oficiales",
      vidDesc: "Reproduce los videos oficiales de cada comunidad y descarga los documentos verificados del desarrollador.",
      vid1Title: "DAMAC District — Video Oficial",
      vid1Sub: "DAMAC Properties · DAMAC Hills, Dubái",
      vid1Btn: "📄 Descargar Oferta PDF (DDA_9_903)",
      vid2Title: "The Grounds by Aldar — Video Oficial",
      vid2Sub: "Aldar + Dubai Holding · Fase 1 (Arden 1)",
      vid2Btn: "📄 Descargar Factsheet PDF",
      vid2SchedBtn: "🗓 Plan de Pagos Arden 1",
      matrixKicker: "Comparativa Lado a Lado",
      matrixTitle: "DAMAC District vs The Grounds by Aldar",
      matrixDesc: "Compara liquidez inicial, fecha de entrega, catalizadores y crecimiento proyectado. Cambia AED / USD en el menú.",
      thMetric: "Métrica",
      thDamac: "DAMAC District · DDA_9_903",
      thGrounds: "The Grounds by Aldar · Arden 1",
      mRow1L: "Desarrollador",
      mRow1D: "DAMAC Properties (91.3% fiabilidad)",
      mRow1G: "Aldar + Dubai Holding (Tier-1)",
      mRow2L: "Tipología",
      mRow2D: "Apartamento 2 hab. (~1,134 sqft)",
      mRow2G: "Townhouse / Villa 3–4 hab.",
      mRow3L: "Escala de Comunidad",
      mRow3D: "Comunidad de golf consolidada (DAMAC Hills)",
      mRow3G: "~4M m² · ~AED 34B GDV · Fase 1",
      mRow4L: "Precio de Entrada",
      lblFrom: "Desde",
      mRow5L: "Pago Inicial",
      mRow6L: "Plan de Construcción",
      mRow6D: "60/40 flexible (cuotas de 0.25%/mes)",
      mRow6G: "60/40 PP1 (hitos semestrales)",
      mRow7L: "Entrega",
      mRow7D: "Ago 2029 (renta más rápida)",
      mRow7G: "Q1 2031 (horizonte Fase 1)",
      mRow8L: "Catalizador de Crecimiento",
      mRow8D: "Historial real +37.3% (oferta limitada)",
      mRow8G: "Estación planificada Metro Línea Azul",
      mRow9L: "Valor Proyectado Entrega",
      mRow10L: "Plusvalía Proyectada",
      mRow11L: "Flujo Neto Mensual*",
      lblPerMo: "/mes",
      simKicker: "Simulador Financiero de 4 Pilares",
      simTitle: "Capital Hoy · Construcción · Valor Entrega · Flujo Post-Hipoteca",
      simDesc: "Precargado con el crecimiento y rentabilidad proyectada de cada comunidad y financiación emiratí a 25 años al 4.5%. Ajusta los controles libremente.",
      simTabDamac: "DAMAC District · DDA_9_903",
      simTabGrounds: "The Grounds · Arden 1 (TH 3 hab.)",
      lblAppr: "Tasa de Crecimiento Anual",
      lblYield: "Rentabilidad Bruta Anual",
      lblRate: "Tasa Hipotecaria (25 años)",
      lblCashDown: "Inicial Hoy (Sin Gastos)",
      lblCashConst: "Durante Construcción",
      lblCashHand: "Saldo en Entrega",
      lblFees: "Gastos de Registro Est. (Aparte)",
      lblHandVal: "Valor Proyectado Entrega",
      lblCapGain: "Plusvalía Proyectada",
      lblMtgMo: "Cuota Mensual (25 años)",
      lblNetMo: "Flujo Neto Mensual Proy.",
      lblCompare: "Comparativa de Valor en Entrega",
      mtgKicker: "Mesa de Financiación para Ciudadanos EAU",
      mtgTitle: "Simulador de Hipoteca Emiratí (Hasta 85% LTV)",
      mtgDesc: "Diseñado para ciudadanos emiratíes con elegibilidad bancaria asegurada: simula el 40% de entrega o hasta 85% LTV, tasa islámica (Murabaha/Ijara) o convencional, y cómo la renta cubre la cuota.",
      mtgTypeIslamic: "Islámica (Murabaha / Ijara)",
      mtgTypeConv: "Convencional Fija",
      mtgPreset40: "40% Saldo Entrega",
      mtgPreset65: "65% Apalancamiento",
      mtgPreset85: "85% Máx. Emiratí",
      mtgLblLtv: "Porcentaje Financiado (LTV %)",
      mtgLblRate: "Tasa Anual (Beneficio / Interés)",
      mtgLblYears: "Plazo del Préstamo",
      mtgTabDamacInit: "DAMAC District · AED 1,976,000",
      mtgTabGroundsInit: "The Grounds · AED 2,650,000",
      mtgYearsInit: "25 años",
      mtgUaeNote: "Prioridad Ciudadanos EAU: Hasta 85% LTV (≤ AED 5M) · Plazo hasta 25 años · Límite DBR 50% Banco Central · Elegible ADIB / DIB / FAB Islámico / ENBD",
      mtgOutLoan: "Monto Financiado",
      mtgOutPay: "Cuota Mensual Bancaria",
      mtgOutRent: "Renta Mensual Proyectada (Neta)",
      mtgOutSurplus: "Excedente Mensual Post-Cuota",
      mtgOutCov: "Cobertura Renta / Hipoteca",
      mtgOutSalary: "Salario Mín. Guía (50% DBR)",
      mtgOutPrin: "Capital",
      mtgOutInt: "Beneficio / Interés Total",
      mtgOutTotal: "Total Pagado",
      mtgOutRegFee: "Registro Hipoteca DLD (0.25% + AED 290) y Tasación",
      trendKicker: "Referencia Histórica Real DLD (2023–2026)",
      trendTitle: "Mediana AED/sqft en DAMAC Hills (2023–2026)",
      trendDesc: "Las comunidades cerradas consolidadas sostienen crecimiento compuesto: DAMAC Hills subió +37.3% (~11.2% anual) con bajo riesgo de sobreoferta 2027–2029.",
      trendLegend: "DAMAC Hills: 1,224 → 1,394 → 1,486 → 1,681 AED/sqft (+37.3% · 11.2% anual)",
      galKicker: "Revisión Visual y Planos",
      galTitle: "Arquitectura, Cronogramas y Planos",
      galDesc: "Toca cualquier imagen, plan de pagos o plano oficial para verlo en alta resolución.",
      galCap1: "DAMAC District · Exterior Torre A",
      galCap2: "DAMAC District · Terraza Golf al Atardecer",
      galCap3: "DAMAC District · Estética Interior 2 hab.",
      galCap4: "The Grounds · Life Club y Skyline",
      galCap5: "The Grounds · Master Community al Anochecer",
      galCap6: "The Grounds · Senderos de Bienestar",
      galCap7: "DAMAC District · Plano 2 hab. Tipo A4",
      galCap8: "The Grounds · Plan de Pagos Arden 1",
      audKicker: "Notas Estratégicas de Asesoría",
      audTitle: "Observaciones Clave y Pasos Antes de Reservar",
      audSum1: "¿Por qué estas dos selecciones se complementan tan bien?",
      audBody1: "<div>• <strong>DAMAC District (ago 2029 · 2 hab.):</strong> Unidad directa en vivo (<code>DDA_9_903</code>) en una comunidad de golf consolidada, menor ticket (AED 1.976M) y entrega más temprana para rentas.</div><div>• <strong>The Grounds by Aldar (Q1 2031 · TH Fase 1):</strong> Entrada poco común en Fase 1 a una comunidad de ~4M m² de Aldar + Dubai Holding con estación planificada de <strong>Metro Línea Azul</strong> en su borde y reserva de solo <strong>5%</strong>.</div><div>• <strong>Estrategia equilibrada:</strong> Juntas cubren dos horizontes — renta estable desde 2029 + fuerte plusvalía en townhouse para 2031 en las mejores zonas cerradas de Dubái.</div>",
      audSum2: "3 verificaciones rápidas antes de firmar",
      audBody2: "<div>• <strong>1. Exención DLD en DAMAC District:</strong> Confirmar si existe promoción de exención sobre el 4% DLD (AED 79,040) frente al desglose del PDF (<code>AED 81,580</code> total).</div><div>• <strong>2. Ficha exacta 3 hab. en The Grounds:</strong> Confirmar medidas de parcela/construcción y reservar una townhouse <em>single-row o esquina</em> ≤ AED 3.0M de la liberación en vivo de Aldar.</div><div>• <strong>3. Planificación de liquidez 2027 (Arden 1):</strong> Reserva (5%) + jun-27 (10%) + dic-27 (15%) suman <strong>30% en ~12 meses</strong> (~AED 795K sobre AED 2.65M) antes de bajar a cuotas semestrales del 5% hasta 2030.</div>",
      footerNote: "Preparado exclusivamente para Maitha · DAMAC District (DDA_9_903) y The Grounds by Aldar (Arden 1) · Documentos oficiales enlazados arriba. *Flujo proyectado con renta base e hipoteca emiratí a 25 años al 4.5%."
    }
  };

  let state = {
    lang: "ar",
    currency: "AED",
    theme: "light",
    selected: "damac",
    apprPct: 11.2,
    yieldPct: 7.8,
    ratePct: 4.5
  };

  let mtgState = {
    project: "damac",
    type: "islamic",
    ltvPct: 40,
    ratePct: 3.99,
    years: 25
  };

  function unitMo() {
    if (state.lang === "ar") return "/شهريًا";
    if (state.lang === "es") return "/mes";
    return "/mo";
  }

  function unitYrs() {
    if (state.lang === "ar") return " سنة";
    if (state.lang === "es") return " años";
    return " yrs";
  }

  function unitCov() {
    if (state.lang === "ar") return "× مغطى";
    if (state.lang === "es") return "× cubierto";
    return "x covered";
  }

  function projName(p) {
    if (state.lang === "ar") return p.nameAr;
    if (state.lang === "es") return p.nameEs;
    return p.nameEn;
  }

  function projFeeLabel(p) {
    if (state.lang === "ar") return p.feeLabelAr;
    if (state.lang === "es") return p.feeLabelEs;
    return p.feeLabelEn;
  }

  function fmtMoney(aed) {
    if (state.currency === "USD") {
      return "$" + Math.round(aed / FX_USD).toLocaleString("en-US");
    }
    const n = Math.round(aed).toLocaleString("en-US");
    return state.lang === "ar" ? n + " درهم" : "AED " + n;
  }

  function fmtPsf(aedPsf) {
    if (state.currency === "USD") {
      return "$" + Math.round(aedPsf / FX_USD).toLocaleString("en-US") + (state.lang === "ar" ? "/قدم²" : "/sqft");
    }
    const n = Math.round(aedPsf).toLocaleString("en-US");
    return state.lang === "ar" ? n + " درهم/قدم²" : "AED " + n + "/sqft";
  }

  function monthlyMortgage(principal, annualRatePct, years) {
    const r = annualRatePct / 100 / 12;
    const n = years * 12;
    if (r <= 0) return principal / n;
    return (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  }

  function updateCurrencyDisplays() {
    document.querySelectorAll("[data-aed]").forEach((el) => {
      el.textContent = fmtMoney(Number(el.getAttribute("data-aed")));
    });
    document.querySelectorAll("[data-psf]").forEach((el) => {
      el.textContent = fmtPsf(Number(el.getAttribute("data-psf")));
    });
    document.querySelectorAll(".mtg-tab[data-mtg-project]").forEach((btn) => {
      const p = PROJECTS[btn.dataset.mtgProject];
      if (p) btn.textContent = projName(p) + " · " + fmtMoney(p.price);
    });
  }

  function applyI18n() {
    const dict = I18N[state.lang] || I18N.ar;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    if (dict.pageTitle) document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.pageDesc) metaDesc.setAttribute("content", dict.pageDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-en]").forEach((el) => {
      const val = el.getAttribute("data-" + state.lang) || el.getAttribute("data-en");
      if (val !== null) el.textContent = val;
    });
    updateCurrencyDisplays();
    renderSimulator();
    renderMortgage();
  }

  function computeOption(p, apprPct, yieldPct, ratePct) {
    const downAed = p.price * (p.downPct / 100);
    const constAed = p.price * (p.constPct / 100);
    const handAed = p.price * (p.handPct / 100);
    const feeAed = p.price * (p.feePct / 100) + p.feeAdmin;
    const endValue = p.price * Math.pow(1 + apprPct / 100, p.yearsToHandover);
    const capGain = endValue - p.price;
    const annualRent = p.price * (yieldPct / 100);
    const mtgMo = monthlyMortgage(handAed, ratePct, 25);
    const netMo = (annualRent - p.opex) / 12 - mtgMo;
    return { downAed, constAed, handAed, feeAed, endValue, capGain, annualRent, mtgMo, netMo };
  }

  function renderSimulator() {
    const p = PROJECTS[state.selected];
    const r = computeOption(p, state.apprPct, state.yieldPct, state.ratePct);
    const mo = unitMo();

    document.getElementById("sim-yield-val").textContent = state.yieldPct.toFixed(1) + "%";
    document.getElementById("sim-appr-val").textContent = "+" + state.apprPct.toFixed(1) + "%";
    document.getElementById("sim-rate-val").textContent = state.ratePct.toFixed(2) + "%";

    document.getElementById("sim-hand-value").textContent = fmtMoney(r.endValue);
    const cgEl = document.getElementById("sim-cap-gain");
    cgEl.textContent = "+" + fmtMoney(r.capGain);
    cgEl.style.color = "var(--emerald)";

    document.getElementById("sim-mtg-mo").textContent = fmtMoney(r.mtgMo) + mo;
    const nmEl = document.getElementById("sim-net-mo");
    nmEl.textContent = (r.netMo >= 0 ? "+" : "") + fmtMoney(r.netMo) + mo;
    nmEl.style.color = r.netMo >= 0 ? "var(--emerald)" : "#B91C1C";

    document.getElementById("m-bar-down").style.width = `${p.downPct}%`;
    document.getElementById("m-bar-const").style.width = `${p.constPct}%`;
    document.getElementById("m-bar-hand").style.width = `${p.handPct}%`;

    document.getElementById("m-down-val").textContent = `${p.downPct}% · ${fmtMoney(r.downAed)}`;
    document.getElementById("m-const-val").textContent = `${p.constPct}% · ${fmtMoney(r.constAed)}`;
    document.getElementById("m-hand-val").textContent = `${p.handPct}% · ${fmtMoney(r.handAed)}`;
    document.getElementById("m-fee-val").textContent = `${fmtMoney(r.feeAed)} (${projFeeLabel(p)})`;

    const items = Object.values(PROJECTS).map((proj) => {
      const calc = computeOption(proj, proj.defaultAppr, proj.defaultYield, state.ratePct);
      return { proj, endValue: calc.endValue, capGain: calc.capGain };
    });
    const maxVal = Math.max(...items.map((x) => x.endValue));
    const wrap = document.getElementById("sim-compare-bars");
    wrap.innerHTML = items.map(({ proj, endValue, capGain }) => {
      const pct = Math.max(20, (endValue / maxVal) * 100);
      return `
        <div>
          <div class="bar-row-head">
            <span>${projName(proj)}</span>
            <span>${fmtMoney(endValue)} (+${fmtMoney(capGain)})</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct.toFixed(1)}%"></div>
          </div>
        </div>`;
    }).join("");
  }

  function renderMortgage() {
    const loanEl = document.getElementById("mtg-loan-amt");
    if (!loanEl) return;
    const p = PROJECTS[mtgState.project];
    const loan = p.price * (mtgState.ltvPct / 100);
    const monthlyPay = monthlyMortgage(loan, mtgState.ratePct, mtgState.years);
    const totalRepaid = monthlyPay * mtgState.years * 12;
    const totalInterest = Math.max(0, totalRepaid - loan);
    const monthlyRentNet = (p.price * (p.defaultYield / 100) - p.opex) / 12;
    const surplus = monthlyRentNet - monthlyPay;
    const coverage = monthlyPay > 0 ? monthlyRentNet / monthlyPay : 0;
    const minSalary = monthlyPay * 2;
    const regFee = loan * 0.0025 + 290 + 3000;

    const mo = unitMo();
    document.getElementById("mtg-ltv-val").textContent = mtgState.ltvPct + "%";
    document.getElementById("mtg-rate-val").textContent = mtgState.ratePct.toFixed(2) + "%";
    document.getElementById("mtg-years-val").textContent = mtgState.years + unitYrs();

    loanEl.textContent = fmtMoney(loan);
    document.getElementById("mtg-monthly-pay").textContent = fmtMoney(monthlyPay) + mo;
    document.getElementById("mtg-monthly-rent").textContent = fmtMoney(monthlyRentNet) + mo;

    const surEl = document.getElementById("mtg-monthly-surplus");
    surEl.textContent = (surplus >= 0 ? "+" : "") + fmtMoney(surplus) + mo;
    surEl.style.color = surplus >= 0 ? "var(--emerald)" : "#B91C1C";

    const covEl = document.getElementById("mtg-coverage");
    covEl.textContent = coverage.toFixed(2) + unitCov();
    covEl.style.color = coverage >= 1.0 ? "var(--emerald)" : "var(--brass)";

    document.getElementById("mtg-min-salary").textContent = fmtMoney(minSalary) + mo;

    const prinPct = totalRepaid > 0 ? (loan / totalRepaid) * 100 : 100;
    document.getElementById("mtg-bar-principal").style.width = `${prinPct.toFixed(1)}%`;
    document.getElementById("mtg-bar-interest").style.width = `${(100 - prinPct).toFixed(1)}%`;
    document.getElementById("mtg-total-principal").textContent = fmtMoney(loan);
    document.getElementById("mtg-total-interest").textContent = fmtMoney(totalInterest);
    document.getElementById("mtg-total-repaid").textContent = fmtMoney(totalRepaid);
    document.getElementById("mtg-reg-fee").textContent = fmtMoney(regFee);
  }

  // Drawer
  const drawer = document.getElementById("side-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  const openDrawer = () => { drawer.classList.add("open"); backdrop.classList.add("open"); };
  const closeDrawer = () => { drawer.classList.remove("open"); backdrop.classList.remove("open"); };
  document.getElementById("btn-menu").addEventListener("click", openDrawer);
  document.getElementById("btn-close-drawer").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

  // Currency / Language / Theme
  document.querySelectorAll("[data-set-curr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currency = btn.dataset.setCurr;
      document.querySelectorAll("[data-set-curr]").forEach((b) => b.classList.toggle("active", b.dataset.setCurr === state.currency));
      updateCurrencyDisplays();
      renderSimulator();
      renderMortgage();
    });
  });

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.setLang;
      document.querySelectorAll("[data-set-lang]").forEach((b) => b.classList.toggle("active", b.dataset.setLang === state.lang));
      applyI18n();
    });
  });

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = btn.dataset.setTheme;
      document.documentElement.classList.toggle("theme-dark", state.theme === "dark");
      document.querySelectorAll("[data-set-theme]").forEach((b) => b.classList.toggle("active", b.dataset.setTheme === state.theme));
    });
  });

  // Project Tabs
  document.querySelectorAll(".sim-tab[data-project]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const p = PROJECTS[tab.dataset.project];
      if (!p) return;
      state.selected = p.id;
      state.apprPct = p.defaultAppr;
      state.yieldPct = p.defaultYield;
      document.getElementById("sim-appr").value = state.apprPct;
      document.getElementById("sim-yield").value = state.yieldPct;
      document.querySelectorAll(".sim-tab[data-project]").forEach((t) => t.classList.toggle("active", t.dataset.project === state.selected));
      renderSimulator();
    });
  });

  // Emirati Mortgage Simulator Controls
  document.querySelectorAll(".mtg-tab[data-mtg-project]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const p = PROJECTS[tab.dataset.mtgProject];
      if (!p) return;
      mtgState.project = p.id;
      document.querySelectorAll(".mtg-tab[data-mtg-project]").forEach((t) => t.classList.toggle("active", t.dataset.mtgProject === mtgState.project));
      renderMortgage();
    });
  });

  document.querySelectorAll(".mtg-type-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      mtgState.type = btn.dataset.mtgType;
      mtgState.ratePct = mtgState.type === "islamic" ? 3.99 : 4.25;
      document.getElementById("mtg-rate").value = mtgState.ratePct;
      document.querySelectorAll(".mtg-type-btn").forEach((b) => b.classList.toggle("active", b.dataset.mtgType === mtgState.type));
      renderMortgage();
    });
  });

  document.querySelectorAll(".mtg-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      mtgState.ltvPct = parseInt(btn.dataset.ltv, 10);
      document.getElementById("mtg-ltv").value = mtgState.ltvPct;
      document.querySelectorAll(".mtg-preset-btn").forEach((b) => b.classList.toggle("active", parseInt(b.dataset.ltv, 10) === mtgState.ltvPct));
      renderMortgage();
    });
  });

  const mtgLtvEl = document.getElementById("mtg-ltv");
  if (mtgLtvEl) {
    mtgLtvEl.addEventListener("input", (e) => {
      mtgState.ltvPct = parseInt(e.target.value, 10);
      document.querySelectorAll(".mtg-preset-btn").forEach((b) => b.classList.toggle("active", parseInt(b.dataset.ltv, 10) === mtgState.ltvPct));
      renderMortgage();
    });
  }
  const mtgRateEl = document.getElementById("mtg-rate");
  if (mtgRateEl) mtgRateEl.addEventListener("input", (e) => { mtgState.ratePct = parseFloat(e.target.value); renderMortgage(); });
  const mtgYearsEl = document.getElementById("mtg-years");
  if (mtgYearsEl) mtgYearsEl.addEventListener("input", (e) => { mtgState.years = parseInt(e.target.value, 10); renderMortgage(); });

  document.getElementById("sim-yield").addEventListener("input", (e) => { state.yieldPct = parseFloat(e.target.value); renderSimulator(); });
  document.getElementById("sim-appr").addEventListener("input", (e) => { state.apprPct = parseFloat(e.target.value); renderSimulator(); });
  document.getElementById("sim-rate").addEventListener("input", (e) => { state.ratePct = parseFloat(e.target.value); renderSimulator(); });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      lightboxImg.src = el.getAttribute("data-lightbox");
      lightbox.classList.add("open");
    });
  });
  document.getElementById("lightbox-close").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); });

  applyI18n();
})();
