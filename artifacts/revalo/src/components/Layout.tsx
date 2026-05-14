import React, { useState, useRef, useEffect } from "react";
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
  X,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Zap,
  TrendingUp,
  FileWarning,
  CircleCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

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

type NotifSeverity = "critical" | "warning" | "info" | "success";

interface Notification {
  id: string;
  type: "ai_alert" | "sla_breach" | "approval" | "reconciliation" | "system";
  severity: NotifSeverity;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    type: "ai_alert",
    severity: "critical",
    title: "AI Anomaly Detected",
    body: "Illogical inventory movement detected — SKU-AML-500 | Sigma Healthcare. Closing stock cannot support claimed quantity.",
    time: "2 min ago",
    read: false,
  },
  {
    id: "n2",
    type: "sla_breach",
    severity: "critical",
    title: "SLA Breach — Batch B-2025-041",
    body: "Approval deadline exceeded by 3 hours. Batch assigned to Finance Director Sarah Mitchell for urgent review.",
    time: "14 min ago",
    read: false,
  },
  {
    id: "n3",
    type: "approval",
    severity: "warning",
    title: "Approval Required",
    body: "SOH batch from API Healthcare — $328,000 is pending your sign-off. Escalated due to threshold breach.",
    time: "31 min ago",
    read: false,
  },
  {
    id: "n4",
    type: "ai_alert",
    severity: "warning",
    title: "Over-Claiming Pattern",
    body: "SKU-RVX-10 | API Healthcare — Claimed quantity is 340% above logical maximum based on closing stock report.",
    time: "47 min ago",
    read: false,
  },
  {
    id: "n5",
    type: "reconciliation",
    severity: "warning",
    title: "Threshold Breach — 27 Lines",
    body: "Automated reconciliation flagged 27 claim lines exceeding the ±5% variance threshold. Manual review required.",
    time: "1 hr ago",
    read: false,
  },
  {
    id: "n6",
    type: "approval",
    severity: "info",
    title: "Approval Request",
    body: "Chemist Warehouse Distribution submitted Retail batch CLM-2025-0089 ($185,000) awaiting Level 2 approval.",
    time: "2 hr ago",
    read: true,
  },
  {
    id: "n7",
    type: "system",
    severity: "info",
    title: "Master Data Updated",
    body: "Contract pricing record for Sigma Healthcare updated by James Okafor (Finance Manager). Pending maker-checker approval.",
    time: "3 hr ago",
    read: true,
  },
  {
    id: "n8",
    type: "reconciliation",
    severity: "success",
    title: "Reconciliation Complete",
    body: "Batch B-2025-039 fully reconciled — 1,195 lines auto-matched (93.1%). 62 lines flagged for review.",
    time: "4 hr ago",
    read: true,
  },
  {
    id: "n9",
    type: "ai_alert",
    severity: "info",
    title: "AI Categorisation Done",
    body: "312 claim lines categorised today. NLP average confidence: 91.4%. 25 lines routed to manual review queue.",
    time: "5 hr ago",
    read: true,
  },
  {
    id: "n10",
    type: "system",
    severity: "success",
    title: "PBS Disclosure Report Ready",
    body: "H1 2025 PBS Disclosure Report has been generated and is pending Finance Director approval before government submission.",
    time: "Yesterday",
    read: true,
  },
];

const severityConfig: Record<NotifSeverity, { color: string; bg: string; border: string }> = {
  critical: {
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
  },
  warning: {
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
  },
  info: {
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
  },
  success: {
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/30",
  },
};

const typeIcon: Record<Notification["type"], React.ReactNode> = {
  ai_alert: <Zap className="w-3.5 h-3.5" />,
  sla_breach: <Clock className="w-3.5 h-3.5" />,
  approval: <FileWarning className="w-3.5 h-3.5" />,
  reconciliation: <TrendingUp className="w-3.5 h-3.5" />,
  system: <CircleCheck className="w-3.5 h-3.5" />,
};

