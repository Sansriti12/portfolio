export const profile = {
  name: "Sansriti Dubey",
  headline: "Data & Business Analyst | MSc Data Science Candidate",
  subheadline:
    "B.Sc. Computer Science graduate (9.1 CGPA) & M.Sc. Data Science candidate with 6 months of industry experience at Janmabhoomi Group of Newspapers. I bridge SQL/Python analytics, Excel modeling, and stakeholder requirements into clear business decisions.",
  location: "Mumbai, Maharashtra, India · Open to Remote",
  email: "sansritidubey49@gmail.com",
  phone: "+91 9321786622",
  linkedin: "https://www.linkedin.com/in/sansritidubey",
  github: "https://github.com/Sansriti12",
  stats: [
    { label: "Excel Records Analyzed", value: "1,000+" },
    { label: "Business Systems Delivered", value: "8+" },
    { label: "BSc CS Sem 6 CGPA", value: "9.1" },
    { label: "Industry Experience", value: "6+ Mo" },
  ],
};

export const methodology = [
  {
    step: "01",
    title: "Requirements & KPIs",
    role: "Business Analysis",
    desc: "Translate stakeholder goals into BRD/FRD specs, user stories, process flows, and measurable KPIs.",
  },
  {
    step: "02",
    title: "Data Cleaning & Modeling",
    role: "Excel & SQL",
    desc: "Deduplicate raw records, standardize categories, and structure clean tables for reliable reporting.",
  },
  {
    step: "03",
    title: "EDA & Pivot Analysis",
    role: "Data Analytics",
    desc: "Use Pivot Tables, Pandas, and NumPy to uncover demographic segments, conversion rates, and drivers.",
  },
  {
    step: "04",
    title: "BI & Decision Support",
    role: "Visualization",
    desc: "Deliver interactive dashboards with slicers and clear, data-backed recommendations.",
  },
];

export const experience = [
  {
    role: "Junior Web Developer — Business Systems & Data Workflows",
    company: "Janmabhoomi Group of Newspapers",
    period: "6 Months · 2026",
    location: "Mumbai, India",
    badge: "BA / Data Impact",
    bullets: [
      "Gathered and translated editorial, event, and internal operational requirements into 8+ structured business portals and digital workflows.",
      "Designed multi-category content, directory, and fulfillment data schemas to standardize intake validation and improve internal tracking.",
      "Partnered with cross-functional stakeholders to conduct UAT, refine user journeys, and resolve data-display edge cases prior to release.",
      "Accelerated dashboard and portal prototyping cycles by ~40%, reducing stakeholder feedback turnaround time.",
    ],
  },
  {
    role: "Admin Executive — Operations & Data Reporting",
    company: "Covo Del Bambino",
    period: "Jan 2025 – Present",
    location: "Mumbai, India",
    badge: "Operations & KPIs",
    bullets: [
      "Managed structured student & attendance records for 150+ students with 99%+ data accuracy, reducing manual reporting follow-ups by ~30%.",
      "Coordinated scheduling, operational documentation, and weekly status reporting across staff, parents, and management stakeholders.",
      "Standardized daily administrative tracking templates to eliminate duplicate data entry and improve turnaround.",
    ],
  },
];

export const education = [
  {
    degree: "M.Sc. in Data Science",
    institution: "R.D. & S.H. National College, Mumbai",
    period: "Pursuing · Expected June 2028",
    status: "In Progress",
    highlights:
      "Focusing on statistical modeling, data mining, business intelligence, and machine learning applications.",
  },
  {
    degree: "B.Sc. in Computer Science",
    institution: "R.D. & S.H. National College & S.W.A. Science College, Mumbai",
    period: "2023 – April 2026",
    status: "Completed · CGPA 9.1",
    highlights:
      "Secured 3rd Rank in First Year B.Sc. CS. Core coursework in DBMS, MySQL, Python, OOP, and Web Technologies.",
  },
];

