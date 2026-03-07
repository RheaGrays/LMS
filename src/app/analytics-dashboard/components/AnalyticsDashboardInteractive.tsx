'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/src/components/common/AdminSidebar';
import MetricsSummaryPanel from './MetricsSummaryPanel';
import PeakHourChart from './PeakHourChart';
import DailyAttendanceChart from './DailyAttendanceChart';
import DepartmentDistributionChart from './DepartmentDistributionChart';
import TopEntriesTable from './TopEntriesTable';
import Icon from '@/src/components/ui/AppIcon';

const DATE_PRESETS = ['Today', 'This Week', 'This Month', 'Last Month', 'Custom'];
const DEPARTMENTS = ['All Departments', 'BSCS', 'BSED', 'BSBA', 'BSN', 'BSIT', 'BSPSYCH'];

export default function AnalyticsDashboardInteractive() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [datePreset, setDatePreset] = useState('This Week');
  const [department, setDepartment] = useState('All Departments');
  const [exportToast, setExportToast] = useState<string | null>(null);
  const [showExportMenu, setShowExportMenu] = useState(false);

  useEffect(() => { setIsHydrated(true); }, []);

  const handleExport = (fmt: string) => {
    setExportToast(`Exporting as ${fmt}…`);
    setShowExportMenu(false);
    setTimeout(() => setExportToast(null), 3000);
  };

  const marginLeft = isHydrated ? (sidebarCollapsed ? '64px' : '220px') : '220px';

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar
        isCollapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        userRole="super_admin"
      />

      <main style={{ marginLeft }} className="transition-all duration-[250ms] ease-out min-h-screen flex flex-col">

        {/* ── Header ── */}
        <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-6 h-14">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-[9px]">CJC</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-gray-700">COR JESU COLLEGE</p>
                <p className="text-[9px] text-gray-400 uppercase tracking-widest">Learning and Information Resource Center</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Synced · Just now
              </div>
              <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-xs font-semibold hover:bg-gray-200 transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Admin Portal
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors">
                <Icon name="QrCodeIcon" size={12} variant="outline" />
                Kiosk Mode
              </button>
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-red-100">SA</div>
            </div>
          </div>
        </header>

        {/* ── Content ── */}
        <div className="flex-1 px-6 py-5 space-y-5 max-w-[1400px] w-full">

          {/* Page heading */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="text-xs text-gray-400 mt-0.5">Cor Jesu College — Learning &amp; Information Resource Center</p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-gray-500 bg-white border border-gray-100 shadow-sm px-3 py-1.5 rounded-lg">
              <Icon name="ClockIcon" size={12} variant="outline" />
              Last updated: Mar 5, 2026 at 10:00 AM
            </div>
          </div>

          {/* Filter bar */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm px-4 py-3 flex flex-wrap items-center gap-2">
            <Icon name="CalendarIcon" size={14} variant="outline" className="text-gray-400" />
            {DATE_PRESETS.map(p => (
              <button
                key={p}
                onClick={() => setDatePreset(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  datePreset === p
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {p}
              </button>
            ))}

            <div className="w-px h-5 bg-gray-200 mx-1" />

            <Icon name="FunnelIcon" size={13} variant="outline" className="text-gray-400" />
            <select
              value={department}
              onChange={e => setDepartment(e.target.value)}
              className="text-xs bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-gray-600 focus:outline-none focus:ring-2 focus:ring-red-200 cursor-pointer"
            >
              {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
            </select>

            <div className="flex-1" />

            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live data
            </div>

            <div className="relative">
              <button
                onClick={() => setShowExportMenu(p => !p)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-xs font-semibold hover:bg-gray-700 transition-colors"
              >
                <Icon name="ArrowDownTrayIcon" size={12} variant="outline" />
                Export
                <Icon name="ChevronDownIcon" size={10} variant="outline" />
              </button>
              {showExportMenu && (
                <div className="absolute right-0 top-full mt-1.5 bg-white border border-gray-100 rounded-xl shadow-lg z-20 py-1 min-w-[140px]">
                  {['CSV', 'PDF', 'Excel'].map(fmt => (
                    <button key={fmt} onClick={() => handleExport(fmt)}
                      className="flex items-center gap-2 w-full px-4 py-2 text-xs text-gray-600 hover:bg-gray-50"
                    >
                      <Icon name="DocumentArrowDownIcon" size={12} variant="outline" className="text-gray-400" />
                      Export as {fmt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Metrics */}
          <MetricsSummaryPanel />

          {/* Charts row 1 */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <PeakHourChart />
            <DailyAttendanceChart />
          </div>

          {/* Charts row 2 */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <DepartmentDistributionChart />
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md bg-amber-50 flex items-center justify-center">
                  <Icon name="SparklesIcon" size={13} variant="outline" className="text-amber-500" />
                </div>
                <h3 className="text-sm font-bold text-gray-800">Usage Insights</h3>
              </div>
              <div className="space-y-1">
                {[
                  { label: 'Busiest Day of Week',    value: 'Tuesday', icon: 'CalendarIcon',  color: 'text-blue-500',    bg: 'bg-blue-50'    },
                  { label: 'Avg Session Duration',   value: '1h 42m',  icon: 'ClockIcon',      color: 'text-emerald-500', bg: 'bg-emerald-50' },
                  { label: 'Denied Entries (Month)', value: '23',      icon: 'XCircleIcon',    color: 'text-red-500',     bg: 'bg-red-50'     },
                  { label: 'New Students Registered',value: '47',      icon: 'UserPlusIcon',   color: 'text-violet-500',  bg: 'bg-violet-50'  },
                  { label: 'Offline Scans Synced',   value: '156',     icon: 'ArrowPathIcon',  color: 'text-cyan-500',    bg: 'bg-cyan-50'    },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${item.bg}`}>
                      <Icon name={item.icon as any} size={13} variant="outline" className={item.color} />
                    </div>
                    <span className="text-xs text-gray-500 flex-1">{item.label}</span>
                    <span className="text-xs font-bold text-gray-800">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top entries */}
          <TopEntriesTable />

        </div>

        <footer className="px-6 py-4">
          <p className="text-[10px] text-gray-300 text-center">
            © {new Date().getFullYear()} Cor Jesu College — Library Information System
          </p>
        </footer>
      </main>

      {exportToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-semibold">
          <Icon name="ArrowDownTrayIcon" size={13} variant="outline" />
          {exportToast}
        </div>
      )}
    </div>
  );
}