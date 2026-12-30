export const profile = {
  name: "Sansriti Dubey",
  headline: "Data & Business Analyst | MSc Data Science Candidate",
  subheadline:
    "B.Sc. Computer Science graduate, now pursuing M.Sc. Data Science. In 6 months at Janmabhoomi Group, I turned stakeholder requirements into digital portals and workflows. Seeking entry-level Data Analyst or Business Analyst roles using SQL, Excel, Python and Power BI.",
  location: "Mumbai, Maharashtra, India · Open to Remote",
  email: "sansritidubey49@gmail.com",
  phone: "+91 9321786622",
  linkedin: "https://www.linkedin.com/in/sansritidubey",
  github: "https://github.com/Sansriti12",
  stats: [
    { label: "BSc CS CGPA", value: "9.4" },
    { label: "FY BSc CS Rank", value: "3rd" },
    { label: "Industry Experience", value: "6 Mo" },
    { label: "MSc Data Science", value: "2028" },
  ],
};

export const methodology = [
  {
    step: "01",
    title: "Requirements & KPIs",
    role: "Business Analysis",
    desc: "Translate stakeholder goals into clear requirements, process flows, and measurable KPIs.",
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
    desc: "Deliver interactive dashboards with slicers and data-backed recommendations.",
  },
];

