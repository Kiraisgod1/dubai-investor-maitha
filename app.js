/* Maitha Private Off-Plan Proposal — DAMAC District (DDA_9_903) */
(function () {
  const FX_USD = 3.6725;

  const PROJECTS = {
    damac: {
      id: "damac",
      nameEn: "DAMAC District · DDA_9_903",
      nameAr: "داماك ديستريكت · 903",
      score: 82.5,
      price: 1976000,
      downPct: 10,
      constPct: 50,
      handPct: 40,
      feePct: 4.0,
      feeAdmin: 4200,
      feeLabelEn: "4% DLD + admin (verify waiver)",
      feeLabelAr: "4% دائرة الأراضي (تأكيد الإعفاء)",
      defaultYield: 7.0,
      opex: 20000,
      yearsToHandover: 2.7
    }
  };

  const SCENARIOS = {
    adverse: -5.0,
    conservative: 4.0,
    base: 8.0,
    optimistic: 11.2
  };

  const SCENARIO_LABELS = [
    { key: "adverse", en: "Adverse (−5.0% / yr)", ar: "سلبي (−5.0% سنويًا)" },
    { key: "conservative", en: "Conservative (+4.0% / yr)", ar: "متحفظ (+4.0% سنويًا)" },
    { key: "base", en: "Base (+8.0% / yr)", ar: "أساسي (+8.0% سنويًا)" },
    { key: "optimistic", en: "Optimistic (+11.2% / yr)", ar: "متفائل (+11.2% سنويًا)" }
  ];

  const I18N = {
    en: {
      brandSub: "Private Advisory · Maitha",
      eyebrow: "Selected Live Offer · DAMAC Hills · Verified 21 Dec 2026",
      heroTitle: "DAMAC District · Unit DDA_9_903 for Maitha",
      heroSub: "Focused off-plan 2-bedroom proposal validated against live DLD transactions (DXBInteract) and the official DAMAC offer PDF — detailing cash needed today, during build, handover equity, and post-mortgage monthly cashflow.",
      chip1: "2BR · ~1,134 sqft",
      chip2: "Live Offer (DDA_9_903)",
      chip3: "60/40 Step Plan",
      chip4: "Emirati Mortgage Modeled",
      ctaPrimary: "View Selected Unit",
      ctaSecondary: "Cashflow & Mortgage Sim",
      kpi1L: "Live Offer Price",
      kpi1N: "DAMAC District · DDA_9_903",
      kpi2L: "Entry Down Payment",
      kpi2N: "10% M1 · 60/40 Step Plan",
      kpi3L: "DAMAC Hills 3Y Growth",
      kpi3N: "11.2% CAGR (DLD 2023–26)",
      kpi4L: "Est. Net Monthly CF",
      kpi4N: "After 25y Emirati mortgage*",
      optKicker: "Selected Off-Plan Offer",
      optTitle: "DAMAC District · Tower A (Unit DDA_9_903)",
      optDesc: "Direct primary off-plan unit issued 21 Dec 2026 inside the established DAMAC Hills golf community — strictly curated to keep this proposal clear and focused.",
      matrixKicker: "Unit Breakdown",
      matrixTitle: "Unit Specification & Payment Summary",
      matrixDesc: "Verified individual figures from the official DAMAC offer PDF. Switch AED / USD inside the menu.",
      simKicker: "4-Pillar Financial Simulator",
      simTitle: "Today's Cash · Build · Handover Value · Post-Mortgage Cashflow",
      simDesc: "Illustrative scenarios (Adverse −5%, Conservative 4%, Base 8%, Optimistic 11.2% CAGR) plus 25-year Emirati mortgage modeling at 4.5% — estimates, not financial advice or guaranteed returns.",
      trendKicker: "Real DLD Historical Trend (2023–2026)",
      trendTitle: "DAMAC Hills Median AED/sqft (2023–2026)",
      trendDesc: "DAMAC Hills grew +37.3% cumulatively (~11.2% CAGR) with lower 2027–2029 oversupply risk (outside Dubai top-10 pipeline).",
      galKicker: "Visual Due Diligence",
      galTitle: "DAMAC District Architecture & 2BR Floor Plans",
      galDesc: "Tap any visual or official DAMAC District 2BR layout to inspect full resolution.",
      audKicker: "Due Diligence & Pending Verification",
      audTitle: "DAMAC District Verification Checklist",
      navOverview: "Selected Unit Overview",
      navMatrix: "Unit Specs & Payment Summary",
      navSim: "Cashflow & Mortgage Sim",
      navTrend: "DAMAC Hills DLD Trend",
      navGallery: "Gallery & Floor Plans",
      navAudit: "Audit & Verification List",
      lblLang: "Language",
      lblCurr: "Currency",
      lblTheme: "Theme",
      lblLight: "Light",
      lblDark: "Dark",
      lblYield: "Expected Annual Gross Yield",
      lblAppr: "Annual Appreciation Scenario",
      lblRate: "Mortgage Interest Rate (25 yrs)",
      lblCashDown: "Down Today (Excl. Fees)",
      lblCashConst: "During Construction",
      lblCashHand: "Handover Balance",
      lblFees: "Est. Acquisition Fees (Separate)",
      lblHandVal: "Est. Value at Handover",
      lblCapGain: "Gross Appreciation vs Entry",
      lblMtgMo: "Monthly Mortgage (25y)",
      lblNetMo: "Est. Net Monthly Cashflow",
      lblCompare: "4-Scenario Handover Value Comparison",
      scenAdv: "Adverse −5%",
      scenCon: "Conserv. 4%",
      scenBase: "Base 8%",
      scenOpt: "Optim. 11.2%",
      btnReserve: "Inspect Cashflow",
      accPlan: "Payment Plan & Schedule",
      accData: "Market Data & Reliability",
      thMetric: "Metric",
      footerNote: "Prepared exclusively for Maitha · DAMAC District DDA_9_903 · Not financial advice; all projections are illustrative scenarios, not guaranteed returns.",
      drawerTitle: "Navigation & Controls"
    },
    ar: {
      brandSub: "استشارات خاصة · ميثاء",
      eyebrow: "عرض مباشر مختار · داماك هيلز · تحقق 21 ديسمبر 2026",
      heroTitle: "داماك ديستريكت · وحدة DDA_9_903 لميثاء",
      heroSub: "عرض مركز لوحدة غرفتين قيد الإنشاء مدعوم ببيانات صفقات دائرة الأراضي بدبي (DXBInteract) وملف العرض الرسمي من داماك — يوضح السيولة المطلوبة اليوم وأثناء الإنشاء وقيمة التسليم وصافي التدفق الشهري بعد التمويل.",
      chip1: "غرفتان · ~1,134 قدم²",
      chip2: "عرض مباشر (DDA_9_903)",
      chip3: "خطة دفع 60/40",
      chip4: "محاكاة تمويل للمواطنين",
      ctaPrimary: "عرض الوحدة المختارة",
      ctaSecondary: "محاكي التدفق والتمويل",
      kpi1L: "سعر العرض المباشر",
      kpi1N: "داماك ديستريكت · DDA_9_903",
      kpi2L: "الدفعة الأولى",
      kpi2N: "10% الشهر 1 · خطة 60/40",
      kpi3L: "نمو داماك هيلز (3 سنوات)",
      kpi3N: "11.2% سنويًا (صفقات 2023–26)",
      kpi4L: "صافي التدفق الشهري*",
      kpi4N: "بعد قسط التمويل (25 سنة)*",
      optKicker: "العرض المختار قيد الإنشاء",
      optTitle: "داماك ديستريكت · برج A (وحدة DDA_9_903)",
      optDesc: "وحدة مباشرة من المطور صادرة بتاريخ 21 ديسمبر 2026 داخل مجمع داماك هيلز للجولف — عرض مركز وواضح لميثاء.",
      matrixKicker: "تفاصيل الوحدة",
      matrixTitle: "مواصفات الوحدة وملخص الدفعات",
      matrixDesc: "بيانات فردية موثقة من ملف العرض الرسمي لداماك. يمكنك تبديل العملة من القائمة.",
      simKicker: "محاكي الأعمدة المالية الأربعة",
      simTitle: "دفعة اليوم · الإنشاء · قيمة التسليم · التدفق بعد التمويل",
      simDesc: "سيناريوهات توضيحية (سلبي −5%، متحفظ 4%، أساسي 8%، متفائل 11.2%) مع تمويل لمدة 25 عامًا بفائدة 4.5% — تقديرات وليست نصيحة مالية أو عوائد مضمونة.",
      trendKicker: "الاتجاه التاريخي لصفقات دبي (2023–2026)",
      trendTitle: "متوسط سعر القدم² في داماك هيلز (2023–2026)",
      trendDesc: "نمت داماك هيلز بنسبة 37.3% تراكميًا (نحو 11.2% سنويًا) مع مخاطر فائض عرض منخفضة للفترة 2027–2029.",
      galKicker: "الفحص البصري والمخططات",
      galTitle: "عمارة داماك ديستريكت ومخططات الغرفتين",
      galDesc: "اضغط على أي صورة أو مخطط رسمي لعرضه بالحجم الكامل.",
      audKicker: "التدقيق وقائمة التحقق المعلقة",
      audTitle: "قائمة التحقق لوحدة داماك ديستريكت",
      navOverview: "نظرة على الوحدة المختارة",
      navMatrix: "مواصفات الوحدة والدفعات",
      navSim: "محاكي التدفق والتمويل",
      navTrend: "اتجاهات داماك هيلز",
      navGallery: "الصور والمخططات",
      navAudit: "قائمة التحقق والتدقيق",
      lblLang: "اللغة",
      lblCurr: "العملة",
      lblTheme: "المظهر",
      lblLight: "فاتح",
      lblDark: "داكن",
      lblYield: "العائد الإيجاري السنوي التقديري",
      lblAppr: "سيناريو النمو السنوي",
      lblRate: "نسبة الفائدة التمويلية (25 سنة)",
      lblCashDown: "الدفعة اليوم (بدون الرسوم)",
      lblCashConst: "أثناء الإنشاء",
      lblCashHand: "رصيد التسليم",
      lblFees: "رسوم التسجيل التقديرية (منفصلة)",
      lblHandVal: "القيمة التقديرية عند التسليم",
      lblCapGain: "الربح الرأسمالي الإجمالي",
      lblMtgMo: "القسط الشهري التقديري (25 سنة)",
      lblNetMo: "صافي التدفق الشهري بعد القسط",
      lblCompare: "مقارنة قيمة التسليم عبر 4 سيناريوهات",
      scenAdv: "سلبي −5%",
      scenCon: "متحفظ 4%",
      scenBase: "أساسي 8%",
      scenOpt: "متفائل 11.2%",
      btnReserve: "فحص التدفق النقدي",
      accPlan: "خطة الدفع والجدول",
      accData: "بيانات السوق والموثوقية",
      thMetric: "المعيار",
      footerNote: "تقرير أُعدّ خصيصًا لميثاء · داماك ديستريكت DDA_9_903 · ليست نصيحة مالية؛ جميع الأرقام سيناريوهات تقديرية وليست مضمونة.",
      drawerTitle: "القائمة والإعدادات"
    }
  };

  let state = {
    lang: "en",
    currency: "AED",
    theme: "light",
    selected: "damac",
    scenario: "base",
    apprPct: 8.0,
    yieldPct: 7.0,
    ratePct: 4.5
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
    document.querySelectorAll(".sim-tab").forEach((btn) => {
      const p = PROJECTS[btn.dataset.project];
      if (p) btn.textContent = state.lang === "ar" ? p.nameAr : p.nameEn;
    });
    renderSimulator();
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
    document.getElementById("sim-appr-val").textContent = (state.apprPct >= 0 ? "+" : "") + state.apprPct.toFixed(1) + "%";
    document.getElementById("sim-rate-val").textContent = state.ratePct.toFixed(2) + "%";

    document.getElementById("sim-hand-value").textContent = fmtMoney(r.endValue);
    const cgEl = document.getElementById("sim-cap-gain");
    cgEl.textContent = (r.capGain >= 0 ? "+" : "") + fmtMoney(r.capGain);
    cgEl.style.color = r.capGain >= 0 ? "var(--emerald)" : "#B91C1C";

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

    const optEnd = computeOption(p, SCENARIOS.optimistic, state.yieldPct, state.ratePct).endValue;
    const wrap = document.getElementById("sim-compare-bars");
    wrap.innerHTML = SCENARIO_LABELS.map((item) => {
      const val = computeOption(p, SCENARIOS[item.key], state.yieldPct, state.ratePct).endValue;
      const pct = Math.max(12, Math.min(100, (val / optEnd) * 100));
      const label = state.lang === "ar" ? item.ar : item.en;
      return `
        <div>
          <div class="bar-row-head">
            <span>${label}</span>
            <span>${fmtMoney(val)}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pct.toFixed(1)}%"></div>
          </div>
        </div>`;
    }).join("");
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

  // Tabs & Scenarios
  document.querySelectorAll(".sim-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (!PROJECTS[tab.dataset.project]) return;
      state.selected = tab.dataset.project;
      state.yieldPct = PROJECTS[state.selected].defaultYield;
      document.getElementById("sim-yield").value = state.yieldPct;
      document.querySelectorAll(".sim-tab").forEach((t) => t.classList.toggle("active", t.dataset.project === state.selected));
      renderSimulator();
    });
  });

  document.querySelectorAll(".scen-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = btn.dataset.scenario;
      state.scenario = s;
      state.apprPct = SCENARIOS[s];
      document.getElementById("sim-appr").value = state.apprPct;
      document.querySelectorAll(".scen-btn").forEach((b) => b.classList.toggle("active", b.dataset.scenario === s));
      renderSimulator();
    });
  });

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
