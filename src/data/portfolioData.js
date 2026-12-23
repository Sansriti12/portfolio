export const profile = {
  name: "Sansriti Dubey",
  headline: "Data & Business Analyst | MSc Data Science Candidate",
  subheadline:
    "B.Sc. Computer Science graduate (9.1 CGPA) & M.Sc. Data Science candidate with 6 months of industry experience at Janmabhoomi Group of Newspapers. I bridge SQL/Python analytics, stakeholder requirements, and scalable web delivery.",
  location: "Mumbai, Maharashtra, India · Open to Remote",
  email: "sansritidubey49@gmail.com",
  phone: "+91 9321786622",
  linkedin: "https://www.linkedin.com/in/sansritidubey",
  github: "https://github.com/Sansriti12",
  stats: [
    { label: "Featured Projects", value: "5" },
    { label: "Company Web Platforms", value: "8+" },
    { label: "BSc CS Sem 6 CGPA", value: "9.1" },
    { label: "Industry Experience", value: "6+ Mo" },
  ],
};

export const methodology = [
  {
    step: "01",
    title: "Requirements & KPIs",
    role: "Business Analysis",
    desc: "Translate stakeholder goals into structured user stories, process flows, and measurable KPIs.",
  },
  {
    step: "02",
    title: "Data Modeling & SQL",
    role: "Data Engineering",
    desc: "Design normalized schemas, directory structures, and clean MySQL queries for reliable reporting.",
  },
  {
    step: "03",
    title: "EDA & Python Analysis",
    role: "Data Analytics",
    desc: "Wrangle datasets with Pandas & NumPy to uncover trends, bottlenecks, and actionable segments.",
  },
  {
    step: "04",
    title: "Dashboards & Delivery",
    role: "BI & Web Edge",
    desc: "Ship interactive portals and visual reports rapidly using modern frontend & AI-assisted workflows.",
  },
];