export const experience = [
  {
    role: "Junior Web Developer — Business Systems & Data Workflows",
    company: "Janmabhoomi Group of Newspapers",
    period: "6 Months · 2026",
    location: "Mumbai, India",
    badge: "BA / Data Focus",
    bullets: [
      "Gathered and translated editorial, event, and internal operational requirements into structured company web portals and digital workflows.",
      "Designed multi-category content, directory, and fulfillment data schemas to standardize intake validation and improve internal tracking.",
      "Partnered with cross-functional stakeholders to conduct UAT, refine user journeys, and resolve data-display edge cases prior to release.",
      "Streamlined dashboard and portal prototyping cycles, reducing stakeholder feedback turnaround time.",
    ],
  },
  {
    role: "Admin Executive — Operations & Data Reporting",
    company: "Covo Del Bambino",
    period: "Jan 2025 – June 2026",
    location: "Mumbai, India",
    badge: "Operations & KPIs",
    bullets: [
      "Managed structured student records, attendance logs, and operational documentation to support accurate daily reporting.",
      "Coordinated scheduling, operational documentation, and weekly status reporting across staff, parents, and management stakeholders.",
      "Standardized daily administrative tracking templates to eliminate duplicate data entry and reduce manual follow-ups.",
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
    status: "Completed · 9.4 CGPA",
    highlights:
      "Secured 3rd Rank in First Year B.Sc. CS. Core coursework in DBMS, MySQL, Python, OOP, and Web Technologies.",
  },
];

export const skillGroups = [
  {
    title: "Data & BI Tools",
    items: [
      "Excel (Pivot Tables, Slicers, Formulas)",
      "MySQL",
      "Power BI",
      "Tableau",
    ],
  },
  {
    title: "Python & Analytics",
    items: [
      "Python",
      "Pandas & NumPy",
      "Data Cleaning & EDA",
    ],
  },
  {
    title: "Business Analysis",
    items: [
      "Requirements Gathering",
      "Workflow Mapping",
      "Stakeholder Coordination",
      "UAT & Reporting",
    ],
  },
  {
    title: "Supporting Web & Git",
    items: [
      "HTML / CSS",
      "Git & GitHub",
    ],
  },
];

export const projects = [
  {
    id: "bike-sales-excel",
    title: "Bike Sales Data Analysis — Interactive Excel Dashboard",
    category: "da",
    status: "Live",
    badge: "Excel Analytics · 1,000 Customer Records",
    summary:
      "Middle-aged buyers (31–55) converted at 54.0% vs. the 48.1% overall purchase rate across 1,000 cleaned customer records (481 buyers). Built 3 Pivot Tables and an interactive Excel dashboard with slicers.",
    metric:
      "54.0% Middle Age conversion vs. 48.1% overall (481/1,000); 2–5 Mi peaked at 58.6%",
    tags: ["Excel", "Pivot Tables", "Data Cleaning", "Slicers"],
    github: "https://github.com/Sansriti12/bike_sales_excel-dashboard",
    dashboardImage: "https://raw.githubusercontent.com/Sansriti12/bike_sales_excel-dashboard/main/Dashboard.png",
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
      "What I found: Middle-aged customers (31–55) converted at 54.0% (388 of 481 buyers) vs. 48.1% overall, and short commutes converted highest (0–1 Mi at 54.6%, 2–5 Mi at 58.6%, while 1–2 Mi was 45.6% and 10+ Mi dropped to 29.7%).",
      "What I changed: Removed 26 duplicate rows (1,026 → 1,000), standardized M/S, F/M, and 10+ Miles labels, and added an Age Brackets IF column plus 3 Pivot Tables with Region, Marital Status, and Education slicers.",
      "What happened: Produced a clean, filterable Excel dashboard that isolates buyer income ($57,963 buyers vs. $54,875 non-buyers) and high-converting segments, intended to guide marketing spend toward 0–1 and 2–5 mile middle-aged commuters.",
    ],
    recommendation:
      "Focus targeted campaigns on the 0–1 Miles (54.6% conversion) and 2–5 Miles (58.6% conversion) commute groups and middle-aged buyers (31–55, 54.0% conversion), while deprioritizing 10+ mile commuters (29.7%).",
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
      { stage: "0-1 Mi", score: 54.6, detail: "200 of 366" },
      { stage: "1-2 Mi", score: 45.6, detail: "77 of 169" },
      { stage: "2-5 Mi", score: 58.6, detail: "95 of 162" },
      { stage: "5-10 Mi", score: 39.6, detail: "76 of 192" },
      { stage: "10+ Mi", score: 29.7, detail: "33 of 111" },
    ],
  },
  {
    id: "shradhanjali-portal",
    title: "Shradhanjali — Death Notice Registry & Anniversary Reminder Portal",
    category: "ba",
    status: "Internal",
    badge: "Kutchmitra Staff · Main BA Case Study",
    summary:
      "Internal staff portal for Kutchmitra to register death notices and family contacts, import Excel/CSV records with validation and duplicate detection, and schedule anniversary reminders 5–8 days in advance.",
    metric:
      "In use internally; WhatsApp delivery is awaiting provider setup",
    tags: ["Requirements", "CSV/Excel Import", "Validation", "Workflows"],
    github: "",
    live: "",
    internalOnly: true,
    cardImage: "/screenshots/shradhanjali-dashboard.png",
    screenshots: [
      {
        src: "/screenshots/shradhanjali-dashboard.png",
        caption: "Management Overview Dashboard — tracking 340 active records, delivery issues, and missing contacts",
      },
      {
        src: "/screenshots/shradhanjali-import-wizard.png",
        caption: "6-Step Excel/CSV Import Wizard — upload, column mapping, validation, dry run, and confirmation",
      },
      {
        src: "/screenshots/shradhanjali-data-quality.png",
        caption: "Canonical Data Quality Audit — auditing missing WhatsApp/mobile/email, zero-heir, and multi-heir records",
      },
      {
        src: "/screenshots/shradhanjali-reminder-settings.png",
        caption: "Anniversary Reminder Lead Time — configurable 5–8 day scheduling window",
      },
      {
        src: "/screenshots/shradhanjali-automated-reminders.png",
        caption: "Automated Anniversary Reminders — active/pause operational control",
      },
    ],
    pipelineLabel: "WORKFLOW",
    pipeline: [
      "Register or Import",
      "Validate",
      "Schedule Reminder",
      "Track Delivery",
      "Follow Up",
    ],
    problem:
      "Earlier, Kutchmitra staff tracked daily obituary notices and anniversary follow-ups manually.",
    methodology:
      "Handled design and backend with AI assistance using Google Antigravity, building role-based staff access and Excel/CSV import with column mapping, validation, and duplicate detection.",
    insights: [
      "Key features: Role-based staff access, Excel/CSV import (column mapping, validation, duplicate detection), reminder scheduling 5–8 days before each anniversary, tracking of missing contacts and opt-outs, and reports & activity logs.",
      "Status: In use internally by Kutchmitra staff. WhatsApp delivery is awaiting provider setup.",
    ],
    recommendation:
      "Complete WhatsApp provider setup to automate reminder delivery and track missing contacts and opt-outs directly in staff reports.",
  },
  {
    id: "phulchhab-ram-katha",
    title: "Phulchhab Ram Katha, Rajkot — Official Event Website",
    category: "ba",
    status: "Live",
    badge: "Janmabhoomi Group of Newspapers · Bilingual Event Portal",
    summary:
      "Bilingual (English and Gujarati) official event website for Phulchhab Ram Katha, Rajkot—providing visitors with dates, timings, venue, directions, event details, gallery, and media coverage.",
    metric:
      "Deployed live on company domain with bilingual English & Gujarati visitor navigation",
    tags: ["Requirements", "Bilingual UX", "Visitor Flow", "Production"],
    github: "",
    live: "https://ramkatha.janmabhoomigroup.com/",
    liveLabel: "Visit Live Website",
    pipelineLabel: "VISITOR FLOW",
    pipeline: [
      "Home",
      "Event Details",
      "Plan Your Visit",
      "Venue & Directions",
      "Gallery & Media",
    ],
    problem:
      "Visitors needed one central place for dates, timings, venue, directions, event details, and updates.",
    methodology:
      "I handled the design and backend using Google Antigravity for AI-assisted development, and worked with the Phulchhab team to define event pages, bilingual (English and Gujarati) content, and visitor planning information.",
    insights: [
      "What I built: A bilingual (English and Gujarati) website with event information, visit planning, a gallery, and media coverage, deployed on the company's domain.",
      "Testing: Checked desktop and mobile views, navigation links, and English/Gujarati language switching across sections before deployment.",
      "Visitor flow: Structured the site around Home → Plan Your Visit → Venue & Directions so attendees can find practical details quickly.",
    ],
    recommendation:
      "Maintain updated event schedules and venue notices across both English and Gujarati pages throughout the event.",
  },
  {
    id: "kutchmitra-awards",
    title: "Kutchmitra Home & Decor Awards 2026 — Nomination Portal",
    category: "ba",
    status: "In development",
    badge: "Janmabhoomi Group · Kutchmitra",
    summary:
      "Awards and nomination portal for architects and firms in Kutch featuring 16 award categories, eligibility rules, a 6-step selection process, 5 jury criteria, and applicant registration/login.",
    metric:
      "Under review; live Vercel preview deployed with 16 categories & 3-category limit",
    tags: ["Requirements", "Backend & DB", "Business Rules", "Vercel"],
    github: "https://github.com/Sansriti12/kutchmitra-home-decor-awards-2026",
    live: "https://kutchmitra-home-decor-awards-2026.vercel.app",
    liveLabel: "Live Vercel Preview",
    pipelineLabel: "SELECTION FLOW",
    pipeline: [
      "Eligibility Check",
      "Up to 3 Categories",
      "Register & Login",
      "Submit Nomination",
      "Jury Evaluation",
    ],
    problem:
      "Architects and firms in Kutch need one place to check eligibility, choose categories, and submit nominations.",
    methodology:
      "Coordinated with the Kutchmitra team for requirements, and designed and wrote the backend and database using Google Antigravity for AI-assisted development.",
    insights: [
      "What it includes: 16 award categories with descriptions, eligibility rules and a six-step selection process, five jury evaluation criteria and jury profiles, and registration and applicant login pages.",
      "Key business rules: Each applicant can nominate in up to 3 categories. Projects must be in Kutch district and completed between 2024 and 2026.",
      "Status: Under review with a live Vercel preview.",
    ],
    recommendation:
      "Finalize stakeholder sign-off to open public nominations and track category-level submission counts.",
  },
  {
    id: "digital-vyapar",
    title: "Digital Vyapar — Digital Marketplace for Kutchi Businesses",
    category: "ba",
    status: "In development",
    badge: "Kutchmitra & Jain Youth Forum · Bilingual",
    summary:
      "A bilingual (English and Gujarati) platform designed to help buyers discover Kutchi artisans, traders, manufacturers, and service providers, and contact them on WhatsApp.",
    metric:
      "In development; live Vercel preview connecting buyers with Kutchi businesses via WhatsApp",
    tags: ["Bilingual EN/GU", "Vendor Categories", "Backend", "Vercel"],
    github: "",
    live: "https://digital-vyapar-client.vercel.app/",
    liveLabel: "Live Vercel Demo",
    pipelineLabel: "DISCOVERY FLOW",
    pipeline: [
      "Browse Categories",
      "Select Business",
      "Switch EN / GU",
      "WhatsApp Contact",
    ],
    problem:
      "Buyers needed a centralized bilingual marketplace to discover Kutchi artisans, traders, manufacturers, and service providers.",
    methodology:
      "Handled design, backend, vendor category structuring, and testing with AI assistance using Google Antigravity.",
    insights: [
      "Built bilingual (English and Gujarati) discovery across artisan, trader, manufacturer, and service provider categories.",
      "Direct WhatsApp contact integration lets buyers reach listed businesses without intermediate steps.",
    ],
    recommendation:
      "Continue testing category filtering and WhatsApp contact links across devices before full rollout.",
  },
];

export const otherProjects = [
  {
    title: "Karmigo",
    type: "College Project · Flutter & FastAPI",
    desc: "Service marketplace connecting users with local workers, including worker verification and admin management.",
    github: "https://github.com/Sansriti12/karmigo",
    live: "https://karmigo-karmigofrontend-pho4h8lvm.vercel.app",
  },
  {
    title: "VPLY Centre — Telephone Diary",
    type: "College Project · HTML/CSS/JS",
    desc: "Searchable business contact and location directory built for the plywood and laminates industry.",
    github: "https://github.com/Sansriti12/vply-new",
    live: "https://dhruvparmar17.github.io/vply-centre-new/",
  },
  {
    title: "SQL, Python & NumPy Practice",
    type: "Analytics Practice Repos",
    desc: "Foundational repositories covering MySQL queries, Python scripting, and NumPy array operations.",
    github: "https://github.com/Sansriti12/SQL-practice",
    live: "https://github.com/Sansriti12/python-practice",
  },
];
