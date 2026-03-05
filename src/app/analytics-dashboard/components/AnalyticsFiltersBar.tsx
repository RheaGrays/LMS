'use client';

import { useState } from "react";
import Icon from "@/src/components/ui/AppIcon";

interface AnalyticsFiltersBarProps {
  onExport: (format: string) => void;
}

const DATE_PRESETS = ["Today", "This Week", "This Month", "Last Month", "Custom"];
const DEPARTMENTS = ["All Departments", "BSCS", "BSED", "BSBA", "BSN", "BSIT", "BSPSYCH"];

export default function AnalyticsFiltersBar({ onExport }: AnalyticsFiltersBarProps) {
  const [datePreset, setDatePreset] = useState("This Week");
  const [department, setDepartment] = useState("All Departments");
  const [showExportMenu, setShowExportMenu] = useState(false);

  return (
    <div className="bg-card border border-border rounded-lg px-5 py-4 shadow-card flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap">
      {/* Date range */}
      <div className="flex items-center gap-2">
        <Icon name="CalendarDaysIcon" size={16} variant="outline" className="text-[var(--color-text-secondary)]" />
        <div className="flex items-center gap-1 bg-[var(--color-muted)] rounded-md p-1">
          {DATE_PRESETS.map((p) => (
            <button
              key={p}
              onClick={() => setDatePreset(p)}
              className={`px-2.5 py-1 rounded text-xs font-medium transition-standard ${
                datePreset === p
                  ? "bg-[var(--color-primary)] text-white shadow-sm"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Department filter */}
      <div className="flex items-center gap-2">
        <Icon name="FunnelIcon" size={16} variant="outline" className="text-[var(--color-text-secondary)]" />
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="text-xs bg-[var(--color-muted)] border border-border rounded-md px-3 py-1.5 text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-ring)]"
        >
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Sync indicator */}
      <div className="flex items-center gap-1.5 text-xs text-[var(--color-success)]">
        <span className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" />
        <span>Live data</span>
      </div>

      {/* Export */}
      <div className="relative">
        <button
          onClick={() => setShowExportMenu((p) => !p)}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-accent)] text-white rounded-md text-xs font-semibold hover:bg-amber-700 transition-standard shadow-sm"
        >
          <Icon name="ArrowDownTrayIcon" size={14} variant="outline" />
          Export
          <Icon name="ChevronDownIcon" size={12} variant="outline" />
        </button>
        {showExportMenu && (
          <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-elevated z-20 min-w-[140px] py-1">
            {["CSV", "PDF", "Excel"].map((fmt) => (
              <button
                key={fmt}
                onClick={() => { onExport(fmt); setShowExportMenu(false); }}
                className="flex items-center gap-2 w-full px-4 py-2 text-xs text-[var(--color-text-primary)] hover:bg-[var(--color-muted)] transition-standard"
              >
                <Icon name="DocumentArrowDownIcon" size={13} variant="outline" className="text-[var(--color-text-secondary)]" />
                Export as {fmt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}