export const skillGroups = [
  {
    title: "Data & BI Tools",
    items: [
      "MySQL (CTEs, Window Functions)",
      "Power BI",
      "Tableau",
      "Advanced Excel (Pivot Tables, XLOOKUP, Power Query)",
    ],
  },
  {
    title: "Python & Analytics",
    items: [
      "Python",
      "Pandas & NumPy",
      "Exploratory Data Analysis (EDA)",
      "Data Cleaning & Validation",
      "ML Fundamentals",
    ],
  },
  {
    title: "Business Analysis",
    items: [
      "BRD / FRD Documentation",
      "User Stories & UAT",
      "KPI & Metric Design",
      "Gap Analysis",
      "Process Mapping",
    ],
  },
  {
    title: "Technical & Automation Stack",
    items: [
      "HTML5 / CSS3 / TypeScript",
      "React & Tailwind CSS",
      "REST APIs & JSON",
      "Git & GitHub",
    ],
  },
];

export const projects = [
  {
    id: "bike-sales-excel",
    title: "Bike Sales Data Analysis — Interactive Excel Dashboard",
    category: "da",
    status: "Verified Workbook",
    badge: "Excel Analytics · 1,000 Customer Records",
    summary:
      "Cleaned 1,026 raw customer records to 1,000 unique rows and built 3 Pivot Tables + an interactive Excel dashboard analyzing income, age brackets, and commute purchase drivers.",
    metric:
      "48.1% overall purchase rate (481/1,000); Middle Age drove 80.7% of all sales",
    tags: ["Excel", "Pivot Tables", "Data Cleaning", "Slicers"],
    github: "https://github.com/Sansriti12/bike_sales_excel-dashboard",
    dashboardPdf: "/bike-sales-dashboard.pdf",
    workbookUrl: "/bike-sales-workbook.xlsx",
    codeTabLabel: "Excel Formulas & Output",
    pipeline: [
      "1,026 Raw Rows",
      "Deduplicate (1,000)",
      "IF Age Brackets",
      "3 Pivots & Slicers",
    ],
    problem:
      "Raw bike buyer records contained 26 duplicate entries and inconsistent shorthand labels (M/S, F/M, 10+ Miles), making demographic and commute-based segmentation unreliable.",
    methodology:
      "Removed 26 duplicates in Working sheet, standardized categorical labels, engineered Age Brackets via a blank-safe IF formula, and linked 3 Pivot Tables to an interactive dashboard with Marital Status, Region, and Education slicers.",
    insights: [
      "Middle-aged customers (31–55) accounted for 388 of 481 total bike purchases (80.7% of buyers, 54.0% conversion).",
      "Buyers averaged $57,963 income vs. $54,875 for non-buyers (Male buyers avg $60,124; Female buyers avg $55,774).",
      "0–1 Miles led in volume (200 buyers, 54.6% conversion) and 2–5 Miles peaked in conversion (58.6%), while 1–2 Miles converted at 45.6% (below the 48.1% average) and 10+ Miles dropped to 29.7%.",
    ],
    recommendation:
      "Focus targeted marketing campaigns specifically on the 0–1 Miles (54.6% conversion) and 2–5 Miles (58.6% conversion) commute groups, as well as middle-aged buyers (31–55, 54.0% conversion).",
    snippetTitle: "Blank-Safe Excel Formula & Actual Pivot Table Output",
    snippet: `=IF(OR(ISBLANK(L2),NOT(ISNUMBER(L2))),"Invalid",IF(L2>55,"Old Age",IF(L2>=31,"Middle Age","Under 31")))

Pivot Table Summary (1,000 Unique Customers):
- Overall Purchased Bike: 481 Yes (48.1%) | 519 No (51.9%)
- Avg Buyer Income: $57,963 (Male: $60,124 | Female: $55,774)
- Commute 0-1 Miles: 200 / 366 (54.6%)
- Commute 1-2 Miles:  77 / 169 (45.6%)
- Commute 2-5 Miles:  95 / 162 (58.6%)
- Commute 5-10 Miles: 76 / 192 (39.6%)
- Commute 10+ Miles:  33 / 111 (29.7%)`,
    chartTitle: "Bike Purchase Rate by Commute Distance",
    yAxisLabel: "Purchase rate (%)",
    chartNote:
      "Measured directly from the Bike Sales Excel workbook (1,000 cleaned customer records, 481 buyers).",
    chartData: [
      { stage: "0-1 Mi", score: 54.6 },
      { stage: "1-2 Mi", score: 45.6 },
      { stage: "2-5 Mi", score: 58.6 },
      { stage: "5-10 Mi", score: 39.6 },
      { stage: "10+ Mi", score: 29.7 },
    ],
  },
];
