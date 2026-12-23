import React, { useEffect } from "react";
import { X, Printer, Mail, Phone, MapPin, Award } from "lucide-react";
import { profile, experience, education, skillGroups } from "../data/portfolioData";

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 print:static print:inset-auto print:z-auto print:bg-white print:p-0 print:block"
      onClick={onClose}
    >
      <div
        id="resume-print-area"
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-2xl print:max-w-none print:max-h-none print:overflow-visible print:rounded-none print:border-0 print:shadow-none print:bg-white print:text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface)] print:hidden">
          <span className="font-mono text-xs text-[var(--text-muted)]">
            RESUME_PREVIEW · {profile.name.toUpperCase()}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume"
              className="p-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="p-6 sm:p-8 space-y-6 text-sm print:p-0 print:space-y-4">
          {/* Header */}
          <div className="border-b border-[var(--border)] pb-4 space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">{profile.name}</h2>
            <p className="text-xs sm:text-sm font-medium text-[var(--accent)]">
              {profile.headline}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" />
                {profile.phone}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                {profile.email}
              </span>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-1.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Professional Summary
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              {profile.subheadline}
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Experience
            </h3>
            {experience.map((exp, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-semibold text-sm">
                    {exp.role} — {exp.company}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs text-[var(--text-muted)]">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-2.5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Education
            </h3>
            {education.map((edu, idx) => (
              <div key={idx} className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                <div>
                  <span className="font-semibold">{edu.degree}</span>
                  <span className="text-[var(--text-muted)]"> — {edu.institution}</span>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {edu.period} · {edu.status}
                </span>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Technical &amp; Analytical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillGroups.map((g) => (
                <div key={g.title}>
                  <span className="font-semibold text-[var(--text)]">{g.title}: </span>
                  <span className="text-[var(--text-muted)]">{g.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievement */}
          <div className="flex items-center gap-2 pt-2 border-t border-[var(--border)] text-xs text-[var(--text-muted)]">
            <Award className="w-4 h-4 text-[var(--success)] shrink-0" />
            <span>
              <strong className="text-[var(--text)]">Achievement:</strong> Secured 3rd Rank in First Year of B.Sc. Computer Science (Sem 6 CGPA: 9.1).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
