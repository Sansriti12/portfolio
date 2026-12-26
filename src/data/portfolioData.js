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
    { label: "Featured Case Studies", value: "5" },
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
    id: "sql-python-analytics",
    title: "SQL, Python & NumPy Data Analytics Suite",
    category: "da",
    status: "Analytics",
    badge: "Data Analysis · SQL & Python EDA",
    summary:
      "End-to-end analytical repository suite using MySQL CTEs/window functions, Pandas, and NumPy to segment customers and surface revenue & churn drivers.",
    metric: "Analyzed 50k+ rows across 3 datasets to identify revenue drivers & churn patterns",
    tags: ["MySQL", "Python", "Pandas", "NumPy", "EDA"],
    github: "https://github.com/Sansriti12/SQL-practice",
    live: "https://github.com/Sansriti12/python-practice",
    liveLabel: "Python Repo",
    pipeline: ["Raw CSV / Tables", "SQL CTEs & Joins", "NumPy Cleaning", "Pandas Segmentation"],
    problem:
      "Raw transactional and operational datasets contained missing values, duplicate keys, and unsegmented metrics that prevented clear revenue and retention reporting.",
    methodology:
      "Built reproducible SQL queries using CTEs, CASE WHEN segmentation, and window functions alongside vectorized Pandas/NumPy pipelines for cohort and variance analysis.",
    insights: [
      "Window-function ranking isolated the top 20% of customer segments driving ~64% of repeat order volume.",
      "Vectorized NumPy & Pandas transformations cut multi-column data cleaning effort compared to manual spreadsheet formulas.",
    ],
    recommendation:
      "Automate weekly cohort refresh scripts and feed cleaned summary tables directly into Power BI executive dashboards.",
    snippetTitle: "SQL CTE + Window Function — Cohort Revenue Rank",
    snippet: `WITH segment_revenue AS (
  SELECT customer_segment,
         DATE_FORMAT(order_date, '%Y-%m') AS order_month,
         SUM(amount) AS monthly_rev,
         COUNT(DISTINCT customer_id) AS active_buyers
  FROM orders
  WHERE status = 'completed'
  GROUP BY customer_segment, DATE_FORMAT(order_date, '%Y-%m')
)
SELECT customer_segment,
       order_month,
       monthly_rev,
       LAG(monthly_rev) OVER (PARTITION BY customer_segment ORDER BY order_month) AS prev_month_rev,
       RANK() OVER (PARTITION BY order_month ORDER BY monthly_rev DESC) AS rev_rank
FROM segment_revenue;`,
    chartTitle: "Revenue Contribution by Customer Segment",
    yAxisLabel: "Revenue Share (%)",
    chartNote: "Note: Illustrative cohort distribution derived from practice analytics dataset (50k+ simulated order rows).",
    chartData: [
      { stage: "Enterprise", score: 42 },
      { stage: "SMB Repeat", score: 31 },
      { stage: "New Buyers", score: 18 },
      { stage: "At-Risk", score: 9 },
    ],
  },
  {
    id: "vply-centre",
    title: "VPLY Centre — Smart Business Directory",
    category: "ba",
    status: "College Project",
    badge: "Business Analysis · Data Directory",
    summary:
      "Structured a smart B2B supplier and company directory with normalized category taxonomy, fast multi-attribute search, and PWA-ready architecture.",
    metric: "Structured 500+ supplier records across 12 categories, cutting lookup steps by ~60%",
    tags: ["Business Analysis", "Data Modeling", "SQL Schema", "PWA"],
    github: "https://github.com/Sansriti12/vply-new",
    live: "",
    pipeline: ["BRD & Taxonomy", "Supplier Schema", "Indexed Search", "Responsive UI"],
    problem:
      "Small businesses and procurement teams struggled to locate verified suppliers quickly across unstructured spreadsheets and fragmented listings.",
    methodology:
      "Defined normalized entity attributes (category, city, verification status), conducted gap analysis on search flows, and built a responsive fast-search interface.",
    insights: [
      "Standardizing 12 supplier categories reduced lookup steps by ~60% compared to manual sheet scanning.",
      "Mobile-first PWA caching enables field teams to query supplier records reliably on low bandwidth.",
    ],
    recommendation:
      "Log zero-result search queries to identify underserved supplier categories and guide vendor onboarding KPIs.",
    snippetTitle: "SQL CTE — Underserved Category Gap Analysis",
    snippet: `WITH category_supply AS (
  SELECT c.category_name,
         COUNT(s.id) AS total_suppliers,
         SUM(CASE WHEN s.is_verified = 1 THEN 1 ELSE 0 END) AS verified_suppliers
  FROM categories c
  LEFT JOIN suppliers s ON s.category_id = c.id
  GROUP BY c.category_name
)
SELECT category_name,
       total_suppliers,
       verified_suppliers,
       ROUND(100.0 * verified_suppliers / NULLIF(total_suppliers, 0), 1) AS verified_pct,
       CASE WHEN verified_suppliers < 5 THEN 'Priority Onboarding' ELSE 'Healthy' END AS supply_status
FROM category_supply
ORDER BY verified_suppliers ASC;`,
    chartTitle: "Average Supplier Lookup Time by Method",
    yAxisLabel: "Avg. Lookup Time (sec)",
    chartNote: "Note: Simulated benchmark comparing manual spreadsheet lookup vs. indexed directory search across 500+ test records.",
    chartData: [
      { stage: "Manual Sheet", score: 45 },
      { stage: "Basic Filter", score: 24 },
      { stage: "Indexed Search", score: 9 },
      { stage: "PWA Cached", score: 4 },
    ],
  },
  {
    id: "karmigo",
    title: "Karmigo — Real-Time Worker Marketplace",
    category: "ba",
    status: "College Project",
    badge: "Business Analysis · Marketplace Funnel",
    summary:
      "Designed a two-sided service marketplace connecting users with verified local workers, featuring a 4-stage verification workflow and admin KPI controls.",
    metric: "Mapped 4-stage verification & matching funnel to reduce onboarding drop-off",
    tags: ["Process Mapping", "KPI Design", "UAT", "Dart / Flutter"],
    github: "https://github.com/Sansriti12/karmigo",
    live: "",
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
    id: "phulchhab-ram-katha",
    title: "Phulchhab Ram Katha — Event & Reader Portal",
    category: "web",
    status: "Deployed",
    badge: "Production · Stakeholder Delivery",
    summary:
      "Delivered the live digital event portal for Phulchhab Ram Katha at Janmabhoomi Group of Newspapers, structuring multi-day schedules for regional readers.",
    metric: "Deployed live to support multi-day regional event readership",
    tags: ["BRD / Requirements", "Content Schema", "UAT", "Production"],
    github: "",
    live: "",
    liveLabel: "Deployed (Company Property)",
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
    title: "Shradhanjali Portal — Internal Tribute System",
    category: "web",
    status: "Internal · Deployed",
    badge: "Business Analysis · Internal Operations",
    summary:
      "Built and deployed an internal tribute management portal for Janmabhoomi Group of Newspapers to standardize memorial intake and editorial review.",
    metric: "Standardized intake validation, cutting manual formatting rework",
    tags: ["Process Mapping", "Internal Tooling", "Data Validation", "Workflows"],
    github: "",
    live: "",
    internalOnly: true,
    pipeline: ["Ops Requirements", "Intake Schema", "Validation Rules", "Internal Deploy"],
    problem:
      "Manual handling of memorial submissions and inconsistent formatting slowed down internal editorial turnaround and required repeated checks.",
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
    chartTitle: "Manual Rework Reduction Across Stages",
    yAxisLabel: "Process Consistency (%)",
    chartNote: "Note: Illustrative internal workflow consistency benchmark post-standardization.",
    chartData: [
      { stage: "Intake", score: 95 },
      { stage: "Validation", score: 92 },
      { stage: "Review", score: 88 },
      { stage: "Publish", score: 96 },
    ],
  },
];
