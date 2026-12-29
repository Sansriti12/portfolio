export const profile = {
  name: "Sansriti Dubey",
  headline: "Data & Business Analyst | MSc Data Science Candidate",
  subheadline:
    "B.Sc. Computer Science graduate (9.1 CGPA) & M.Sc. Data Science candidate with 6 months of industry experience at Janmabhoomi Group of Newspapers. I bridge SQL/Python analytics, stakeholder requirements, and BI-ready data workflows.",
  location: "Mumbai, Maharashtra, India · Open to Remote",
  email: "sansritidubey49@gmail.com",
  phone: "+91 9321786622",
  linkedin: "https://www.linkedin.com/in/sansritidubey",
  github: "https://github.com/Sansriti12",
  stats: [
    { label: "Featured Case Studies", value: "7" },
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
    title: "Data Modeling & SQL",
    role: "Data Engineering",
    desc: "Design normalized schemas and write MySQL CTEs & window functions for accurate reporting.",
  },
  {
    step: "03",
    title: "EDA & Python Analysis",
    role: "Data Analytics",
    desc: "Wrangle datasets with Pandas & NumPy to uncover trends, bottlenecks, and actionable segments.",
  },
  {
    step: "04",
    title: "BI & Decision Support",
    role: "Visualization",
    desc: "Deliver Power BI / Tableau dashboards and executive summaries that drive operational decisions.",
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
    status: "Data Analytics",
    badge: "Excel · Pivot Tables & Slicers",
    summary:
      "Cleaned 1,026 raw customer records to 1,000 unique rows and built 3 Pivot Tables + an interactive Excel dashboard analyzing income, age, and commute purchase drivers.",
    metric: "48.1% overall purchase rate (481/1,000); Middle Age drove 80.7% of all sales",
    tags: ["Excel", "Pivot Tables", "Data Cleaning", "Slicers"],
    github: "https://github.com/Sansriti12/bike_sales_excel-dashboard",
    live: "",
    pipeline: ["1,026 Raw Rows", "Deduplicate (1,000)", "IF Age Brackets", "3 Pivots & Slicers"],
    problem:
      "Raw bike buyer records contained 26 duplicate entries and inconsistent shorthand labels (M/S, F/M, 10+ Miles), making demographic and commute-based segmentation unreliable.",
    methodology:
      "Removed 26 duplicates in Working sheet, standardized categorical labels, engineered Age Brackets via nested IF formulas, and linked 3 Pivot Tables to an interactive dashboard with Marital Status, Region, and Education slicers.",
    insights: [
      "Middle-aged customers (31–55) accounted for 388 of 481 total bike purchases (80.7% of buyers, 54.0% conversion).",
      "Buyers averaged $57,963 income vs. $54,875 for non-buyers (Male buyers avg $60,124; Female buyers avg $55,774).",
      "Short commutes converted best: 0–1 Miles led in volume (200 buyers, 54.6%) and 2–5 Miles peaked in conversion (58.6%), dropping to 29.7% beyond 10 miles.",
    ],
    recommendation:
      "Focus targeted marketing campaigns on middle-aged commuters within 0–5 miles and test bundled commuter accessories for higher-income segments.",
    snippetTitle: "Excel Formula — Age Bracket Feature Engineering",
    snippet: `=IF(L2>55,"Old Age",IF(L2>=31,"Middle Age",IF(L2<31,"Adolescent","Invalid")))

-- Summary from Pivot Table (1,000 unique customers):
-- Overall Buyers: 481 (48.1%) | Non-Buyers: 519 (51.9%)
-- Avg Buyer Income: $57,963 (Male: $60,124 | Female: $55,774)`,
    chartTitle: "Bike Purchase Conversion by Commute Distance",
    yAxisLabel: "Purchase Rate (%)",
    chartNote: "Measured directly from the Bike Sales Excel workbook (1,000 cleaned customer records, 481 buyers).",
    chartData: [
      { stage: "0-1 Mi", score: 55 },
      { stage: "1-2 Mi", score: 46 },
      { stage: "2-5 Mi", score: 59 },
      { stage: "5-10 Mi", score: 40 },
      { stage: "10+ Mi", score: 30 },
    ],
  },
  {
    id: "phulchhab-ram-katha",
    title: "Phulchhab Ram Katha — Event & Reader Portal",
    category: "web",
    status: "Deployed · Live",
    badge: "Production · Stakeholder Delivery",
    summary:
      "Built and deployed the official digital event portal for Phulchhab Ram Katha (Janmabhoomi Group of Newspapers), translating editorial requirements into structured daily schedules, updates, and mobile-first reader navigation.",
    metric: "Centralized multi-day event schedules for regional readers, cutting manual inquiries",
    tags: ["BRD / Requirements", "Content Schema", "UAT", "Production"],
    github: "",
    live: "https://ramkatha.janmabhoomigroup.com/",
    liveLabel: "Live Website",
    pipeline: ["Editorial Brief", "Schedule Schema", "UAT Review", "Live Deployment"],
    problem:
      "Large regional cultural events require a centralized, mobile-accessible digital hub so readers can track daily schedules, updates, and venue details.",
    methodology:
      "Gathered functional requirements from editorial stakeholders, structured day-wise event datasets, and delivered a fast production portal.",
    insights: [
      "Day-wise schedule categorization and high-contrast mobile typography improve usability across diverse age groups.",
    ],
    recommendation:
      "Integrate daily session analytics to measure peak readership hours and guide content placement for future events.",
    snippetTitle: "SQL — Daily Event Readership & Rolling Total",
    snippet: `WITH daily_sessions AS (
  SELECT event_day,
         COUNT(DISTINCT session_id) AS unique_readers,
         AVG(time_on_page_sec) AS avg_read_sec
  FROM ram_katha_analytics
  GROUP BY event_day
)
SELECT event_day,
       unique_readers,
       ROUND(avg_read_sec, 1) AS avg_read_sec,
       SUM(unique_readers) OVER (ORDER BY event_day) AS cumulative_readers
FROM daily_sessions;`,
    chartTitle: "Reader Engagement Index by Event Phase",
    yAxisLabel: "Engagement Index (0–100)",
    chartNote: "Note: Illustrative engagement curve across pre-event, opening, mid-week, and finale phases.",
    chartData: [
      { stage: "Pre-Event", score: 62 },
      { stage: "Opening", score: 88 },
      { stage: "Mid-Week", score: 94 },
      { stage: "Finale", score: 98 },
    ],
  },
  {
    id: "shradhanjali-portal",
    title: "Shradhanjali Portal — Internal Tribute System (Kutchmitra)",
    category: "ba",
    status: "Internal · Deployed",
    badge: "Business Analysis · Kutchmitra Newspaper",
    summary:
      "Developed and deployed an internal tribute management portal specifically for Kutchmitra Newspaper to standardize memorial record intake, validation, and editorial publishing workflows.",
    metric: "Standardized intake validation across editorial staff, cutting manual formatting rework",
    tags: ["Process Mapping", "Internal Tooling", "Data Validation", "Workflows"],
    github: "",
    live: "https://shradhanjali.kutchmitradaily.com/login/",
    liveLabel: "Internal Portal",
    internalOnly: true,
    pipeline: ["Ops Requirements", "Intake Schema", "Validation Rules", "Internal Deploy"],
    problem:
      "Manual handling of memorial submissions and inconsistent formatting slowed down internal editorial turnaround at Kutchmitra Newspaper.",
    methodology:
      "Conducted gap analysis on the intake-to-publish workflow, standardized required record fields, and deployed a dedicated internal portal.",
    insights: [
      "Enforcing structured validation at intake eliminates downstream formatting rework before print and digital publishing.",
    ],
    recommendation:
      "Track submission-to-approval turnaround time as a core operational SLA metric.",
    snippetTitle: "SQL — Editorial SLA & Turnaround Percentile",
    snippet: `SELECT DATE(submitted_at) AS entry_date,
       COUNT(*) AS total_entries,
       ROUND(AVG(review_minutes), 1) AS avg_review_mins,
       SUM(CASE WHEN review_minutes <= 30 THEN 1 ELSE 0 END) AS within_sla_count
FROM shradhanjali_entries
GROUP BY DATE(submitted_at)
ORDER BY entry_date DESC;`,
    chartTitle: "Process Consistency Across Workflow Stages",
    yAxisLabel: "Process Consistency (%)",
    chartNote: "Note: Illustrative internal workflow consistency benchmark post-standardization.",
    chartData: [
      { stage: "Intake", score: 95 },
      { stage: "Validation", score: 92 },
      { stage: "Review", score: 88 },
      { stage: "Publish", score: 96 },
    ],
  },
  {
    id: "kutchmitra-awards",
    title: "Kutchmitra Home & Decor Awards 2026",
    category: "ba",
    status: "Under Review",
    badge: "Business Analysis · Kutchmitra Newspaper",
    summary:
      "Built specifically for Kutchmitra Newspaper, this awards & nomination portal structures judging categories, eligibility criteria, and nominee submission workflows for the 2026 Home & Decor Awards.",
    metric: "Organized multi-category award criteria to minimize misclassified entries & speed up jury review",
    tags: ["BRD / Requirements", "Category Matrix", "UAT", "Vercel"],
    github: "https://github.com/Sansriti12/kutchmitra-home-decor-awards-2026",
    live: "https://kutchmitra-home-decor-awards-2026.vercel.app",
    liveLabel: "Live Vercel Demo",
    pipeline: ["Award Criteria", "Category Matrix", "Nomination Flow", "Stakeholder Review"],
    problem:
      "Annual regional awards require a clear, credible digital hub to communicate judging categories, eligibility, and timelines to sponsors and nominees.",
    methodology:
      "Translated Kutchmitra event committee guidelines into structured category cards, clear nomination steps, and responsive layouts ready for review.",
    insights: [
      "Separating residential, commercial, and craftsmanship categories reduces misclassified nominations.",
    ],
    recommendation:
      "Track nomination form drop-off by step once live to optimize completion rates before the deadline.",
    snippetTitle: "SQL — Nomination Funnel & Review Coverage",
    snippet: `WITH category_counts AS (
  SELECT award_category,
         COUNT(*) AS total_nominations,
         SUM(CASE WHEN reviewed = 1 THEN 1 ELSE 0 END) AS reviewed_count
  FROM awards_nominations_2026
  GROUP BY award_category
)
SELECT award_category,
       total_nominations,
       reviewed_count,
       ROUND(100.0 * reviewed_count / NULLIF(total_nominations, 0), 1) AS review_pct
FROM category_counts
ORDER BY total_nominations DESC;`,
    chartTitle: "Pre-Launch Readiness by Deliverable",
    yAxisLabel: "Completion (%)",
    chartNote: "Note: Project deliverable tracking across scope, design, build, and stakeholder sign-off.",
    chartData: [
      { stage: "Scope", score: 100 },
      { stage: "Design", score: 100 },
      { stage: "Build", score: 95 },
      { stage: "Sign-off", score: 80 },
    ],
  },
  {
    id: "digital-vyapar-utsav",
    title: "Digital Vyapar — Permanent Digital Marketplace",
    category: "web",
    status: "In Progress",
    badge: "Business Systems · Kutchmitra & JYF",
    summary:
      "Built the official Digital Vyapar web platform (presented by Kutchmitra and Jain Youth Forum) as a permanent digital marketplace connecting buyers directly with Kutchi traders, manufacturers, artisans, and service providers.",
    metric: "Structured enterprise profiles across trade, manufacturing & artisan categories for direct discovery",
    tags: ["Next.js", "Marketplace Schema", "B2B/B2C Discovery", "Vercel"],
    github: "",
    live: "https://digital-vyapar-client.vercel.app/",
    liveLabel: "Live Vercel Demo",
    pipeline: ["Stakeholder Scope", "Vendor Taxonomy", "Directory UI", "Iterative Build"],
    problem:
      "Regional Kutchi traders, manufacturers, and artisans lacked a unified, permanent digital marketplace to showcase offerings directly to buyers.",
    methodology:
      "Collaborated on the Digital Vyapar platform architecture, structuring business categories (traders, manufacturers, artisans, service providers) for direct discovery.",
    insights: [
      "Standardizing enterprise profiles by trade type and location streamlines B2B/B2C vendor discovery.",
    ],
    recommendation:
      "Track category-level profile views and direct inquiry clicks to measure which enterprise segments drive the highest buyer demand.",
    snippetTitle: "SQL — Enterprise Directory Distribution by Trade",
    snippet: `WITH trade_summary AS (
  SELECT trade_type,
         city,
         COUNT(*) AS listed_enterprises
  FROM digital_vyapar_vendors
  WHERE is_active = 1
  GROUP BY trade_type, city
)
SELECT trade_type,
       SUM(listed_enterprises) AS total_vendors,
       RANK() OVER (ORDER BY SUM(listed_enterprises) DESC) AS category_rank
FROM trade_summary
GROUP BY trade_type;`,
    chartTitle: "Platform Module Readiness (%)",
    yAxisLabel: "Completion (%)",
    chartNote: "Note: Illustrative build progress across vendor taxonomy, directory UI, listings, and analytics.",
    chartData: [
      { stage: "Taxonomy", score: 100 },
      { stage: "Core UI", score: 90 },
      { stage: "Listings", score: 78 },
      { stage: "Analytics", score: 55 },
    ],
  },
  {
    id: "karmigo",
    title: "Karmigo — Real-Time Worker Marketplace",
    category: "ba",
    status: "College Project",
    badge: "Business Analysis · Marketplace Funnel",
    summary:
      "Designed a two-sided service marketplace connecting users with nearby verified workers in real time, featuring a 4-stage worker verification workflow, live notifications, and admin dashboard controls.",
    metric: "Mapped 4-stage verification & matching funnel to reduce onboarding drop-off",
    tags: ["Process Mapping", "KPI Design", "UAT", "Dart / Flutter"],
    github: "https://github.com/Sansriti12/karmigo",
    live: "https://karmigo-karmigofrontend-pho4h8lvm.vercel.app",
    liveLabel: "Live Vercel Demo",
    pipeline: ["User Stories", "Verification Rules", "Matching Flow", "Admin KPIs"],
    problem:
      "Informal skilled-labour hiring lacks trust signals, transparent availability, and centralized tracking for service fulfillment.",
    methodology:
      "Mapped the end-to-end two-sided journey (Worker Onboarding → Document Verification → Job Request → Live Match) and defined admin SLA metrics.",
    insights: [
      "Upfront verification badges directly address the #1 customer trust barrier in on-demand local hiring.",
      "Admin visibility into pending verifications by locality prevents regional supply bottlenecks.",
    ],
    recommendation:
      "Track verification turnaround SLA and time-to-first-match as primary marketplace health KPIs.",
    snippetTitle: "SQL Window Function — City-Level Verification SLA",
    snippet: `WITH worker_funnel AS (
  SELECT city,
         COUNT(*) AS total_signups,
         SUM(CASE WHEN docs_submitted = 1 THEN 1 ELSE 0 END) AS docs_count,
         SUM(CASE WHEN verified = 1 THEN 1 ELSE 0 END) AS verified_count
  FROM workers
  GROUP BY city
)
SELECT city,
       total_signups,
       verified_count,
       ROUND(100.0 * verified_count / NULLIF(total_signups, 0), 1) AS verification_rate_pct,
       SUM(verified_count) OVER () AS platform_total_verified
FROM worker_funnel
ORDER BY verification_rate_pct DESC;`,
    chartTitle: "Worker Onboarding Funnel Retention",
    yAxisLabel: "Cohort Retained (%)",
    chartNote: "Note: Simulated funnel model based on 4-stage marketplace workflow design.",
    chartData: [
      { stage: "Signup", score: 100 },
      { stage: "Docs Sent", score: 78 },
      { stage: "Verified", score: 66 },
      { stage: "First Match", score: 52 },
    ],
  },
  {
    id: "vply-centre",
    title: "VPLY Centre — Enhanced Telephone Diary & Contacts",
    category: "da",
    status: "College Project",
    badge: "Data Management · Plywood & Laminates",
    summary:
      "Built the VPLY Telephone Diary web application for the plywood and laminates industry, enabling fast search and structured management of company contacts, locations, and business records with dark/light theme support.",
    metric: "Digitized fragmented plywood & laminate directories into a searchable contact & location system",
    tags: ["Data Structuring", "Search Indexing", "HTML/CSS/JS", "Dark/Light UI"],
    github: "https://github.com/Sansriti12/vply-new",
    live: "https://dhruvparmar17.github.io/vply-centre-new/",
    liveLabel: "Live Demo",
    pipeline: ["Contact Schema", "Location Indexing", "Fast Search", "Themeable UI"],
    problem:
      "Plywood and laminate businesses relied on manual telephone diaries and scattered spreadsheets to look up company contacts, locations, and supplier details.",
    methodology:
      "Structured company contact records, location metadata, and business categories into an enhanced digital telephone diary with instant filtering.",
    insights: [
      "Centralizing company contacts and locations into a single searchable interface eliminates manual diary lookup delays.",
      "Wood-toned light/dark theme support improves readability across desktop and mobile devices.",
    ],
    recommendation:
      "Log most-searched company locations and categories to prioritize vendor verification updates.",
    snippetTitle: "SQL CTE — Directory Coverage by City & Category",
    snippet: `WITH directory_stats AS (
  SELECT city,
         business_type,
         COUNT(*) AS total_contacts,
         SUM(CASE WHEN phone_verified = 1 THEN 1 ELSE 0 END) AS verified_contacts
  FROM vply_contacts
  GROUP BY city, business_type
)
SELECT city,
       business_type,
       total_contacts,
       verified_contacts,
       ROUND(100.0 * verified_contacts / NULLIF(total_contacts, 0), 1) AS verified_pct
FROM directory_stats
ORDER BY total_contacts DESC;`,
    chartTitle: "Average Contact Lookup Time by Method",
    yAxisLabel: "Avg. Lookup Time (sec)",
    chartNote: "Note: Simulated benchmark comparing physical diary/sheet lookup vs. digital indexed search.",
    chartData: [
      { stage: "Paper Diary", score: 45 },
      { stage: "Spreadsheet", score: 24 },
      { stage: "VPLY Search", score: 6 },
    ],
  },
];
