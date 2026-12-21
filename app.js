/* Maitha Private Off-Plan Advisory — Upgraded Interactive Logic (Kael + Astra Consensus) */
(function () {
  const FX_USD = 3.6725;

  const PROJECTS = {
    granada: {
      id: "granada",
      nameEn: "Granada II · Bloom Living",
      nameAr: "غرناطة 2 · بلوم ليفينج",
      score: 84.5,
      price: 1785000,
      downPct: 5,
      constPct: 45,
      handPct: 50,
      feePct: 2.0,
      feeAdmin: 0,
      feeLabelEn: "2% DMT (Abu Dhabi)",
      feeLabelAr: "2% رسوم دائرة البلديات",
      defaultYield: 6.8,
      opex: 18000,
      yearsToHandover: 1.25
    },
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
    },
    binghatti: {
      id: "binghatti",
      nameEn: "Binghatti Titania · Type 118",
      nameAr: "بن غاطي تيتانيا · 118",
      score: 72.5,
      price: 1456999,
      downPct: 10,
      constPct: 40,
      handPct: 50,
      feePct: 4.0,
      feeAdmin: 4200,
      feeLabelEn: "4% DLD + admin (Dubai)",
      feeLabelAr: "4% دائرة الأراضي (دبي)",
      defaultYield: 7.0,
      opex: 16000,
      yearsToHandover: 0.35
    }
  };

  const SCENARIOS = {
    adverse: -5.0,
    conservative: 4.0,
    base: 8.0,
    optimistic: 11.2
  };

  const I18N = {
    en: {
      brandSub: "Private Advisory · Maitha",
      eyebrow: "Provisional Top 3 · Verified 21 Dec 2026 · Abu Dhabi Priority",
      heroTitle: "Three Off-Plan 2BR Finalists for Maitha",
      heroSub: "Co-validated across live DLD transactions (DXBInteract), Abu Dhabi ADREC/DARI data, and official developer offers — showing cash needed today, during build, handover equity, and post-mortgage monthly cashflow.",
      chip1: "Abu Dhabi First · 2BR ≤ AED 2.0M",
      chip2: "1 Live Offer (DDA_9_903)",
      chip3: "2 Pending Unit Check",
      chip4: "Emirati Mortgage Modeled",
      ctaPrimary: "View Top 3 Ranking",
      ctaSecondary: "Cashflow & Mortgage Sim",
      kpi1L: "#1 Weighted Score",
      kpi1N: "Granada II · Abu Dhabi",
      kpi2L: "Live Verified Offer",
      kpi2N: "DAMAC DDA_9_903 · 21 Dec",
      kpi3L: "Lowest AED / Sqft",
      kpi3N: "Titania · -16.6% vs Majan",
      kpi4L: "Est. Net Monthly CF",
      kpi4N: "DDA_9_903 after mortgage*",
      optKicker: "Co-Validated Shortlist",
      optTitle: "3 Provisional Finalists (Strictly Off-Plan)",
      optDesc: "Transparent status badges distinguish our live individual offer (DDA_9_903) from candidates pending live unit confirmation. Zero launch prices presented as guaranteed stock.",
      matrixKicker: "Side-by-Side Comparison",
      matrixTitle: "Executive Matrix & Weighted Score",
      matrixDesc: "Scores reflect analytical judgment (not DXBInteract statistics). Switch AED / USD inside the menu.",
      simKicker: "4-Pillar Financial Simulator",
      simTitle: "Today's Cash · Build · Handover Value · Post-Mortgage Cashflow",
      simDesc: "Illustrative scenarios (Adverse −5%, Conservative 4%, Base 8%, Optimistic 11.2% CAGR) plus 25-year Emirati mortgage modeling at 4.5% — estimates, not financial advice or guaranteed returns.",
      trendKicker: "Real DLD Historical Trend (2023–2026)",
      trendTitle: "DAMAC Hills vs Majan Median AED/sqft",
      trendDesc: "DAMAC Hills grew +37.3% cumulatively (~11.2% CAGR) with lower 2027–2029 oversupply risk than DLRC/Majan.",
      galKicker: "Visual Due Diligence",
      galTitle: "Architecture, Interiors & 2BR Floor Plans",
      galDesc: "Tap any visual or official DAMAC District 2BR layout to inspect full resolution.",
      audKicker: "Due Diligence & Pending Verification",
      audTitle: "Audit Notes, Disney Catalyst & Excluded Projects",
      navOverview: "3 Finalists Ranking",
      navMatrix: "Matrix & Weighted Score",
      navSim: "Cashflow & Mortgage Sim",
      navTrend: "DLD 2023–2026 Trends",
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
      lblCompare: "Weighted Advisory Score & Handover Gain",
      scenAdv: "Adverse −5%",
      scenCon: "Conserv. 4%",
      scenBase: "Base 8%",
      scenOpt: "Optim. 11.2%",
      btnReserve: "Inspect Cashflow",
      accPlan: "Payment Plan & Schedule",
      accData: "Market Data & Reliability",
      thMetric: "Metric",
      footerNote: "Prepared exclusively for Maitha · Co-validated 21 Dec 2026 · Not financial advice; all projections are illustrative scenarios, not guaranteed returns.",
      drawerTitle: "Navigation & Controls"
    },
    ar: {
      brandSub: "استشارات خاصة · ميثاء",
      eyebrow: "أفضل 3 خيارات مؤقتة · تحقق 21 ديسمبر 2026 · أولوية أبوظبي",
      heroTitle: "ثلاث فرص قيد الإنشاء لشقق غرفتين لميثاء",
      heroSub: "تحليل مشترك يستند إلى صفقات دائرة الأراضي بدبي وبيانات ADREC/DARI بأبوظبي وعروض المطورين الرسمية — يوضح السيولة المطلوبة اليوم وأثناء الإنشاء وقيمة التسليم وصافي التدفق الشهري بعد التمويل.",
      chip1: "أولوية أبوظبي · غرفتين ≤ 2 مليون",
      chip2: "عرض مباشر (DDA_9_903)",
      chip3: "خياران بانتظار تأكيد الوحدة",
      chip4: "محاكاة تمويل للمواطنين",
      ctaPrimary: "عرض الترتيب",
      ctaSecondary: "محاكي التدفق والتمويل",
      kpi1L: "أعلى تقييم مرجح",
      kpi1N: "غرناطة 2 · أبوظبي",
      kpi2L: "عرض فردي مباشر",
      kpi2N: "داماك DDA_9_903 · 21 ديسمبر",
      kpi3L: "أقل سعر للقدم²",
      kpi3N: "تيتانيا · أقل بـ 16.6% من مجان",
      kpi4L: "صافي التدفق الشهري*",
      kpi4N: "DDA_9_903 بعد القسط",
      optKicker: "القائمة المختارة المشتركة",
      optTitle: "3 خيارات نهائية مؤقتة (قيد الإنشاء فقط)",
      optDesc: "شارات شفافية تميز العرض المباشر (DDA_9_903) عن الوحدات التي تنتظر تأكيد الحجز المباشر مع المطور.",
      matrixKicker: "مقارنة جنبًا إلى جنب",
      matrixTitle: "المصفوفة التنفيذية والتقييم المرجح",
      matrixDesc: "التقييمات تعبر عن تقدير تحليلي وليست إحصاءات رسمية. بدّل العملة من القائمة.",
      simKicker: "محاكي الأعمدة المالية الأربعة",
      simTitle: "دفعة اليوم · الإنشاء · قيمة التسليم · التدفق بعد التمويل",
      simDesc: "سيناريوهات توضيحية (سلبي −5%، متحفظ 4%، أساسي 8%، متفائل 11.2%) مع تمويل لمدة 25 عامًا بفائدة 4.5% — تقديرات وليست نصيحة مالية أو عوائد مضمونة.",
      trendKicker: "الاتجاه التاريخي لصفقات دبي (2023–2026)",
      trendTitle: "مقارنة داماك هيلز ومجان (درهم/قدم²)",
      trendDesc: "نمت داماك هيلز بنسبة 37.3% تراكميًا (نحو 11.2% سنويًا) مع مخاطر فائض عرض أقل من DLRC ومجان.",
      galKicker: "الفحص البصري والمخططات",
      galTitle: "العمارة، التصميم الداخلي ومخططات الغرفتين",
      galDesc: "اضغط على أي صورة أو مخطط لعرضه بالحجم الكامل.",
      audKicker: "التدقيق وقائمة التحقق المعلقة",
      audTitle: "ملاحظات التدقيق، محفز ديزني والمشاريع المستبعدة",
      navOverview: "ترتيب الخيارات الثلاثة",
      navMatrix: "المصفوفة والتقييم",
      navSim: "محاكي التدفق والتمويل",
      navTrend: "اتجاهات 2023–2026",
      navGallery: "الصور والمخططات",
      navAudit: "التدقيق والاستبعادات",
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
      lblCompare: "التقييم المرجح ومقارنة الربح عند التسليم",
      scenAdv: "سلبي −5%",
      scenCon: "متحفظ 4%",
      scenBase: "أساسي 8%",
      scenOpt: "متفائل 11.2%",
      btnReserve: "فحص التدفق النقدي",
      accPlan: "خطة الدفع والجدول",
      accData: "بيانات السوق والموثوقية",
      thMetric: "المعيار",
      footerNote: "تقرير أُعدّ خصيصًا لميثاء · تحقق مشترك 21 ديسمبر 2026 · ليست نصيحة مالية؛ جميع الأرقام سيناريوهات تقديرية وليست مضمونة.",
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

    const wrap = document.getElementById("sim-compare-bars");
    wrap.innerHTML = Object.values(PROJECTS)
      .map((proj) => {
        const name = state.lang === "ar" ? proj.nameAr : proj.nameEn;
        return `
          <div>
            <div class="bar-row-head">
              <span>${name}</span>
              <span>${proj.score.toFixed(1)} / 100</span>
            </div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${proj.score.toFixed(1)}%"></div>
            </div>
          </div>`;
      })
      .join("");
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
