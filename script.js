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
    badge: "Power BI · DAX",
    title: "Retail Sales Performance Dashboard",
    summary:
      "Interactive Power BI dashboard analyzing 2 years of retail sales data (50,000+ records) across 12 regions.",
    problem:
      "Manual weekly retail reporting across 12 regions was time-consuming and lacked clear visibility into YoY growth and underperforming areas.",
    approach:
      "Designed DAX measures for YoY growth, regional performance, and top-product tracking, and presented findings to a simulated stakeholder panel.",
    impact:
      "Cut manual reporting time by 70% and identified 3 underperforming regions for targeted promotional campaigns.",
    tags: ["Power BI", "DAX", "50,000+ Records", "12 Regions"],
  },
  {
    badge: "SQL · MySQL",
    title: "Customer Churn Analysis",
    summary:
      "Relational customer churn analysis across 5 tables in MySQL using window functions and Common Table Expressions (CTEs).",
    problem:
      "Customer behavior, transaction history, and support tickets were spread across 5 relational tables without unified churn-risk indicators.",
    approach:
      "Joined customers, transactions, and support tickets in MySQL; wrote optimized queries with window functions and CTEs to compute customer lifetime value (CLV) and churn drivers.",
    impact:
      "Identified key churn drivers, informing a targeted retention strategy estimated to reduce churn by 15%.",
    tags: ["SQL", "MySQL", "Window Functions", "CTEs"],
  },
  {
    badge: "Microsoft Excel · Pivot Tables",
    title: "HR Attrition & Workforce Analysis",
    summary:
      "Automated HR attrition-tracking workbook analyzing 1,200+ employee records with Pivot Tables, VLOOKUP, and dynamic charts.",
    problem:
      "HR attrition tracking across departments relied on manual spreadsheet consolidation, slowing down workforce reviews.",
    approach:
      "Cleaned and structured 1,200+ employee records in Excel using Pivot Tables, VLOOKUP, conditional formatting, and dynamic visual charts.",
    impact:
      "Reduced manual reporting effort by 60% and surfaced department-wise attrition trends that supported a revised retention policy.",
    tags: ["Excel", "Pivot Tables", "VLOOKUP", "Conditional Formatting"],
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
