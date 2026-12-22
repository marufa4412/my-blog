/* Project, skill and UI logic for the professional portfolio.
   To edit a project, change its object in `projects`. Covers: `img` (file in ./assets) or a generated cover. */

const projects = [
  {
    id: "landgap", cat: "research", label: "Capstone research · Sole author",
    title: "Income and the Agricultural Land Gap in Asia",
    summary: "Panel study of agricultural land demand versus measured biocapacity in 14 Asian economies, 2000–2022, now a manuscript under review.",
    tags: ["Panel data", "Two-way FE", "Wild cluster bootstrap", "Python"],
    badge: "Manuscript under review",
    img: "assets/landgap.jpg", contain: true,
    problem: "National ecological deficits are used to signal agricultural pressure, but they combine demand and capacity, and hide whether the pressure falls on cropland or grazing land.",
    method: "322 country-year observations from the National Footprint and Biocapacity Accounts, FAOSTAT and Our World in Data. Two-way fixed effects, a stacked country-margin-year model for the cross-margin difference, an exact wild cluster bootstrap for 14 clusters, and a common-correlated-effects check.",
    outcome: "Demand grew 48.1% against 30.5% for measured biocapacity, lifting the demand-to-capacity ratio from 1.12 to 1.28. Cropland biocapacity co-moves with income far more than grazing biocapacity (difference −0.517, 95% CI −0.604 to −0.431), but 85.5% of that runs through the accounts' yield factor. Demand explains 92.8% of the variance contribution to annual gap change."
  },
  {
    id: "green", cat: "research", label: "Applied Decision Modeling · Co-authored",
    title: "Financial Access & Sustainable Green Development",
    summary: "Firm-level study of 998 Bangladeshi firms on how finance becomes sustainability through green finance use and ESG adoption.",
    tags: ["WBES 2022", "Robust OLS", "Sequential mediation"],
    img: "assets/green.jpg", contain: true, link: "../research/financial-access-green-development/index.html",
    problem: "Does access to finance lead private firms in Bangladesh to sustainable green development, and through which mechanisms?",
    method: "World Bank Enterprise Survey Bangladesh 2022, 998 formal manufacturing and service firms. Robust OLS with HC1 errors and sequential mediation with 5,000 bootstrap resamples (full model R² = 0.547). Co-authored with Jahin Afrin Ahona.",
    outcome: "Financial access was associated with green finance use (b = 0.347, p < .001) and sustainable green development (b = 0.083, p = .015). ESG adoption was the strongest correlate (b = 0.179, p < .001). The full chain was supported (indirect effect 0.0051, 95% CI [0.0018, 0.0097]). Cross-sectional data, so associations only."
  },
  {
    id: "dark", cat: "research", label: "Advanced Analytics · Group research",
    title: "Dark UI Cues, FOMO & Impulse Buying",
    summary: "Survey research on how manipulative e-commerce interface cues relate to fear of missing out and impulse buying among Bangladeshi consumers.",
    tags: ["SmartPLS 4", "PLS-SEM", "Survey design", "S-O-R"],
    cover: ["#3b1d5e", "#b23a6b"], coverText: "N = 154 · PLS-SEM", link: "../research/dark-ui-fomo/index.html",
    problem: "How are perceived dark UI cues (urgency, scarcity, interface pressure) associated with FOMO and online impulse buying?",
    method: "Designed a survey under the Stimulus–Organism–Response framework, purified a 28-item instrument and analysed 154 valid responses with PLS-SEM and 5,000 bootstrap resamples.",
    outcome: "Dark UI cues were strongly associated with FOMO (β = 0.557, p < .001), with a significant indirect association with impulse buying through FOMO (β = 0.317, p < .001)."
  },
  {
    id: "quickpick", cat: "business", label: "E-Business · BizHackathon 2 · Group",
    title: "QuickPick: WordPress Pre-ordering Store",
    summary: "A mobile WooCommerce store that lets students pre-order lunch at a UIU food-court kitchen, with a full ROI case for the vendor.",
    tags: ["WordPress", "WooCommerce", "ROI", "NPV", "Break-even"],
    img: "assets/quickpick.jpg",
    problem: "Popular dishes at Khan's Kitchen sell out between 12:30 and 2:30 pm, so late students miss lunch and the kitchen loses sales it never records.",
    method: "Built a QR-linked WooCommerce store with a 10:30 am order cut-off, 10-minute pickup slots and an automatic prep list, paid by cash or bKash. Modelled one-order economics, investment, break-even, payback, ROI and NPV, with explicit assumptions and a stop rule.",
    outcome: "Projected (not realised): a Tk 1,08,700 investment breaks even at 27 orders a day, pays back in month 12 and returns about 293% over three years, with an NPV of Tk 2.34 lakh at 12%. At 60% of base volume, payback moves to month 26."
  },
  {
    id: "shwapno", cat: "analytics", label: "E-Business · Group report",
    title: "Feasibility Analysis: Investing in Shwapno",
    summary: "Investment feasibility study of Bangladesh's largest organised grocery retailer and its e-commerce options for 2026–2031.",
    tags: ["Financial analysis", "Market research", "Peer benchmarking"],
    cover: ["#0f3d3e", "#2a8c7d"], coverText: "961 outlets · FY2024–25",
    problem: "Should a foreign venture capital firm invest in Shwapno (ACI Logistics Limited) as a digital-commerce play?",
    method: "Analysed FY2024–25 financials, market and macroeconomic context, digital infrastructure and capital needs, and benchmarked peers including DMart, Chaldal and Bazaar Technologies.",
    outcome: "EBIT of Tk 21.38 crore against Tk 292.59 crore of finance costs showed a balance-sheet restructuring rather than a technology investment. Recommended against direct equity, and for a merchant-facing B2B layer using the 961 outlets as micro-fulfilment nodes."
  },
  {
    id: "ml", cat: "analytics", label: "Advanced Analytics · Coursework",
    title: "Machine Learning for Business Decisions",
    summary: "Four Python notebooks on purchase prediction, market basket analysis, revenue prediction and sales forecasting.",
    tags: ["Python", "scikit-learn", "Logistic regression", "Apriori", "SVR", "Random forest"],
    cover: ["#1d2b5e", "#3c6fd8"], coverText: "4 models · Jupyter",
    problem: "How can common predictive and association-mining methods support everyday business decisions?",
    method: "Logistic regression for customer purchase decisions, Apriori association rules (support, confidence, lift) for product bundles, SVR with an RBF kernel for revenue, and random forest regression for sales.",
    outcome: "Evaluated each model with classification metrics, MAE, MSE, RMSE and R², and documented limits such as overfitting and weak generalisation."
  },
  {
    id: "skygate", cat: "database", label: "Business Database Management",
    title: "SkyGate Airport Operations Database",
    summary: "A relational database in Microsoft Access for a fictional airport, built from a 200-record flight dataset.",
    tags: ["Microsoft Access", "Normalisation", "Forms", "Queries", "Reports"],
    cover: ["#3a2a10", "#c28a2c"], coverText: "4 tables · 200 flights",
    problem: "How can airport, airline, aircraft and flight data be organised for accurate entry, querying and reporting?",
    method: "Moved a flat Excel file into Access, normalised it into Airports, Airlines, Aircraft and Flights tables, set primary and foreign keys with referential integrity, and built data-entry forms with combo boxes.",
    outcome: "Delivered flights-by-airline and flights-by-airport queries with calculated durations, and a formatted Flight Operations Report."
  },
  {
    id: "citycare", cat: "database", label: "Database design · Coursework",
    title: "CityCare Hospital EER Model & SQL",
    summary: "Enhanced entity-relationship model for a hospital system, plus SQL query practice on relational databases.",
    tags: ["EER", "StarUML", "MySQL", "Joins", "Aggregates"],
    img: "assets/eer.jpg", contain: true,
    problem: "How can hospital entities and their subtypes be modelled consistently before building a database?",
    method: "Modelled PERSON, PATIENT, EMPLOYEE and related entities with specialisation and relationships; wrote SQL queries using filters, joins, grouping and aggregate functions.",
    outcome: "A conceptual model ready for implementation and a set of tested SQL queries."
  },
  {
    id: "hrm", cat: "business", label: "Human Resource Management · Group lead",
    title: "HRM Practices of United Group & bKash",
    summary: "Comparative report on recruitment, training, appraisal and compensation at two leading Bangladeshi employers, based on primary data.",
    tags: ["Primary research", "Comparative analysis", "Report writing"],
    cover: ["#4a1531", "#d2557a"], coverText: "United Group × bKash",
    problem: "How do two large Bangladeshi organisations design and run their HRM practices?",
    method: "Collected primary data and reviewed company and academic sources for a five-member team; I compiled and submitted the report on the team's behalf.",
    outcome: "A structured comparison of HRM practices with recommendations, submitted June 2026."
  },
  {
    id: "ecocraft", cat: "business", label: "Entrepreneurship & Marketing · Group",
    title: "EcoCraft: Sustainable Product Venture",
    summary: "Business and marketing plan for handcrafted home products made from corn husks, with physical prototypes shown at a university project show.",
    tags: ["Business plan", "Marketing plan", "Feasibility", "Financial forecast"],
    img: "assets/gantt.jpg", contain: true,
    problem: "Can agricultural waste such as corn husks become affordable, attractive household products?",
    method: "Feasibility analysis, market segmentation, competitor analysis, 4P marketing plan, organogram, Gantt schedule and financial forecasts; built prototypes such as flower arrangements, woven coasters and wall decor.",
    outcome: "Complete business and marketing plans and an exhibition stall. Financial figures are projections."
  },
  {
    id: "solver", cat: "analytics", label: "Applied Decision Modeling · Coursework",
    title: "Optimisation & Financial Modelling in Excel",
    summary: "Linear programming, make-or-buy, investment appraisal and scenario models built in Excel Solver.",
    tags: ["Excel Solver", "Linear programming", "NPV", "Sensitivity"],
    cover: ["#13361f", "#3e9b5b"], coverText: "Solver · Scenarios",
    problem: "How can constraints and financial assumptions guide resource allocation and investment choices?",
    method: "Solved cases including SolarMax, Prime Furniture, Omega make-or-buy, NovaTech and a multi-scenario coal-mining model, plus real-options valuation.",
    outcome: "Structured decision models with sensitivity and scenario analysis."
  },
  {
    id: "payments", cat: "research", label: "FinTech · Group research, ongoing",
    title: "Why Digital Payment Safety Varies Across Countries",
    summary: "Cross-country study of scam exposure using Global Findex 2025, World Bank WDI and the ITU Global Cybersecurity Index 2024.",
    tags: ["Global Findex 2025", "Weighted logit", "Fixed effects"],
    cover: ["#102a43", "#2f7fb8"], coverText: "75 economies",
    problem: "Do internet use, digital payments and mobile money raise scam exposure, and does national cybersecurity protect users?",
    method: "Merged Findex 2025, WDI and ITU GCI 2024 data. Pilot survey-weighted logits with economy fixed effects and clustered errors on 58,949 respondents in 69 economies.",
    outcome: "Pilot: internet use (OR 1.58), digital payments (OR 1.44) and mobile money (OR 1.24) were associated with higher scam contact; national cybersecurity scores did not reduce losses. Full models are in progress."
  }
];

