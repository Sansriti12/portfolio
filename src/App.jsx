import React, { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  Mail,
  MapPin,
  ArrowUpRight,
  Database,
  Briefcase,
  GraduationCap,
  Code2,
  Copy,
  Check,
  Award,
  Phone,
  Layers,
  FileText,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./components/BrandIcons";
import {
  profile,
  methodology,
  experience,
  education,
  skillGroups,
  projects,
  otherProjects,
} from "./data/portfolioData";
import ProjectModal from "./components/ProjectModal";
import ResumeModal from "./components/ResumeModal";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("projects");
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = ["projects", "methodology", "experience", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const filteredProjects = projects;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
            <span className="text-sm sm:text-base">{profile.name}</span>
            <span className="hidden md:inline font-mono text-xs text-[var(--text-muted)]">
              / DA &amp; BA
            </span>
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-sm text-[var(--text-muted)]">
            {[
              { id: "projects", label: "Projects" },
              { id: "methodology", label: "Process" },
              { id: "experience", label: "Experience" },
              { id: "skills", label: "Skills" },
              { id: "contact", label: "Contact" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition-colors ${
                  activeSection === item.id
                    ? "text-[var(--accent)] font-semibold"
                    : "hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="px-3.5 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              Hire Me
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-20 print:hidden">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--text-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--success)]" />
              <span>Open to Data Analyst &amp; Business Analyst Roles</span>
              <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[var(--accent)]" />
                {profile.location}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15]">
              {profile.name}
              <span className="block text-xl sm:text-2xl font-medium text-[var(--accent)] mt-2">
                {profile.headline}
              </span>
            </h1>

            <p className="text-base text-[var(--text-muted)] max-w-2xl leading-relaxed">
              {profile.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Explore Case Studies
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs sm:text-sm font-medium hover:border-[var(--accent)] transition-colors"
              >
                <FileText className="w-4 h-4 text-[var(--accent)]" />
                View Resume
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs sm:text-sm font-medium hover:border-[var(--accent)] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs sm:text-sm font-medium hover:border-[var(--accent)] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Candidate Snapshot Card */}
          <div className="lg:col-span-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Candidate Snapshot
              </span>
              <span className="font-mono text-xs text-[var(--success)]">READY_TO_HIRE</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)]"
                >
                  <div className="font-mono text-xl font-bold tabular-nums text-[var(--text)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-[var(--border)] flex items-center justify-between text-xs">
              <span className="text-[var(--text-muted)]">Target Stack</span>
              <span className="font-mono text-[var(--accent)]">SQL · Excel · Python · Power BI</span>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Featured Projects
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] mt-1">
                Select any project to inspect the <span className="text-[var(--text)] font-medium">Business Problem, Requirements, Visitor Flow, or Excel Dashboard</span>.
              </p>
            </div>
          </div>

          <div
            className={
              filteredProjects.length === 1
                ? "grid grid-cols-1 max-w-3xl gap-5"
                : "grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"
            }
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer group h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:-translate-y-1 hover:shadow-lg p-5 sm:p-6 flex flex-col gap-4 transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                      {project.status}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors" />
                  </div>

                  <div>
                    <div className="text-xs sm:text-sm text-[var(--text-muted)] mb-1">
                      {project.badge}
                    </div>
                    <h3 className="text-lg font-semibold group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {(project.dashboardImage || project.cardImage) && (
                    <div className="rounded-lg border border-[var(--border)] bg-white p-2 overflow-hidden">
                      <img
                        src={project.dashboardImage || project.cardImage}
                        alt={`${project.title} Preview`}
                        className="w-full h-44 sm:h-52 object-contain mx-auto"
                      />
                    </div>
                  )}
                </div>

                <div className="mt-auto space-y-3 pt-3 border-t border-[var(--border)]">
                  <div className="font-mono text-xs sm:text-sm text-[var(--text)] leading-snug">
                    Outcome: <span className="text-[var(--text-muted)]">{project.metric}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs px-2.5 py-0.5 rounded border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[var(--accent)] group-hover:underline">
                      View case study →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Smaller Other Projects Section */}
          <div className="pt-8 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight border-b border-[var(--border)] pb-3">
              Other Projects &amp; College Work
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {otherProjects.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="font-mono text-xs text-[var(--accent)]">
                      {item.type}
                    </div>
                    <div className="text-base font-semibold mt-1">{item.title}</div>
                    <p className="text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-medium pt-1">
                    {item.github && (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)]"
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        GitHub
                      </a>
                    )}
                    {item.live && (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                      >
                        Live / Repo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Analytical Methodology (Below Projects) */}
        <section id="methodology" className="space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--accent)]" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight">
              Analytical &amp; Delivery Workflow
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {methodology.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    STEP {item.step}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{item.role}</span>
                </div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Work Experience */}
          <div className="lg:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-6">
            <div className="flex items-center gap-2 border-b border-[var(--border)] pb-3">
              <Briefcase className="w-5 h-5 text-[var(--accent)]" />
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                Work at Janmabhoomi &amp; Experience
              </h2>
            </div>

            <div className="space-y-6">
              {experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="border-l-2 border-[var(--accent)] pl-4 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold">
                      {exp.role}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--text)]">{exp.company}</span>
                    <span>·</span>
                    <span>{exp.location}</span>
                    <span className="font-mono px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                      {exp.badge}
                    </span>
                  </div>
                  <ul className="list-disc pl-4 space-y-2 text-sm sm:text-base text-[var(--text-muted)] pt-1 leading-relaxed">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Achievements */}
          <div className="lg:col-span-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[var(--accent)]" />
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                Education
              </h2>
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold">{edu.degree}</h3>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {edu.status}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text)]">{edu.institution}</div>
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    {edu.period}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] pt-1 leading-relaxed">
                    {edu.highlights}
                  </p>
                </div>
              ))}

              <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] flex items-start gap-3">
                <Award className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5" />
                <div className="text-xs text-[var(--text-muted)]">
                  <span className="font-semibold text-[var(--text)] block mb-0.5">
                    Academic Achievement
                  </span>
                  Secured 3rd Rank in First Year of B.Sc. Computer Science · 9.4 CGPA.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Matrix */}
        <section id="skills" className="space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[var(--accent)]" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Technical &amp; Analytical Skills
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  <Code2 className="w-3.5 h-3.5" />
                  {group.title}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-xl">
            <h2 className="text-xl font-bold tracking-tight">
              Let’s Work Together
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Actively seeking <strong className="text-[var(--text)]">Data Analyst</strong> and{" "}
              <strong className="text-[var(--text)]">Business Analyst</strong> opportunities (Remote or Mumbai). Feel free to reach out directly.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[var(--accent)]" />
                {profile.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[var(--accent)]" />
                {profile.phone}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Email
                </>
              )}
            </button>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-medium hover:border-[var(--accent)] transition-colors"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-medium hover:border-[var(--accent)] transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-6 text-center text-xs text-[var(--text-muted)] print:hidden">
        © {new Date().getFullYear()} {profile.name} · Built with React, Vite &amp; Tailwind CSS
      </footer>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Resume Viewer Modal */}
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      {/* Copy Email Toast */}
      {copiedEmail && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg border border-[var(--success)] bg-[var(--surface)] text-xs font-mono text-[var(--text)] shadow-xl print:hidden">
          Copied {profile.email} to clipboard!
        </div>
      )}
    </div>
  );
}
