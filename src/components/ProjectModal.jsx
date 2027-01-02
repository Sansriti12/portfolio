import React, { useState, useEffect } from "react";
import {
  X,
  ExternalLink,
  ArrowRight,
  Copy,
  Check,
  Terminal,
  BarChart3,
  FileText,
  Download,
  LayoutDashboard,
  Images,
  ZoomIn,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState("case-study");
  const [selectedShot, setSelectedShot] = useState(0);
  const [zoomedImg, setZoomedImg] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveTab("case-study");
    setSelectedShot(0);
    setZoomedImg(null);
    setCopied(false);
  }, [project]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (zoomedImg) setZoomedImg(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, zoomedImg]);

  if (!project) return null;

  const copySnippet = () => {
    navigator.clipboard.writeText(project.snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const hasExtraTabs = Boolean(
    project.chartData ||
      project.snippet ||
      project.dashboardImage ||
      (project.screenshots && project.screenshots.length > 0)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Close Button */}
        <div className="sticky top-0 z-20 flex justify-end p-3 pointer-events-none">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="pointer-events-auto p-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)]/95 backdrop-blur text-[var(--text-muted)] hover:text-[var(--text)] shadow-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Header */}
        <div className="-mt-10 px-5 pb-4 border-b border-[var(--border)]">
          <div className="space-y-1 pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                {project.status}
              </span>
              <span className="text-xs text-[var(--text-muted)]">
                {project.badge}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold tracking-tight">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Pipeline / Visitor Flow / Vertical Selection Flow */}
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-mono">
          <div className="text-[var(--text-muted)] mb-2">
            {project.pipelineLabel || "PIPELINE"}:
          </div>
          {project.pipelineVertical ? (
            <ol className="space-y-1.5">
              {project.pipeline.map((step, idx) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center text-[11px] font-semibold shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-[var(--text)]">{step}</span>
                </li>
              ))}
            </ol>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              {project.pipeline.map((step, idx) => (
                <React.Fragment key={step}>
                  <span className="px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)]">
                    {step}
                  </span>
                  {idx < project.pipeline.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* Tabs (only shown when there are 2+ tabs) */}
        {hasExtraTabs && (
          <div className="px-5 pt-3 flex items-center gap-2 border-b border-[var(--border)] overflow-x-auto whitespace-nowrap">
            <button
              onClick={() => setActiveTab("case-study")}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                activeTab === "case-study"
                  ? "border-[var(--accent)] text-[var(--accent)]"
                  : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              BA / DA Case Study
            </button>
            {project.chartData && (
              <button
                onClick={() => setActiveTab("metrics")}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                  activeTab === "metrics"
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Visual Metrics
              </button>
            )}
            {project.snippet && (
              <button
                onClick={() => setActiveTab("code")}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                  activeTab === "code"
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                {project.codeTabLabel || "Formulas & Output"}
              </button>
            )}
            {project.dashboardImage && (
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                  activeTab === "dashboard"
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Excel Dashboard
              </button>
            )}
            {project.screenshots && project.screenshots.length > 0 && (
              <button
                onClick={() => setActiveTab("screenshots")}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors ${
                  activeTab === "screenshots"
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <Images className="w-3.5 h-3.5" />
                Screenshots ({project.screenshots.length})
              </button>
            )}
          </div>
        )}

        {/* Body */}
        <div className="p-5 space-y-4">
          {activeTab === "case-study" && (
            <div className="space-y-4 text-sm">
              {project.metric && (
                <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)]">
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
                    Outcome
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text)]">
                    {project.metric}
                  </p>
                </div>
              )}
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
                  1. Business Problem
                </h4>
                <p className="text-[var(--text-muted)] leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
                  2. Methodology &amp; Execution
                </h4>
                <p className="text-[var(--text-muted)] leading-relaxed">
                  {project.methodology}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--accent)] mb-1">
                  3. Key Insights
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-[var(--text-muted)]">
                  {project.insights.map((ins, i) => (
                    <li key={i}>{ins}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)]">
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[var(--success)] mb-1">
                  4. Next Steps
                </h4>
                <p className="text-xs sm:text-sm text-[var(--text)]">
                  {project.recommendation}
                </p>
              </div>
            </div>
          )}

          {activeTab === "metrics" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  {project.chartTitle}
                </h4>
                <span className="text-xs font-mono text-[var(--accent)]">
                  {project.yAxisLabel}
                </span>
              </div>
              <div className="h-64 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={project.chartData}
                    margin={{ top: 10, right: 12, left: 12, bottom: 4 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="var(--border)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="stage"
                      tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                      axisLine={{ stroke: "var(--border)" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      label={{
                        value: project.yAxisLabel,
                        angle: -90,
                        position: "insideLeft",
                        style: {
                          fill: "var(--text-muted)",
                          fontSize: 11,
                          textAnchor: "middle",
                        },
                      }}
                    />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (!active || !payload?.length) return null;
                        const row = payload[0].payload;
                        return (
                          <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--text)] shadow-lg">
                            <span className="font-semibold">{label}:</span>{" "}
                            <span className="font-mono text-[var(--accent)]">
                              {row.score}%
                            </span>
                            {row.detail && (
                              <span className="text-[var(--text-muted)]">
                                {" "}
                                ({row.detail})
                              </span>
                            )}
                          </div>
                        );
                      }}
                    />
                    <Bar
                      dataKey="score"
                      name="Purchase rate (%)"
                      fill="var(--accent)"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {project.chartNote && (
                <p className="text-xs text-[var(--text-muted)] italic">
                  {project.chartNote}
                </p>
              )}
            </div>
          )}

          {activeTab === "dashboard" && project.dashboardImage && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Actual Excel Dashboard Screenshot
                </span>
                <a
                  href={project.dashboardImage}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Full Image
                </a>
              </div>
              <div
                onClick={() =>
                  setZoomedImg({
                    src: project.dashboardImage,
                    alt: `${project.title} Dashboard`,
                  })
                }
                className="group relative cursor-zoom-in rounded-lg border border-[var(--border)] bg-white p-2 overflow-hidden"
              >
                <img
                  src={project.dashboardImage}
                  alt={`${project.title} Dashboard`}
                  className="w-full h-auto max-h-96 object-contain mx-auto"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-slate-900/80 px-2 py-1 text-xs text-white opacity-90 group-hover:opacity-100">
                  <ZoomIn className="w-3.5 h-3.5" />
                  Click to zoom
                </span>
              </div>
            </div>
          )}

          {activeTab === "screenshots" && project.screenshots && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {project.screenshots[selectedShot]?.caption}
                </span>
                <span className="text-xs font-mono text-[var(--accent)]">
                  {selectedShot + 1} / {project.screenshots.length}
                </span>
              </div>
              <div
                onClick={() =>
                  setZoomedImg({
                    src: project.screenshots[selectedShot]?.src,
                    alt: project.screenshots[selectedShot]?.caption,
                  })
                }
                className="group relative cursor-zoom-in rounded-lg border border-[var(--border)] bg-white p-2 overflow-hidden"
              >
                <img
                  src={project.screenshots[selectedShot]?.src}
                  alt={project.screenshots[selectedShot]?.caption}
                  className="w-full h-auto max-h-80 object-contain mx-auto"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-slate-900/80 px-2 py-1 text-xs text-white opacity-90 group-hover:opacity-100">
                  <ZoomIn className="w-3.5 h-3.5" />
                  Click to zoom
                </span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    onClick={() => setSelectedShot(idx)}
                    className={`rounded-md border overflow-hidden bg-white p-0.5 transition-all ${
                      selectedShot === idx
                        ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/40"
                        : "border-[var(--border)] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt={shot.caption}
                      className="w-full h-12 object-cover rounded-xs"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === "code" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {project.snippetTitle}
                </span>
                <button
                  onClick={copySnippet}
                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--success)]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-xs font-mono overflow-x-auto leading-relaxed text-[var(--text)]">
                <code>{project.snippet}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium hover:border-[var(--accent)] transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
            )}
            {project.workbookUrl && (
              <a
                href={project.workbookUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium hover:border-[var(--accent)] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Excel (.xlsx)
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {project.liveLabel || "Visit Live Website"}
              </a>
            )}
            {project.dashboardImage && (
              <a
                href={project.dashboardImage}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-fg)] text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Dashboard
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Image Zoom Lightbox */}
      {zoomedImg && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out"
          onClick={(e) => {
            e.stopPropagation();
            setZoomedImg(null);
          }}
        >
          <div
            className="relative max-w-6xl w-full max-h-[92vh] flex flex-col items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setZoomedImg(null)}
              aria-label="Close zoomed image"
              className="self-end inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border-strong)] text-xs text-[var(--text)] hover:border-[var(--accent)]"
            >
              <X className="w-4 h-4" />
              Close (Esc)
            </button>
            <img
              src={zoomedImg.src}
              alt={zoomedImg.alt}
              className="max-h-[84vh] w-auto max-w-full rounded-lg bg-white p-1.5 object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
