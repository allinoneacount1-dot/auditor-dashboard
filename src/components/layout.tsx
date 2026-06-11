"use client";

import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Search,
  FileText,
  GitCompare,
  Lightbulb,
  Shield,
  Globe,
  Settings,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { clsx } from "clsx";

const navGroups = [
  {
    label: "Overview",
    items: [
      { icon: <LayoutDashboard size={16} />, label: "Dashboard", href: "/", active: true },
      { icon: <Search size={16} />, label: "Projects", href: "/projects", badge: "24" },
    ],
  },
  {
    label: "Audit",
    items: [
      { icon: <FileText size={16} />, label: "Reports", href: "/reports", badge: "12" },
      { icon: <GitCompare size={16} />, label: "Competitors", href: "/competitors" },
      { icon: <Lightbulb size={16} />, label: "Patterns", href: "/patterns", badge: "156" },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { icon: <Shield size={16} />, label: "Security", href: "/security" },
      { icon: <Globe size={16} />, label: "Web3", href: "/web3" },
    ],
  },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={clsx(
        "fixed left-0 top-0 bottom-0 z-40 bg-bg-secondary border-r border-border-primary transition-all duration-200 flex flex-col",
        collapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-12 px-3 border-b border-border-primary shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-aurum flex items-center justify-center">
              <span className="text-bg-primary font-bold text-xs">A</span>
            </div>
            <span className="text-title text-text-primary font-semibold">Auditor</span>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-md text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
        >
          {collapsed ? <Menu size={16} /> : <X size={16} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <div className="px-3 mb-1">
                <span className="text-label text-text-muted">{group.label}</span>
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = "active" in item && item.active;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={clsx(
                      "flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm transition-colors",
                      isActive
                        ? "bg-aurum-dim text-aurum"
                        : "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary"
                    )}
                  >
                    {item.icon}
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {"badge" in item && item.badge && (
                          <span className="px-1.5 py-0.5 rounded text-mono-sm bg-bg-tertiary text-text-muted">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-border-primary p-2 shrink-0">
        <a
          href="/settings"
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-md text-sm text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
        >
          <Settings size={16} />
          {!collapsed && <span>Settings</span>}
        </a>
      </div>
    </aside>
  );
}

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="h-12 border-b border-border-primary bg-bg-secondary/50 backdrop-blur-sm flex items-center justify-between px-4 shrink-0">
      <div>
        <h1 className="text-title text-text-primary">{title}</h1>
        {subtitle && <p className="text-caption text-text-muted">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-bg-tertiary border border-border-primary">
          <Search size={14} className="text-text-muted" />
          <span className="text-caption text-text-muted">Search projects...</span>
          <span className="text-mono-sm text-text-muted px-1 py-0.5 rounded bg-bg-card">⌘K</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-aurum flex items-center justify-center">
          <span className="text-bg-primary font-bold text-xs">A</span>
        </div>
      </div>
    </header>
  );
}

export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-56 flex flex-col">
        <Header title="Dashboard" subtitle="Global Project Intelligence" />
        <main className="flex-1 p-4 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