const skills = {
  "Analytics & BI": [["Microsoft Excel", "PivotTables, Solver, forecasting"], ["Power BI", "Certified, UniAthena"], ["Data cleaning", "Panel and survey data"], ["Dashboards & KPIs", "Data storytelling"]],
  "Statistics & research": [["PLS-SEM", "SmartPLS 4"], ["Panel econometrics", "Fixed effects, bootstrap"], ["Regression & mediation", "OLS, logit"], ["Survey design", "Sampling, reliability, validity"], ["Hypothesis testing", "Chi-square, t-tests"], ["Literature review", "Research design"]],
  "Programming": [["Python", "pandas, NumPy, scikit-learn"], ["R", "Descriptives, visualisation, SEM"], ["SQL", "MySQL, joins, aggregates"], ["Jupyter Notebook", "Reproducible analysis"]],
  "Databases": [["Relational design", "Keys, normalisation"], ["Microsoft Access", "Forms, queries, reports"], ["MySQL Workbench", "Schemas, ER models"], ["EER modelling", "StarUML"]],
  "Web & digital business": [["WordPress", "Site development"], ["WooCommerce", "Online store setup"], ["Elementor & Woostify", "Page building, themes"], ["LocalWP & Pantheon", "Local builds, hosting"], ["Business model canvas", "E-business planning"]],
  "Finance": [["Financial analysis", "Ratios, feasibility"], ["Investment appraisal", "NPV, ROI, payback"], ["Scenario & sensitivity", "Decision models"], ["Break-even analysis", "Business plans"]]
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function cover(p) {
  if (p.img) return `<div class="p-cover${p.contain ? " contain" : ""}"><img src="${p.img}" alt="${esc(p.title)}" loading="lazy"></div>`;
  const [a, b] = p.cover;
  return `<div class="p-cover" style="background:linear-gradient(135deg,${a},${b})"><div class="gen"><small>${esc(p.label.split(" · ")[0])}</small><b>${esc(p.coverText)}</b></div></div>`;
}

function renderProjects(filter = "all") {
  const rows = projects.filter(p => filter === "all" || p.cat === filter);
  $("#projectsGrid").innerHTML = rows.map(p => `
    <article class="p-card">
      ${cover(p)}
      <div class="p-body">
        <span class="mono-label">${esc(p.label)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="p-tags">${p.tags.slice(0, 3).map(esc).join(" · ")}${p.tags.length > 3 ? ` · +${p.tags.length - 3}` : ""}</div>
        ${p.badge ? `<div class="p-badge">✦ ${esc(p.badge)}</div>` : ""}
        <div class="p-links">
          <button type="button" data-project="${p.id}">Case study →</button>
          ${p.link ? `<a class="plain" href="${p.link}">Full write-up ↗</a>` : ""}
        </div>
      </div>
    </article>`).join("");
}

function openProject(id) {
  const p = projects.find(x => x.id === id);
  if (!p) return;
  $("#detailsContent").innerHTML = `
    <span class="mono-label">${esc(p.label)}</span>
    <h2 id="dlgTitle">${esc(p.title)}</h2>
    <p>${esc(p.summary)}</p>
    <h4>Problem</h4><p>${esc(p.problem)}</p>
    <h4>Approach</h4><p>${esc(p.method)}</p>
    <h4>Results</h4><p>${esc(p.outcome)}</p>
    <h4>Tools & methods</h4><div class="chips">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    ${p.link ? `<p style="margin-top:20px"><a class="text-link" href="${p.link}">Read the full case study →</a></p>` : ""}
    ${p.img ? `<img src="${p.img}" alt="" loading="lazy">` : ""}`;
  $("#detailsDialog").showModal();
}

function renderSkills(active) {
  const names = Object.keys(skills);
  active = active || names[0];
  $("#skillTabs").innerHTML = names.map(n => `<button type="button" role="tab" class="skill-tab" aria-selected="${n === active}" data-group="${esc(n)}">${esc(n)}<small>${skills[n].length}</small></button>`).join("");
  $("#skillPanel").innerHTML = skills[active].map(([n, d]) => `<div class="skill-tile"><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderSkills();

  document.querySelectorAll(".filter").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    renderProjects(b.dataset.filter);
  }));
  $("#projectsGrid").addEventListener("click", e => {
    const b = e.target.closest("button[data-project]");
    if (b) openProject(b.dataset.project);
  });
  $("#skillTabs").addEventListener("click", e => {
    const b = e.target.closest("button[data-group]");
    if (b) renderSkills(b.dataset.group);
  });

  const dlg = $("#detailsDialog");
  $("#closeDialog").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  const menu = $("#menuBtn"), nav = $("#navMenu");
  menu.addEventListener("click", () => { const o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(o)); });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }));

  $("#themeBtn").addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("ma-theme", next); } catch (e) {}
  });

  const copy = $("#copyEmail");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = "Copied"; }
    catch (e) { copy.textContent = "Select and copy"; }
    setTimeout(() => (copy.textContent = "Copy"), 1800);
  });

  $("#year").textContent = new Date().getFullYear();
});
