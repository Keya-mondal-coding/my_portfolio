const METRIC_PRESETS = {
  revenue: {
    title: "Quarterly Revenue Trend",
    main: "$1.42M",
    delta: "+18.4%",
    tool: "Power BI",
    bars: [
      { label: "Q1", pct: 46 },
      { label: "Q2", pct: 58 },
      { label: "Q3", pct: 64 },
      { label: "Q4", pct: 78 },
      { label: "Q1*", pct: 84 },
      { label: "Q2*", pct: 95 },
    ],
  },
  retention: {
    title: "90-Day Cohort Retention",
    main: "84.6%",
    delta: "+6.2 pts",
    tool: "Pandas / NumPy",
    bars: [
      { label: "M1", pct: 92 },
      { label: "M2", pct: 86 },
      { label: "M3", pct: 81 },
      { label: "M4", pct: 79 },
      { label: "M5", pct: 83 },
      { label: "M6", pct: 88 },
    ],
  },
  efficiency: {
    title: "Reporting Time Saved",
    main: "11.5 hrs/wk",
    delta: "-74% manual",
    tool: "Excel + PQ",
    bars: [
      { label: "W1", pct: 35 },
      { label: "W2", pct: 52 },
      { label: "W3", pct: 68 },
      { label: "W4", pct: 76 },
      { label: "W5", pct: 89 },
      { label: "W6", pct: 96 },
    ],
  },
};

const CASE_STUDIES = [
  {
    badge: "Power BI · DAX · Star Schema",
    title: "Executive Sales & Margin Intelligence",
    summary:
      "Multi-page Power BI dashboard designed to give leadership instant visibility into regional revenue, margin leakage, and top-performing SKUs.",
    problem:
      "Weekly sales numbers lived across disconnected CSV exports and manual spreadsheets, making regional margin comparisons slow and error-prone.",
    approach:
      "Modeled a clean Star Schema (FactSales + DimDate, DimProduct, DimRegion), wrote DAX time-intelligence measures (YoY, MoM, Rolling 90D), and added drill-through pages.",
    impact:
      "Sample placeholder: Reduced weekly reporting prep from ~6 hours to automated refresh and surfaced 3 underperforming product lines.",
    tags: ["Power BI", "DAX", "Power Query", "Star Schema"],
  },
  {
    badge: "Python · Pandas · NumPy",
    title: "Customer Churn & RFM Segmentation",
    summary:
      "End-to-end exploratory analysis and RFM (Recency, Frequency, Monetary) customer scoring built in Python.",
    problem:
      "Raw transaction logs contained duplicate orders, missing customer IDs, and inconsistent date formats that blocked retention reporting.",
    approach:
      "Built a reproducible Pandas & NumPy cleaning pipeline, engineered RFM quantiles, and visualized churn cohorts to flag at-risk high-value customers.",
    impact:
      "Sample placeholder: Identified the top 20% revenue-driving segment and isolated key drop-off windows after purchase #2.",
    tags: ["Python", "Pandas", "NumPy", "Cohort Analysis"],
  },
  {
    badge: "Microsoft Excel · Power Query",
    title: "Automated Inventory & Ops Tracker",
    summary:
      "Dynamic Excel reporting workbook that ingests raw warehouse exports and flags reorder thresholds automatically.",
    problem:
      "Operations teams spent hours manually matching SKU stock levels with VLOOKUPs across multiple tabs each Monday.",
    approach:
      "Replaced manual copy-paste with Power Query ingestion, XLOOKUP relationships, conditional alert rules, and an executive Pivot summary.",
    impact:
      "Sample placeholder: Cut weekly workbook refresh time by >70% and eliminated formula-breakage errors.",
    tags: ["Excel", "Power Query", "XLOOKUP", "Pivot Tables"],
  },
  {
    badge: "Python · Statistical EDA",
    title: "E-Commerce Funnel & A/B Test Study",
    summary:
      "Conversion funnel breakdown and statistical A/B test evaluation comparing two checkout flows.",
    problem:
      "Product stakeholders saw high cart abandonment but didn't know which step caused the biggest drop-off or whether a UI test was statistically significant.",
    approach:
      "Aggregated session events in Pandas, computed step-to-step conversion rates, and ran hypothesis tests with NumPy to validate lift.",
    impact:
      "Sample placeholder: Pinpointed a 28% drop-off at shipping calculation and validated a +4.1% checkout lift at 95% confidence.",
    tags: ["Python", "NumPy", "Seaborn", "A/B Testing"],
  },
];

// Interactive Hero Mini-Dashboard
const chartTitle = document.getElementById("chartTitle");
const kpiMain = document.getElementById("kpiMain");
const kpiDelta = document.getElementById("kpiDelta");
const kpiTool = document.getElementById("kpiTool");
const miniChartBars = document.getElementById("miniChartBars");
const dashTabs = document.querySelectorAll(".dash-tab");

function renderMiniChart(key) {
  const data = METRIC_PRESETS[key];
  if (!data || !miniChartBars) return;

  chartTitle.textContent = data.title;
  kpiMain.textContent = data.main;
  kpiDelta.textContent = data.delta;
  kpiTool.textContent = data.tool;

  miniChartBars.innerHTML = data.bars
    .map(
      (b) => `
      <div class="chart-col">
        <div class="chart-bar" style="height: ${b.pct}%"></div>
        <span class="chart-label">${b.label}</span>
      </div>
    `
    )
    .join("");
}

dashTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    dashTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    renderMiniChart(tab.dataset.metric);
  });
});

renderMiniChart("revenue");

// Project Filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
    });
  });
});

// Case Study Modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalProblem = document.getElementById("modalProblem");
const modalApproach = document.getElementById("modalApproach");
const modalImpact = document.getElementById("modalImpact");
const modalTags = document.getElementById("modalTags");

function openCaseStudy(index) {
  const item = CASE_STUDIES[index];
  if (!item || !modal) return;

  modalBadge.textContent = item.badge;
  modalTitle.textContent = item.title;
  modalSummary.textContent = item.summary;
  modalProblem.textContent = item.problem;
  modalApproach.textContent = item.approach;
  modalImpact.textContent = item.impact;
  modalTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join("");

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCaseStudy() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const id = Number(card.dataset.projectId);
    openCaseStudy(id);
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeCaseStudy);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCaseStudy();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (modal && !modal.hidden) closeCaseStudy();
    if (certModal && !certModal.hidden) closeCertModal();
  }
});

// Certificate PDF Viewer Modal
const certModal = document.getElementById("certModal");
const certModalClose = document.getElementById("certModalClose");
const certModalTitle = document.getElementById("certModalTitle");
const certModalFrame = document.getElementById("certModalFrame");
const certModalLink = document.getElementById("certModalLink");
const certPreviewBtns = document.querySelectorAll(".cert-preview-btn");

function openCertModal(title, pdfUrl) {
  if (!certModal) return;
  certModalTitle.textContent = title;
  certModalFrame.src = `${pdfUrl}#toolbar=0`;
  certModalLink.href = pdfUrl;
  certModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCertModal() {
  if (!certModal) return;
  certModal.hidden = true;
  certModalFrame.src = "";
  document.body.style.overflow = "";
}

certPreviewBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    openCertModal(btn.dataset.title, btn.dataset.pdf);
  });
});

if (certModalClose) {
  certModalClose.addEventListener("click", closeCertModal);
}

if (certModal) {
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertModal();
  });
}
