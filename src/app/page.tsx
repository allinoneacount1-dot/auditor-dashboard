"use client";

import { DashboardLayout } from "@/components/layout";
import {
  SectionLabel,
  StatCard,
  ScoreRing,
  ScoreBar,
  AuditCard,
  PatternCard,
  RecommendationItem,
  CompetitorRow,
  StatusBadge,
} from "@/components/ui";
import { TrendingUp, TrendingDown, Globe, Shield, Zap, Eye } from "lucide-react";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Top Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 stagger">
          <StatCard
            label="Projects Audited"
            value="24"
            change="+3 this week"
            positive={true}
            icon={<Globe size={14} />}
          />
          <StatCard
            label="Avg Audit Score"
            value="72/100"
            change="+5 vs last month"
            positive={true}
            icon={<TrendingUp size={14} />}
          />
          <StatCard
            label="Critical Issues"
            value="8"
            change="-2 resolved"
            positive={true}
            icon={<Shield size={14} />}
          />
          <StatCard
            label="Patterns Found"
            value="156"
            change="+12 new"
            positive={true}
            icon={<Zap size={14} />}
          />
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-4">
          {/* Left: Audit Scores */}
          <div className="lg:col-span-4 space-y-4">
            <AuditCard>
              <SectionLabel>Audit Overview</SectionLabel>
              <div className="flex items-center justify-center py-4">
                <div className="relative">
                  <ScoreRing score={72} size={120} strokeWidth={8} />
                </div>
              </div>
              <div className="space-y-2 mt-2">
                <ScoreBar label="Branding" score={78} />
                <ScoreBar label="UI Design" score={82} />
                <ScoreBar label="UX" score={65} />
                <ScoreBar label="Technical" score={88} />
                <ScoreBar label="Product" score={71} />
                <ScoreBar label="Web3" score={58} />
                <ScoreBar label="Security" score={74} />
              </div>
            </AuditCard>

            <AuditCard>
              <SectionLabel>Recent Activity</SectionLabel>
              <div className="space-y-2 mt-2">
                {[
                  { project: "AUREN Protocol", score: 72, time: "2h ago", status: "pass" as const },
                  { project: "Hyperliquid", score: 94, time: "5h ago", status: "pass" as const },
                  { project: "Jupiter", score: 88, time: "1d ago", status: "pass" as const },
                  { project: "Drift", score: 61, time: "2d ago", status: "warn" as const },
                  { project: "Kamino", score: 79, time: "3d ago", status: "pass" as const },
                ].map((item) => (
                  <div key={item.project} className="flex items-center justify-between p-2 rounded-md bg-bg-tertiary">
                    <div>
                      <div className="text-body text-text-primary">{item.project}</div>
                      <div className="text-caption text-text-muted">{item.time}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-mono text-text-primary font-medium">{item.score}</span>
                      <StatusBadge status={item.status} />
                    </div>
                  </div>
                ))}
              </div>
            </AuditCard>
          </div>

          {/* Center: Projects & Patterns */}
          <div className="lg:col-span-5 space-y-4">
            <AuditCard>
              <SectionLabel>Top Audited Projects</SectionLabel>
              <div className="space-y-2 mt-2">
                {[
                  { name: "Hyperliquid", category: "DeFi / DEX", score: 94, trend: "up" },
                  { name: "Jupiter", category: "DeFi / Aggregator", score: 88, trend: "up" },
                  { name: "Phantom", category: "Wallet", score: 91, trend: "up" },
                  { name: "AUREN Protocol", category: "RWA / AI", score: 72, trend: "up" },
                  { name: "Kamino", category: "DeFi / Lending", score: 79, trend: "down" },
                  { name: "Drift", category: "DeFi / Perps", score: 61, trend: "down" },
                  { name: "Raydium", category: "DeFi / AMM", score: 76, trend: "up" },
                  { name: "MarginFi", category: "DeFi / Lending", score: 68, trend: "down" },
                ].map((project) => (
                  <div key={project.name} className="flex items-center justify-between p-2.5 rounded-md bg-bg-tertiary hover:bg-bg-elevated transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-bg-card flex items-center justify-center">
                        <span className="text-title text-aurum font-mono text-xs">{project.name[0]}</span>
                      </div>
                      <div>
                        <div className="text-title text-text-primary">{project.name}</div>
                        <div className="text-caption text-text-muted">{project.category}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-headline font-mono font-bold ${
                        project.score >= 80 ? "text-verdant" : project.score >= 60 ? "text-aurum" : "text-ember"
                      }`}>
                        {project.score}
                      </span>
                      {project.trend === "up" ? (
                        <TrendingUp size={14} className="text-verdant" />
                      ) : (
                        <TrendingDown size={14} className="text-ember" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AuditCard>

            <AuditCard>
              <SectionLabel>Design Patterns Discovered</SectionLabel>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <PatternCard
                  title="Split-Screen Hero"
                  description="Two-column layout with dramatic gap"
                  source="AUREN, Hyperliquid"
                  category="Hero"
                />
                <PatternCard
                  title="Live Data Ticker"
                  description="Real-time streaming data with tick animation"
                  source="Bloomberg, DexScreener"
                  category="Data"
                />
                <PatternCard
                  title="Glass Card Grid"
                  description="Bento-style asymmetric card layout"
                  source="Phantom, Vercel"
                  category="Layout"
                />
                <PatternCard
                  title="Score Ring"
                  description="Circular progress indicator for scores"
                  source="Linear, Stripe"
                  category="Component"
                />
              </div>
            </AuditCard>
          </div>

          {/* Right: Recommendations & Competitors */}
          <div className="lg:col-span-3 space-y-4">
            <AuditCard>
              <SectionLabel>Top Recommendations</SectionLabel>
              <div className="space-y-2 mt-2">
                <RecommendationItem
                  priority="critical"
                  title="Fix mobile responsive"
                  description="Hero section breaks on <1024px. Grid doesn't collapse properly."
                />
                <RecommendationItem
                  priority="high"
                  title="Add social proof"
                  description="No user count, TVL growth chart, or testimonials visible."
                />
                <RecommendationItem
                  priority="high"
                  title="Consolidate CTAs"
                  description="5 'Open Vault' buttons confuse users. Keep 1 primary."
                />
                <RecommendationItem
                  priority="medium"
                  title="Improve copy specificity"
                  description="Replace 'next evolution' with specific outcomes like '7.2% APY'."
                />
                <RecommendationItem
                  priority="medium"
                  title="Add partner logos"
                  description="CertiK, OpenZeppelin mentioned but no visual logos."
                />
                <RecommendationItem
                  priority="low"
                  title="Add skip navigation"
                  description="Accessibility: no skip-to-content link for keyboard users."
                />
              </div>
            </AuditCard>

            <AuditCard>
              <SectionLabel>Competitor Comparison</SectionLabel>
              <div className="space-y-2 mt-2">
                <CompetitorRow
                  name="Hyperliquid"
                  score={94}
                  strengths={["Speed", "UX", "Trust"]}
                  weaknesses={["Mobile"]}
                />
                <CompetitorRow
                  name="Jupiter"
                  score={88}
                  strengths={["Design", "Data"]}
                  weaknesses={["Onboarding"]}
                />
                <CompetitorRow
                  name="AUREN"
                  score={72}
                  strengths={["Innovation", "AI"]}
                  weaknesses={["Mobile", "Social Proof", "CTA"]}
                />
                <CompetitorRow
                  name="Drift"
                  score={61}
                  strengths={["Features"]}
                  weaknesses={["UX", "Design", "Copy"]}
                />
              </div>
            </AuditCard>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
