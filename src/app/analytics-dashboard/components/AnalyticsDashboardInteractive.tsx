'use client';

import { useState, useEffect } from "react";
import AdminSidebar from "@/src/components/common/AdminSidebar";
import MetricsSummaryPanel from "./MetricsSummaryPanel";
import PeakHourChart from "./PeakHourChart";
import DailyAttendanceChart from "./DailyAttendanceChart";
import DepartmentDistributionChart from "./DepartmentDistributionChart";
import AnalyticsFiltersBar from "./AnalyticsFiltersBar";
import TopEntriesTable from "./TopEntriesTable";
import Icon from "@/src/components/ui/AppIcon";

export default function AnalyticsDashboardInteractive() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [exportToast, setExportToast] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleExport = (format: string) => {
    setExportToast(`Exporting data as ${format}...`);
    setTimeout(() => setExportToast(null), 3000);
  };

  const contentMargin = isHydrated
    ? sidebarCollapsed ? "lg:ml-[64px]" : "lg:ml-[240px]"
    : "lg:ml-[240px]";

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <AdminSidebar
        isCollapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        userRole="super_admin"
      />

      {/* Main content */}
      <div className={`transition-all duration-[250ms] ease-out ${contentMargin} pt-16 lg:pt-0`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">

          {/* Page header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Icon name="ChartBarIcon" size={22} variant="solid" className="text-[var(--color-primary)]" />
                <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Analytics Dashboard</h1>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Cor Jesu College — Learning &amp; Information Resource Center
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)] bg-[var(--color-surface)] border border-border rounded-lg px-3 py-2">
              <Icon name="ClockIcon" size={14} variant="outline" />
              <span>Last updated: Mar 4, 2026 at 2:52 PM</span>
            </div>
          </div>

          {/* Filters bar */}
          <div className="mb-6">
            <AnalyticsFiltersBar onExport={handleExport} />
          </div>

          {/* Metrics summary */}
          <div className="mb-6">
            <MetricsSummaryPanel />
          </div>

          {/* Charts row 1 */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
            <PeakHourChart />
            <DailyAttendanceChart />
          </div>

          {/* Charts row 2 */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
            <DepartmentDistributionChart />

            {/* Quick stats panel */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-card flex flex-col gap-4">
              <div className="flex items-center gap-2 mb-1">
                <Icon name="SparklesIcon" size={18} variant="outline" className="text-[var(--color-accent)]" />
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Usage Insights</h3>
              </div>

              {[
                { label: "Busiest Day of Week", value: "Tuesday", icon: "CalendarIcon", color: "text-[var(--color-primary)]" },
                { label: "Avg Session Duration", value: "1h 42m", icon: "ClockIcon", color: "text-[var(--color-success)]" },
                { label: "Denied Entries (Month)", value: "23", icon: "XCircleIcon", color: "text-[var(--color-error)]" },
                { label: "New Students Registered", value: "47", icon: "UserPlusIcon", color: "text-[var(--color-accent)]" },
                { label: "Offline Scans Synced", value: "156", icon: "ArrowPathIcon", color: "text-[var(--color-secondary)]" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <div className="w-8 h-8 rounded-md bg-[var(--color-muted)] flex items-center justify-center flex-shrink-0">
                    <Icon name={item.icon as any} size={16} variant="outline" className={item.color} />
                  </div>
                  <span className="text-sm text-[var(--color-text-secondary)] flex-1">{item.label}</span>
                  <span className="text-sm font-bold text-[var(--color-text-primary)]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top entries table */}
          <div className="mb-6">
            <TopEntriesTable />
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-[var(--color-text-secondary)] py-4 border-t border-border">
            &copy; {new Date().getFullYear()} Cor Jesu College — Library Information System. All rights reserved.
          </div>
        </div>
      </div>

      {/* Export toast */}
      {exportToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[var(--color-primary)] text-white px-5 py-3 rounded-lg shadow-elevated flex items-center gap-2 text-sm font-medium animate-fade-in">
          <Icon name="ArrowDownTrayIcon" size={16} variant="outline" />
          {exportToast}
        </div>
      )}
    </div>
  );
}