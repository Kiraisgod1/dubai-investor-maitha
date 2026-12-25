/* Maitha Private Off-Plan Advisory — DAMAC District & The Grounds by Aldar */
(function () {
  const FX_USD = 3.6725;

  const PROJECTS = {
    damac: {
      id: "damac",
      nameEn: "DAMAC District · DDA_9_903",
      nameAr: "داماك ديستريكت · 903",
      price: 1976000,
      downPct: 10,
      constPct: 50,
      handPct: 40,
      feePct: 4.0,
      feeAdmin: 2540,
      feeLabelEn: "4% DLD + Oqood/Title (verify waiver)",
      feeLabelAr: "4% دائرة الأراضي + عقود (تأكيد الإعفاء)",
      defaultAppr: 11.2,
      defaultYield: 7.8,
      opex: 20000,
      yearsToHandover: 2.7
    },
    grounds: {
      id: "grounds",
      nameEn: "The Grounds · Arden 1 (3BR TH)",
      nameAr: "ذا جراوندز · Arden 1 (تاون هاوس)",
      price: 2650000,
      downPct: 5,
      constPct: 55,
      handPct: 40,
      feePct: 4.0,
      feeAdmin: 4200,
      feeLabelEn: "4% DLD + admin (Dubai)",
      feeLabelAr: "4% دائرة الأراضي + إدارية (دبي)",
      defaultAppr: 11.5,
      defaultYield: 7.5,
      opex: 20000,
      yearsToHandover: 4.2
    }
  };

  const I18N = {
    en: {
      brandSub: "Private Advisory · Maitha",
      eyebrow: "Private Off-Plan Portfolio · Tier-1 Gated Communities · Dubai",
      heroTitle: "Two Gated-Community Off-Plan Selections for Maitha",
      heroSub: "DAMAC District (2BR Apartment, live offer) paired with The Grounds by Aldar (Phase 1 Townhouses, Dubai Metro Blue Line catalyst) — complete with official films, downloadable PDFs, and interactive cashflow modeling.",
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
      vidKicker: "Official Developer Media & Documentation",
      vidTitle: "Launch Films & Official PDF Offers",
      vidDesc: "Watch the official community films and download the verified developer documents directly.",
      matrixKicker: "Side-by-Side Comparison",
      matrixTitle: "DAMAC District vs The Grounds by Aldar",
      matrixDesc: "Compare entry liquidity, handover timeline, community catalysts, and projected equity growth. Switch AED / USD in the menu.",
      simKicker: "4-Pillar Financial Simulator",
      simTitle: "Today's Cash · Build · Handover Equity · Post-Mortgage Cashflow",
      simDesc: "Pre-loaded with each community's projected growth and rental performance, paired with 25-year Emirati mortgage modeling at 4.5%. Adjust sliders freely to explore custom figures.",
      trendKicker: "Real DLD Historical Benchmark (2023–2026)",
      trendTitle: "DAMAC Hills Median AED/sqft (2023–2026)",
      trendDesc: "Established gated communities deliver steady compounding: DAMAC Hills climbed +37.3% (~11.2% CAGR) with low 2027–2029 oversupply risk — supporting both selections.",
      galKicker: "Visual Due Diligence",
      galTitle: "Architecture, Schedules & Floor Plans",
      galDesc: "Tap any visual, payment schedule, or official 2BR layout to inspect full resolution.",
      audKicker: "Strategic Advisory Notes",
      audTitle: "Key Observations & Next Steps Before Reservation",
      navOverview: "2 Curated Selections",
      navVideos: "Official Films & PDFs",
      navMatrix: "Side-by-Side Comparison",
      navSim: "Cashflow & Mortgage Sim",
      navMortgage: "Emirati Mortgage Calculator",
      navTrend: "DAMAC Hills DLD Trend",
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
      navGallery: "Gallery & Floor Plans",
      navAudit: "Advisory Observations",
      lblLang: "Language",
      lblCurr: "Currency",
      lblTheme: "Theme",
      lblLight: "Light",
      lblDark: "Dark",
      lblYield: "Gross Annual Rental Yield",
      lblAppr: "Annual Growth Rate",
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
      btnReserve: "Inspect Cashflow",
      btnPdf: "Official PDF",
      accPlan: "Payment Plan & Schedule",
      accData: "Market Growth & Highlights",
      thMetric: "Metric",
      footerNote: "Prepared exclusively for Maitha · DAMAC District (DDA_9_903) & The Grounds by Aldar (Arden 1) · Official documents linked above. *Projected cashflow modeled on entry rent, 25y Emirati mortgage at 4.5%.",
      drawerTitle: "Navigation & Controls"
    },
    ar: {
      brandSub: "استشارات خاصة · ميثاء",
      eyebrow: "محفظة خاصة قيد الإنشاء · مجتمعات مغلقة من الفئة الأولى · دبي",
      heroTitle: "خياران حصريان لميثاء في مجتمعات مغلقة بدبي",
      heroSub: "داماك ديستريكت (شقة غرفتين، عرض مباشر) إلى جانب ذا جراوندز من الدار (تاون هاوس المرحلة 1 بمحفز الخط الأزرق لمترو دبي) — مع الفيديوهات الرسمية وملفات PDF ومحاكاة التدفق النقدي.",
      chip1: "داماك ديستريكت · غرفتان (1.976 مليون)",
      chip2: "ذا جراوندز · 3 غرف (من 2.65 مليون)",
      chip3: "دفعة 5%–10% · خطط 60/40",
      chip4: "فيديوهات وملفات PDF رسمية",
      ctaPrimary: "استعراض الخيارين",
      ctaSecondary: "مشاهدة الأفلام الرسمية",
      kpi1L: "قيمة تسليم داماك ديستريكت",
      kpi1N: "+656 ألف ربح متوقع (أغسطس 2029)",
      kpi2L: "قيمة تسليم ذا جراوندز",
      kpi2N: "+1.54 مليون ربح متوقع (2031)",
      kpi3L: "حجز يبدأ من 5% فقط",
      kpi3N: "ذا جراوندز · الدار + دبي القابضة",
      kpi4L: "صافي التدفق الشهري المتوقع",
      kpi4N: "حتى +9 آلاف شهريًا بعد القسط",
      optKicker: "محفظة مزدوجة مختارة",
      optTitle: "داماك ديستريكت وذا جراوندز من الدار",
      optDesc: "مجتمعان مغلقان من الفئة الأولى في دبي: شقة غرفتين جاهزة للحجز بتسليم أسرع (2029)، وتاون هاوس في المرحلة 1 لمجتمع رئيسي بجانب محطة الخط الأزرق لمترو دبي (2031).",
      vidKicker: "الوسائط والوثائق الرسمية للمطورين",
      vidTitle: "الأفلام الرسمية وعروض PDF الموثقة",
      vidDesc: "شاهد الأفلام الرسمية للمجتمعين وحمّل الوثائق الأصلية للمطور مباشرة.",
      matrixKicker: "مقارنة جنبًا إلى جنب",
      matrixTitle: "داماك ديستريكت مقابل ذا جراوندز من الدار",
      matrixDesc: "قارن بين السيولة الأولية وموعد التسليم ومحفزات المجتمع والنمو الرأسمالي المتوقع.",
      simKicker: "محاكي الأعمدة المالية الأربعة",
      simTitle: "دفعة اليوم · الإنشاء · قيمة التسليم · التدفق بعد التمويل",
      simDesc: "محمّل تلقائيًا بمعدلات النمو والعائد المتوقعة لكل مجمع مع تمويل 25 سنة بفائدة 4.5%. حرّك المؤشرات لاستكشاف أرقامك.",
      trendKicker: "مؤشر الصفقات التاريخي الحقيقي (2023–2026)",
      trendTitle: "متوسط سعر القدم² في داماك هيلز (2023–2026)",
      trendDesc: "المجتمعات المغلقة الراسخة تحقق نموًا تراكميًا ثابتًا: نمت داماك هيلز +37.3% (~11.2% سنويًا) مع مخاطر فائض عرض منخفضة.",
      galKicker: "الفحص البصري والمخططات",
      galTitle: "العمارة، جداول الدفع ومخططات الوحدات",
      galDesc: "اضغط على أي صورة أو جدول دفع أو مخطط رسمي لعرضه بالحجم الكامل.",
      audKicker: "ملاحظات استشارية استراتيجية",
      audTitle: "أبرز الملاحظات وخطوات التحقق قبل الحجز",
      navOverview: "الخياران المختاران",
      navVideos: "الأفلام وملفات PDF",
      navMatrix: "المقارنة الشاملة",
      navSim: "محاكي التدفق والتمويل",
      navMortgage: "حاسبة التمويل للمواطنين",
      navTrend: "اتجاهات داماك هيلز",
      mtgKicker: "مكتب تمويل المواطنين الإماراتيين",
      mtgTitle: "محاكي التمويل العقاري للإماراتيين (حتى 85%)",
      mtgDesc: "مصمم للمواطنين الإماراتيين بأهلية بنكية مضمونة: احسب تمويل رصيد التسليم 40% أو حتى 85% من قيمة العقار بنظام إسلامي (مرابحة/إجارة) أو تقليدي، وشاهد تغطية الإيجار للقسط الشهري.",
      mtgTypeIslamic: "إسلامي (مرابحة / إجارة)",
      mtgTypeConv: "تقليدي ثابت",
      mtgPreset40: "40% رصيد التسليم",
      mtgPreset65: "65% رافعة مالية",
      mtgPreset85: "85% حد المواطنين",
      mtgLblLtv: "نسبة التمويل (LTV %)",
      mtgLblRate: "معدل الربح / الفائدة السنوي",
      mtgLblYears: "مدة التمويل",
      mtgUaeNote: "أولوية المواطنين الإماراتيين: تمويل حتى 85% (≤ 5 مليون درهم) · حتى 25 سنة · سقف التزام 50% · متاح لدى ADIB / DIB / FAB الإسلامي / ENBD",
      mtgOutLoan: "مبلغ التمويل المعتمد",
      mtgOutPay: "القسط الشهري للبنك",
      mtgOutRent: "الإيجار الشهري المتوقع (صافي المصاريف)",
      mtgOutSurplus: "الفائض الشهري بعد القسط",
      mtgOutCov: "نسبة تغطية الإيجار للقسط",
      mtgOutSalary: "الحد الأدنى للراتب (50% DBR)",
      mtgOutPrin: "أصل التمويل",
      mtgOutInt: "إجمالي الربح / الفائدة",
      mtgOutTotal: "إجمالي السداد",
      mtgOutRegFee: "رسوم تسجيل الرهن (0.25% + 290 درهم) والتقييم",
      navGallery: "الصور والمخططات",
      navAudit: "الملاحظات الاستشارية",
      lblLang: "اللغة",
      lblCurr: "العملة",
      lblTheme: "المظهر",
      lblLight: "فاتح",
      lblDark: "داكن",
      lblYield: "العائد الإيجاري السنوي المتوقع",
      lblAppr: "معدل النمو السنوي",
      lblRate: "نسبة الفائدة التمويلية (25 سنة)",
      lblCashDown: "الدفعة اليوم (بدون الرسوم)",
      lblCashConst: "أثناء الإنشاء",
      lblCashHand: "رصيد التسليم",
      lblFees: "رسوم التسجيل التقديرية (منفصلة)",
      lblHandVal: "القيمة المتوقعة عند التسليم",
      lblCapGain: "الأرباح الرأسمالية المتوقعة",
      lblMtgMo: "القسط الشهري التقديري (25 سنة)",
      lblNetMo: "صافي التدفق الشهري بعد القسط",
      lblCompare: "مقارنة القيمة المتوقعة عند التسليم",
      btnReserve: "فحص التدفق النقدي",
      btnPdf: "ملف PDF رسمي",
      accPlan: "خطة الدفع والجدول",
      accData: "نمو السوق والمميزات",
      thMetric: "المعيار",
      footerNote: "تقرير أُعدّ خصيصًا لميثاء · داماك ديستريكت (DDA_9_903) وذا جراوندز من الدار (Arden 1) · الوثائق الرسمية مرفقة أعلاه.",
      drawerTitle: "القائمة والإعدادات"
    }
  };

  let state = {
    lang: "en",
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

  function fmtMoney(aed) {
    if (state.currency === "USD") {
      return "$" + Math.round(aed / FX_USD).toLocaleString("en-US");
    }
    return "AED " + Math.round(aed).toLocaleString("en-US");
  }

  function fmtPsf(aedPsf) {
    if (state.currency === "USD") {
      return "$" + Math.round(aedPsf / FX_USD).toLocaleString("en-US") + "/sqft";
    }
    return "AED " + Math.round(aedPsf).toLocaleString("en-US") + "/sqft";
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
  }

  function applyI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
      el.textContent = state.lang === "ar" ? el.getAttribute("data-ar") : el.getAttribute("data-en");
    });
    document.querySelectorAll(".sim-tab[data-project]").forEach((btn) => {
      const p = PROJECTS[btn.dataset.project];
      if (p) btn.textContent = state.lang === "ar" ? p.nameAr : p.nameEn;
    });
    document.querySelectorAll(".mtg-tab[data-mtg-project]").forEach((btn) => {
      const p = PROJECTS[btn.dataset.mtgProject];
      if (p) btn.textContent = (state.lang === "ar" ? p.nameAr : p.nameEn) + " · " + fmtMoney(p.price);
    });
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

    document.getElementById("sim-yield-val").textContent = state.yieldPct.toFixed(1) + "%";
    document.getElementById("sim-appr-val").textContent = "+" + state.apprPct.toFixed(1) + "%";
    document.getElementById("sim-rate-val").textContent = state.ratePct.toFixed(2) + "%";

    document.getElementById("sim-hand-value").textContent = fmtMoney(r.endValue);
    const cgEl = document.getElementById("sim-cap-gain");
    cgEl.textContent = "+" + fmtMoney(r.capGain);
    cgEl.style.color = "var(--emerald)";

    document.getElementById("sim-mtg-mo").textContent = fmtMoney(r.mtgMo) + "/mo";
    const nmEl = document.getElementById("sim-net-mo");
    nmEl.textContent = (r.netMo >= 0 ? "+" : "") + fmtMoney(r.netMo) + "/mo";
    nmEl.style.color = r.netMo >= 0 ? "var(--emerald)" : "#B91C1C";

    document.getElementById("m-bar-down").style.width = `${p.downPct}%`;
    document.getElementById("m-bar-const").style.width = `${p.constPct}%`;
    document.getElementById("m-bar-hand").style.width = `${p.handPct}%`;

    document.getElementById("m-down-val").textContent = `${p.downPct}% · ${fmtMoney(r.downAed)}`;
    document.getElementById("m-const-val").textContent = `${p.constPct}% · ${fmtMoney(r.constAed)}`;
    document.getElementById("m-hand-val").textContent = `${p.handPct}% · ${fmtMoney(r.handAed)}`;
    document.getElementById("m-fee-val").textContent = `${fmtMoney(r.feeAed)} (${state.lang === "ar" ? p.feeLabelAr : p.feeLabelEn})`;

    const items = Object.values(PROJECTS).map((proj) => {
      const calc = computeOption(proj, proj.defaultAppr, proj.defaultYield, state.ratePct);
      return { proj, endValue: calc.endValue, capGain: calc.capGain };
    });
    const maxVal = Math.max(...items.map((x) => x.endValue));
    const wrap = document.getElementById("sim-compare-bars");
    wrap.innerHTML = items.map(({ proj, endValue, capGain }) => {
      const name = state.lang === "ar" ? proj.nameAr : proj.nameEn;
      const pct = Math.max(20, (endValue / maxVal) * 100);
      return `
        <div>
          <div class="bar-row-head">
            <span>${name}</span>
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

    const moUnit = state.lang === "ar" ? "/شهريًا" : "/mo";
    const yrUnit = state.lang === "ar" ? " سنة" : " yrs";
    const covUnit = state.lang === "ar" ? "× مغطى" : "x covered";

    document.getElementById("mtg-ltv-val").textContent = mtgState.ltvPct + "%";
    document.getElementById("mtg-rate-val").textContent = mtgState.ratePct.toFixed(2) + "%";
    document.getElementById("mtg-years-val").textContent = mtgState.years + yrUnit;

    loanEl.textContent = fmtMoney(loan);
    document.getElementById("mtg-monthly-pay").textContent = fmtMoney(monthlyPay) + moUnit;
    document.getElementById("mtg-monthly-rent").textContent = fmtMoney(monthlyRentNet) + moUnit;

    const surEl = document.getElementById("mtg-monthly-surplus");
    surEl.textContent = (surplus >= 0 ? "+" : "") + fmtMoney(surplus) + moUnit;
    surEl.style.color = surplus >= 0 ? "var(--emerald)" : "#B91C1C";

    const covEl = document.getElementById("mtg-coverage");
    covEl.textContent = coverage.toFixed(2) + covUnit;
    covEl.style.color = coverage >= 1.0 ? "var(--emerald)" : "var(--brass)";

    document.getElementById("mtg-min-salary").textContent = fmtMoney(minSalary) + moUnit;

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
      document.querySelectorAll(".mtg-tab[data-mtg-project]").forEach((btn) => {
        const p = PROJECTS[btn.dataset.mtgProject];
        if (p) btn.textContent = (state.lang === "ar" ? p.nameAr : p.nameEn) + " · " + fmtMoney(p.price);
      });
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

  // Project Tabs (load each project's projected growth & yield)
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

  updateCurrencyDisplays();
  applyI18n();
})();