const typeLabel: Record<Notification["type"], string> = {
  ai_alert: "AI Alert",
  sla_breach: "SLA Breach",
  approval: "Approval",
  reconciliation: "Reconciliation",
  system: "System",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const panelRef = useRef<HTMLDivElement>(null);

  const currentTitle =
    navItems.find((item) => item.path === location)?.label || "Platform";

  const unreadCount = notifications.filter((n) => !n.read).length;

  const displayed = filter === "unread"
    ? notifications.filter((n) => !n.read)
    : notifications;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function dismiss(id: string) {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }

  function markRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        notifOpen &&
        panelRef.current &&
        !panelRef.current.contains(e.target as Node)
      ) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [notifOpen]);

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <aside
        className="w-60 border-r border-sidebar-border flex flex-col fixed inset-y-0 z-10"
        style={{ background: "linear-gradient(180deg, #0a1f1f 0%, #051414 60%, #030e0e 100%)" }}
      >
        <div className="px-5 py-5 border-b border-border">
          <img
            src="/logo-720.png"
            alt="720 Degrees"
            className="h-8 w-auto object-contain mb-3"
          />
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
            Revalo Platform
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
                    ? "bg-primary/10 text-primary border-l-2 border-primary shadow-[inset_0_0_20px_rgba(2,188,188,0.07)]"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
              <span className="text-sm font-medium leading-none">Sarah Mitchell</span>
              <span className="text-xs text-muted-foreground mt-1">Finance Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-60 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">{currentTitle}</h2>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-green-500">AI Engine: Active</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              data-testid="button-notifications"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center px-0.5 leading-none">
                  {unreadCount}
                </span>
              )}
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

      {/* Notifications Panel Overlay */}
      <AnimatePresence>
        {notifOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="notif-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-30"
            />

            {/* Panel */}
            <motion.div
              key="notif-panel"
              ref={panelRef}
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 h-full w-[400px] z-40 flex flex-col border-l border-border"
              style={{ background: "linear-gradient(180deg, #061414 0%, #040e0e 100%)" }}
            >
              {/* Panel Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-primary" />
                  <span className="font-semibold text-sm">Notifications</span>
                  {unreadCount > 0 && (
                    <Badge
                      className="bg-red-500/15 text-red-400 border-red-500/30 text-[10px] px-1.5 py-0.5"
                      variant="outline"
                    >
                      {unreadCount} unread
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-[11px] text-primary hover:text-primary/80 transition-colors font-medium"
                      data-testid="button-mark-all-read"
                    >
                      Mark all read
                    </button>
                  )}
                  <button
                    onClick={() => setNotifOpen(false)}
                    className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    data-testid="button-close-notifications"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Filter tabs */}
              <div className="flex gap-1 px-5 pt-3 pb-1">
                {(["all", "unread"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-md transition-all ${
                      filter === f
                        ? "bg-primary/15 text-primary border border-primary/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                    data-testid={`button-filter-${f}`}
                  >
                    {f === "all" ? `All (${notifications.length})` : `Unread (${unreadCount})`}
                  </button>
                ))}
              </div>

              {/* Notification List */}
              <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
                <AnimatePresence initial={false}>
                  {displayed.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center h-40 text-muted-foreground gap-2"
                    >
                      <CheckCircle2 className="w-8 h-8 text-green-500/50" />
                      <p className="text-sm">All caught up</p>
                    </motion.div>
                  ) : (
                    displayed.map((n) => {
                      const s = severityConfig[n.severity];
                      return (
                        <motion.div
                          key={n.id}
                          layout
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 24, height: 0, marginBottom: 0 }}
                          transition={{ duration: 0.18 }}
                          onClick={() => markRead(n.id)}
                          className={`relative group rounded-lg border p-3.5 cursor-pointer transition-all ${s.border} ${
                            n.read
                              ? "bg-white/[0.02] opacity-60 hover:opacity-90"
                              : `${s.bg} hover:brightness-110`
                          }`}
                          data-testid={`notification-item-${n.id}`}
                        >
                          {/* Unread dot */}
                          {!n.read && (
                            <span className="absolute top-3.5 right-10 w-1.5 h-1.5 rounded-full bg-primary" />
                          )}

                          {/* Dismiss button */}
                          <button
                            onClick={(e) => { e.stopPropagation(); dismiss(n.id); }}
                            className="absolute top-2.5 right-2.5 p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
                            data-testid={`button-dismiss-${n.id}`}
                          >
                            <X className="w-3 h-3" />
                          </button>

                          {/* Type badge + time */}
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className={`flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider ${s.color}`}>
                              {typeIcon[n.type]}
                              {typeLabel[n.type]}
                            </span>
                            <span className="text-[10px] text-muted-foreground ml-auto pr-5">
                              {n.time}
                            </span>
                          </div>

                          <p className="text-xs font-semibold text-foreground mb-1 leading-snug pr-4">
                            {n.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">
                            {n.body}
                          </p>
                        </motion.div>
                      );
                    })
                  )}
                </AnimatePresence>
              </div>

              {/* Panel Footer */}
              <div className="px-5 py-4 border-t border-border">
                <p className="text-[10px] text-muted-foreground text-center">
                  Notifications are generated by the AI Engine and Workflow Automation module.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
