import { type ReactNode } from "react";
import { clsx } from "clsx";

/* ═══════════════════════════════════════════════════════════════
   AUDITOR DASHBOARD — Component Library
   ═══════════════════════════════════════════════════════════════ */

/* ── Section Label ── */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="text-label text-aurum mb-2 block">
      {children}
    </span>
  );
}

/* ── Score Ring (SVG circular progress) ── */
export function ScoreRing({
  score,
  size = 80,
  strokeWidth = 6,
  label,
}: {
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 80 ? "#6FAE7C" : score >= 60 ? "#C8A24B" : score >= 40 ? "#D98A5B" : "#E06B6B";

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border-primary)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <span className="text-title text-text-primary font-mono font-bold">{score}</span>
      </div>
      {label && <span className="text-caption text-text-muted">{label}</span>}
    </div>
  );
}

/* ── Score Bar (horizontal) ── */
export function ScoreBar({
  label,
  score,
  max = 100,
}: {
  label: string;
  score: number;
  max?: number;
}) {
  const pct = Math.min((score / max) * 100, 100);
  const color =
    pct >= 80 ? "bg-verdant" : pct >= 60 ? "bg-aurum" : pct >= 40 ? "bg-ember" : "bg-coral";

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className="text-body text-text-secondary">{label}</span>
        <span className="text-mono text-text-primary font-medium">{score}/{max}</span>
      </div>
      <div className="h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ── Audit Card ── */
export function AuditCard({
  children,
  className = "",
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={clsx(
        "glass-card p-4",
        hover && "hover:border-aurum/20 transition-colors cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ── Stat Card ── */
export function StatCard({
  label,
  value,
  change,
  positive = true,
  icon,
}: {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon?: ReactNode;
}) {
  return (
    <AuditCard>
      <div className="flex items-start justify-between mb-2">
        <span className="text-caption text-text-muted">{label}</span>
        {icon && <span className="text-text-muted">{icon}</span>}
      </div>
      <div className="text-headline text-text-primary font-mono font-bold">{value}</div>
      {change && (
        <div className={clsx("text-mono-sm mt-1", positive ? "text-verdant" : "text-ember")}>
          {change}
        </div>
      )}
    </AuditCard>
  );
}

/* ── Pattern Card ── */
export function PatternCard({
  title,
  description,
  source,
  category,
}: {
  title: string;
  description: string;
  source: string;
  category: string;
}) {
  return (
    <AuditCard hover>
      <div className="flex items-center gap-2 mb-2">
        <span className="px-1.5 py-0.5 rounded text-mono-sm bg-aurum-dim text-aurum">
          {category}
        </span>
        <span className="text-mono-sm text-text-muted">{source}</span>
      </div>
      <h4 className="text-title text-text-primary mb-1">{title}</h4>
      <p className="text-caption">{description}</p>
    </AuditCard>
  );
}

/* ── Recommendation Item ── */
export function RecommendationItem({
  priority,
  title,
  description,
}: {
  priority: "critical" | "high" | "medium" | "low";
  title: string;
  description: string;
}) {
  const priorityConfig = {
    critical: { bg: "bg-coral/10", text: "text-coral", label: "CRITICAL" },
    high: { bg: "bg-ember/10", text: "text-ember", label: "HIGH" },
    medium: { bg: "bg-aurum-dim", text: "text-aurum", label: "MEDIUM" },
    low: { bg: "bg-bg-tertiary", text: "text-text-muted", label: "LOW" },
  };

  const config = priorityConfig[priority];

  return (
    <div className="flex gap-3 p-3 rounded-lg bg-bg-secondary border border-border-primary">
      <span className={clsx("px-1.5 py-0.5 rounded text-mono-sm font-medium shrink-0 h-fit", config.bg, config.text)}>
        {config.label}
      </span>
      <div>
        <h4 className="text-title text-text-primary mb-0.5">{title}</h4>
        <p className="text-caption">{description}</p>
      </div>
    </div>
  );
}

/* ── Competitor Row ── */
export function CompetitorRow({
  name,
  score,
  strengths,
  weaknesses,
}: {
  name: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
}) {
  return (
    <div className="grid grid-cols-12 gap-4 p-3 rounded-lg bg-bg-secondary border border-border-primary items-center">
      <div className="col-span-3">
        <span className="text-title text-text-primary">{name}</span>
      </div>
      <div className="col-span-2">
        <span className={clsx(
          "text-headline font-mono font-bold",
          score >= 80 ? "text-verdant" : score >= 60 ? "text-aurum" : "text-ember"
        )}>
          {score}
        </span>
      </div>
      <div className="col-span-3">
        <div className="flex flex-wrap gap-1">
          {strengths.map((s) => (
            <span key={s} className="px-1.5 py-0.5 rounded text-mono-sm bg-verdant/10 text-verdant">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="col-span-4">
        <div className="flex flex-wrap gap-1">
          {weaknesses.map((w) => (
            <span key={w} className="px-1.5 py-0.5 rounded text-mono-sm bg-ember/10 text-ember">
              {w}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Status Badge ── */
export function StatusBadge({
  status,
}: {
  status: "pass" | "warn" | "fail" | "info";
}) {
  const config = {
    pass: { bg: "bg-verdant/10", text: "text-verdant", label: "PASS" },
    warn: { bg: "bg-aurum-dim", text: "text-aurum", label: "WARN" },
    fail: { bg: "bg-coral/10", text: "text-coral", label: "FAIL" },
    info: { bg: "bg-signal-dim", text: "text-signal", label: "INFO" },
  };

  const c = config[status];

  return (
    <span className={clsx("px-2 py-0.5 rounded text-mono-sm font-medium", c.bg, c.text)}>
      {c.label}
    </span>
  );
}

/* ── Nav Link ── */
export function NavLink({
  href,
  icon,
  label,
  active = false,
  badge,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  active?: boolean;
  badge?: string;
}) {
  return (
    <a
      href={href}
      className={clsx(
        "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
        active
          ? "bg-aurum-dim text-aurum"
          : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary"
      )}
    >
      {icon}
      <span className="flex-1">{label}</span>
      {badge && (
        <span className="px-1.5 py-0.5 rounded text-mono-sm bg-bg-tertiary text-text-muted">
          {badge}
        </span>
      )}
    </a>
  );
}

/* ── Table ── */
export function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border-primary">
            {headers.map((h) => (
              <th key={h} className="px-3 py-2 text-left text-label text-text-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border-primary/50 hover:bg-bg-secondary/50 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2.5 text-body text-text-secondary">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
