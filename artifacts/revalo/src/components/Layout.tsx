import React from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Inbox,
  Database,
  BrainCircuit,
  Calculator,
  ShieldCheck,
  PackageSearch,
  RefreshCcw,
  Workflow,
  BarChart4,
  Bell,
} from "lucide-react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/claims-ingestion", label: "Claims Ingestion", icon: Inbox },
  { path: "/master-data", label: "Master Data", icon: Database },
  { path: "/ai-categorisation", label: "AI Categorisation", icon: BrainCircuit },
  { path: "/reconciliation", label: "Automated Recon", icon: Calculator },
  { path: "/soh-validation", label: "SOH Validation", icon: ShieldCheck },
  { path: "/stock-reconciliation", label: "Stock Recon", icon: PackageSearch },
  { path: "/returns-validation", label: "Returns Validation", icon: RefreshCcw },
  { path: "/workflow-approvals", label: "Workflow Approvals", icon: Workflow },
  { path: "/reporting", label: "Reporting & Audit", icon: BarChart4 },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const currentTitle =
    navItems.find((item) => item.path === location)?.label || "Platform";

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <aside className="w-60 bg-secondary/50 border-r border-border flex flex-col fixed inset-y-0 z-10">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold">
              7
            </div>
            <h1 className="text-xl font-bold tracking-tight">Revalo</h1>
          </div>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">
            By 720 Degrees
          </p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-primary/10 text-primary border-l-2 border-primary shadow-[inset_0_0_20px_rgba(0,102,255,0.05)]"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? "text-primary" : ""}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border bg-secondary/30">
          <div className="flex items-center gap-3">
            <Avatar className="w-9 h-9 border border-border">
              <AvatarImage src="https://i.pravatar.cc/150?u=sarah" />
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium leading-none">
                Sarah Mitchell
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                Finance Admin
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-60 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">{currentTitle}</h2>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-green-500">
                AI Engine: Active
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
            </button>
            <Avatar className="w-8 h-8 border border-border cursor-pointer">
              <AvatarImage src="https://i.pravatar.cc/150?u=sarah" />
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8 overflow-x-hidden">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-7xl mx-auto"
          >
            {children}
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="py-6 px-8 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © 2025 720 Degrees | Revalo — AI-Powered Rebates Reconciliation & Validation Platform | v1.0.0
          </p>
        </footer>
      </main>
    </div>
  );
}