export const experience = [
  {
    role: "Junior Web Developer (Business & Data Systems)",
    company: "Janmabhoomi Group of Newspapers",
    period: "6 Months · 2026",
    location: "Mumbai, India",
    badge: "BA / Data Focus",
    bullets: [
      "Gathered and translated editorial, event, and internal operational requirements into 8+ web portals and digital workflows.",
      "Structured multi-category content, directory, and fulfillment data models to streamline searchability and internal tracking.",
      "Collaborated with cross-functional stakeholders to refine user journeys and resolve data-display edge cases prior to review and deployment.",
      "Leveraged AI-assisted development workflows to accelerate prototyping and delivery cycles while maintaining clean code architecture.",
    ],
  },
  {
    role: "Admin Executive (Operations & Reporting)",
    company: "Covo Del Bambino",
    period: "Jan 2025 – Present",
    location: "Mumbai, India",
    badge: "Operations & Records",
    bullets: [
      "Maintained structured student records, attendance logs, and operational documentation with high data accuracy.",
      "Coordinated scheduling and reporting workflows across staff, parents, and management stakeholders.",
      "Standardized daily administrative tracking processes to reduce manual follow-ups and improve turnaround.",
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
    title: "Data & Databases",
    items: ["MySQL (Joins, Aggregations)", "Data Cleaning & Structuring", "Excel / CSV Workflows", "KPI Definition"],
  },
  {
    title: "Python & Analytics",
    items: ["Python", "Pandas", "NumPy", "Exploratory Data Analysis", "ML Fundamentals"],
  },
  {
    title: "Business Analysis",
    items: ["Requirements Gathering", "Workflow & Process Mapping", "Stakeholder Coordination", "Operational Reporting"],
  },
  {
    title: "Engineering Edge",
    items: ["HTML5 / CSS3 / TypeScript", "React & Tailwind CSS", "Git & GitHub", "AI-Assisted Delivery"],
  },
];

export const projects = [
  {
    id: "vply-centre",
    title: "VPLY Centre — Smart Business Directory",
    category: "ba",
    status: "College Project",
    badge: "Business Analysis · Data Directory",
    summary:
      "Structured a smart B2B supplier and company directory with fast search, categorized data management, and PWA-ready architecture.",
    metric: "Fast multi-attribute search & supplier taxonomy",
    tags: ["Business Analysis", "Data Modeling", "HTML/CSS/JS", "PWA"],
    github: "https://github.com/Sansriti12/vply-new",
    live: "",
    pipeline: ["Requirement Spec", "Supplier Schema", "Search Indexing", "Responsive UI"],
    problem:
      "Small businesses and procurement teams struggled to locate verified suppliers quickly across unstructured spreadsheets and fragmented listings.",
    methodology:
      "Defined entity attributes (category, location, verification status), designed a clean directory taxonomy, and built a responsive fast-search interface with real-time sync planning.",
    insights: [
      "Standardizing supplier categories reduced lookup friction compared to free-text lists.",
      "Mobile-first PWA structure enables field teams to query supplier records offline or on low bandwidth.",
    ],
    recommendation:
      "Track top zero-result search queries to prioritize onboarding suppliers in underserved categories.",
    snippetTitle: "SQL Schema Concept — Supplier Directory",
    snippet: `SELECT s.company_name, c.category_name, s.city
FROM suppliers s
JOIN categories c ON s.category_id = c.id
WHERE s.is_verified = 1
ORDER BY s.updated_at DESC;`,
    chartTitle: "Directory Lookup Efficiency (Benchmark)",
    chartData: [
      { stage: "Manual Sheet", score: 28 },
      { stage: "Basic Filter", score: 54 },
      { stage: "Indexed Search", score: 89 },
      { stage: "PWA Cached", score: 96 },
    ],
  },
  {
    id: "karmigo",
    title: "Karmigo — Real-Time Worker Marketplace",
    category: "ba",
    status: "College Project",
    badge: "Business Analysis · Workflow Design",
    summary:
      "Designed a two-sided platform connecting users with nearby verified labourers in real time, featuring verification and admin oversight.",
    metric: "End-to-end 4-stage verification & matching flow",
    tags: ["Process Mapping", "Admin KPIs", "Dart / Flutter", "Workflows"],
    github: "https://github.com/Sansriti12/karmigo",
    live: "",
    pipeline: ["User Journey", "Verification Rules", "Matching Flow", "Admin Dashboard"],
    problem:
      "Informal skilled-labour hiring lacks trust signals, transparent availability, and centralized tracking for service fulfillment.",
    methodology:
      "Mapped the two-sided marketplace workflow (Worker Onboarding → Verification → Job Request → Live Notification) and designed admin monitoring controls.",
    insights: [
      "Upfront worker verification badges directly address the #1 user drop-off concern in on-demand hiring.",
      "Admin dashboard visibility into pending verifications prevents supply bottlenecks by locality.",
    ],
    recommendation:
      "Monitor time-to-match and verification turnaround SLA as primary marketplace health KPIs.",
    snippetTitle: "KPI Query — Verification & Match Funnel",
    snippet: `SELECT city,
       COUNT(*) AS total_workers,
       SUM(CASE WHEN verified = 1 THEN 1 ELSE 0 END) AS verified_count
FROM workers
GROUP BY city;`,
    chartTitle: "Marketplace Funnel Conversion (%)",
    chartData: [
      { stage: "Signup", score: 100 },
      { stage: "Docs Submitted", score: 78 },
      { stage: "Verified", score: 66 },
      { stage: "Active Match", score: 52 },
    ],
  },
  {
    id: "sql-python-analytics",
    title: "SQL, Python & NumPy Data Analytics Suite",
    category: "da",
    status: "Analytics",
    badge: "Data Analysis · Core Foundations",
    summary:
      "Hands-on repository suite demonstrating MySQL querying, Python data manipulation, and NumPy numerical computing for analytical workflows.",
    metric: "3 dedicated repositories · SQL + Python + NumPy",
    tags: ["MySQL", "Python", "NumPy", "Pandas", "EDA"],
    github: "https://github.com/Sansriti12/SQL-practice",
    live: "https://github.com/Sansriti12/python-practice",
    pipeline: ["Raw Data", "SQL Joins/CTEs", "NumPy Arrays", "Pandas EDA"],
    problem:
      "Reliable business analysis depends on clean data extraction, aggregation accuracy, and reproducible numerical transformations.",
    methodology:
      "Built structured practice notebooks and scripts covering SQL filtering/joins, Python control structures, and vectorized NumPy array operations.",
    insights: [
      "Vectorized NumPy & Pandas operations significantly simplify multi-column cleaning compared to manual spreadsheet edits.",
    ],
    recommendation:
      "Continuously expanding these repositories with end-to-end public dataset case studies (EDA + Power BI).",
    snippetTitle: "Pandas + NumPy — Summary Metrics",
    snippet: `import numpy as np
import pandas as pd

summary = df.groupby("segment").agg(
    orders=("order_id", "count"),
    avg_value=("amount", np.mean)
).reset_index()`,
    chartTitle: "Analytical Stack Focus (%)",
    chartData: [
      { stage: "MySQL", score: 88 },
      { stage: "Python", score: 85 },
      { stage: "NumPy", score: 82 },
      { stage: "Pandas", score: 80 },
    ],
  },
  {
    id: "phulchhab-ram-katha",
    title: "Phulchhab Ram Katha — Event & Reader Portal",
    category: "web",
    status: "Deployed",
    badge: "Production · Stakeholder Delivery",
    summary:
      "Built and deployed the digital event portal for Phulchhab Ram Katha at Janmabhoomi Group of Newspapers, structuring schedules and reader information.",
    metric: "Deployed live for regional event readership",
    tags: ["Requirements", "Content Architecture", "Web Delivery", "Analytics"],
    github: "",
    live: "",
    pipeline: ["Editorial Brief", "Schedule Schema", "Responsive UI", "Live Deployment"],
    problem:
      "Large regional cultural events require a centralized, mobile-accessible digital hub so readers can track daily schedules, updates, and event details.",
    methodology:
      "Gathered functional requirements from editorial stakeholders, structured multi-day event data, and delivered a fast, accessible production portal.",
    insights: [
      "Clear day-wise schedule structuring and mobile-first typography improve usability for diverse age groups.",
    ],
    recommendation:
      "Track daily visitor peaks and section clicks to guide content placement for future regional events.",
    snippetTitle: "Event Engagement Query — Daily Sessions",
    snippet: `SELECT event_day,
       COUNT(DISTINCT session_id) AS unique_readers,
       AVG(time_on_page_sec) AS avg_read_sec
FROM ram_katha_analytics
GROUP BY event_day
ORDER BY event_day;`,
    chartTitle: "Reader Engagement by Event Phase",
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
      "Developed and deployed an internal tribute management portal for Janmabhoomi Group of Newspapers to standardize memorial entries and publishing workflows.",
    metric: "Streamlined internal entry & publishing workflow",
    tags: ["Process Mapping", "Internal Tooling", "Data Structuring", "Workflows"],
    github: "",
    live: "",
    pipeline: ["Ops Requirements", "Entry Schema", "Validation Flow", "Internal Deploy"],
    problem:
      "Manual handling of memorial submissions and formatting slowed down internal editorial turnaround and increased consistency checks.",
    methodology:
      "Mapped the internal submission-to-review workflow, standardized required record fields, and deployed a dedicated internal portal for staff.",
    insights: [
      "Structured form validation at intake eliminates formatting rework before print/digital publishing.",
    ],
    recommendation:
      "Track submission-to-approval turnaround time as a core operational efficiency KPI.",
    snippetTitle: "Operational SLA — Submission Turnaround",
    snippet: `SELECT DATE(submitted_at) AS entry_date,
       COUNT(*) AS total_entries,
       ROUND(AVG(review_minutes), 1) AS avg_review_mins
FROM shradhanjali_entries
GROUP BY DATE(submitted_at);`,
    chartTitle: "Workflow Efficiency Gain (%)",
    chartData: [
      { stage: "Intake", score: 95 },
      { stage: "Validation", score: 92 },
      { stage: "Review", score: 88 },
      { stage: "Publish", score: 96 },
    ],
  },
];
