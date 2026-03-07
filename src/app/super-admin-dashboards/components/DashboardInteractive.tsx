'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/src/components/common/AdminSidebar';
import OccupancyWidget from '@/src/components/common/OccupancyWidget';
import MetricCards from './MetricCards';
import ManagementTabs from './ManagementTabs';
import AnalyticsWidgets from './AnalyticsWidgets';
import Icon from '@/src/components/ui/AppIcon';

interface ActivityEntry {
  id: string;
  studentName: string;
  studentId: string;
  department: string;
  time: string;
  status: 'allowed' | 'denied';
  reason?: string;
}

const mockActivity: ActivityEntry[] = [
  { id: 'E001', studentName: 'Maria Santos', studentId: '2021-00142', department: 'BSCS', time: '2:47 PM', status: 'allowed' },
  { id: 'E002', studentName: 'Juan dela Cruz', studentId: '2022-00387', department: 'BSBA', time: '2:45 PM', status: 'allowed' },
  { id: 'E003', studentName: 'Unknown ID', studentId: '9999-99999', department: '—', time: '2:43 PM', status: 'denied', reason: 'Student ID not found in system' },
  { id: 'E004', studentName: 'Ana Reyes', studentId: '2020-00056', department: 'BSN', time: '2:41 PM', status: 'allowed' },
  { id: 'E005', studentName: 'Carlo Mendoza', studentId: '2023-00891', department: 'BSIT', time: '2:38 PM', status: 'allowed' },
  { id: 'E006', studentName: 'Liza Fernandez', studentId: '2021-00385', department: 'BSED', time: '2:35 PM', status: 'allowed' },
  { id: 'E007', studentName: 'Unknown ID', studentId: '0000-00081', department: '—', time: '2:31 PM', status: 'denied', reason: 'Student ID not found in system' },
];

const metrics = [
  { label: 'Total Students', value: '2,740', subtext: 'Registered in system', icon: 'AcademicCapIcon', iconColor: 'text-red-500', bgColor: 'bg-red-50', trend: '+12 this term', trendUp: true },
  { label: 'Daily Entries', value: '347', subtext: 'Entries today', icon: 'ArrowRightOnRectangleIcon', iconColor: 'text-emerald-500', bgColor: 'bg-emerald-50', trend: '+23 vs yesterday', trendUp: true },
  { label: 'Denied Entries', value: '8', subtext: 'Rejected today', icon: 'XCircleIcon', iconColor: 'text-red-400', bgColor: 'bg-red-50', trend: '-3 vs yesterday', trendUp: false },
  { label: 'Pending Sync', value: '0', subtext: 'All data synced', icon: 'CloudArrowUpIcon', iconColor: 'text-sky-500', bgColor: 'bg-sky-50' },
];

const quickActions = [
  { href: '/kiosk-scanner-interface', icon: 'QrCodeIcon', label: 'Kiosk Scanner', desc: 'Launch student entry scanner' },
  { href: '/analytics-dashboard', icon: 'ChartBarIcon', label: 'Analytics', desc: 'View trends & charts' },
  { href: '/admin-reports', icon: 'DocumentChartBarIcon', label: 'Reports', desc: 'Export by dept & section' },
];

export default function DashboardInteractive() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => { setIsHydrated(true); }, []);

  const marginLeft = isHydrated ? (sidebarCollapsed ? '64px' : '240px') : '240px';

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-48 h-6 rounded-lg bg-gray-200 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <AdminSidebar
        isCollapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        userRole="super_admin"
      />

      <main style={{ marginLeft }} className="transition-all duration-[250ms] ease-out min-h-screen">

        {/* ── Header ── */}
        <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between px-8 h-[60px]">
            {/* Left: breadcrumb */}
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-md bg-red-600 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-[10px] tracking-tight">CJC</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-sm">
                <span className="text-gray-400 font-medium">LIRC Admin</span>
                <span className="text-gray-200 text-base leading-none">/</span>
                <span className="text-gray-800 font-semibold">Dashboard</span>
              </div>
            </div>

            {/* Right: status + actions */}
            <div className="flex items-center gap-2.5">
              <div className="hidden md:flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Synced · Just now
              </div>
              <Link
                href="/kiosk-scanner-interface"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
              >
                <Icon name="QrCodeIcon" size={14} variant="outline" />
                <span className="hidden sm:inline">Kiosk Mode</span>
              </Link>
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-xs ring-2 ring-red-100">
                SA
              </div>
            </div>
          </div>
        </header>

        {/* ── Page Content ── */}
        <div className="px-8 py-7 space-y-7 max-w-[1400px]">

          {/* Page title */}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold text-red-500 uppercase tracking-widest mb-1">Super Admin</p>
              <h1 className="text-[22px] font-bold text-gray-900 tracking-tight leading-none">Dashboard</h1>
              <p className="text-xs text-gray-400 mt-1.5">Cor Jesu College — LIRC · Thursday, March 5, 2026</p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-gray-500 bg-white border border-gray-100 shadow-sm px-3 py-1.5 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              Live Data
            </div>
          </div>

          {/* Metric cards */}
          <MetricCards metrics={metrics} />

          {/* ── 3-col layout ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

            {/* Left col */}
            <div className="flex flex-col gap-5">

              {/* Live Occupancy */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-50 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Live Occupancy</span>
                  <span className="text-[11px] text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded font-medium">Real-time</span>
                </div>
                <div className="p-5">
                  <OccupancyWidget maxCapacity={200} variant="dashboard" />
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-50">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Quick Actions</span>
                </div>
                <div className="p-2.5 flex flex-col gap-1">
                  {quickActions.map((action) => (
                    <Link
                      key={action.href}
                      href={action.href}
                      className="flex items-center gap-3 px-3.5 py-3 rounded-lg hover:bg-red-50 border border-transparent hover:border-red-100 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gray-50 group-hover:bg-red-100 flex items-center justify-center flex-shrink-0 transition-colors border border-gray-100 group-hover:border-red-200">
                        <Icon name={action.icon as any} size={15} variant="outline" className="text-gray-400 group-hover:text-red-500 transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-700 group-hover:text-red-700 transition-colors leading-none">{action.label}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{action.desc}</p>
                      </div>
                      <Icon name="ChevronRightIcon" size={12} variant="outline" className="text-gray-300 group-hover:text-red-400 flex-shrink-0 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 2 cols: Recent Activity */}
            <div className="xl:col-span-2">
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden h-full flex flex-col">
                {/* Header */}
                <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between flex-shrink-0">
                  <div>
                    <h3 className="text-sm font-bold text-gray-800">Recent Entry Activity</h3>
                    <p className="text-[11px] text-gray-400 mt-0.5">Live log of student entries</p>
                  </div>
                  <button className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-gray-100 text-gray-400 transition-colors">
                    <Icon name="ArrowPathIcon" size={14} variant="outline" />
                  </button>
                </div>

                {/* Entries */}
                <div className="flex-1 divide-y divide-gray-50 overflow-y-auto">
                  {mockActivity.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50/70 transition-colors"
                    >
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-0.5 ${
                        entry.status === 'allowed' ? 'bg-emerald-400' : 'bg-red-400'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate leading-tight">{entry.studentName}</p>
                        <p className="text-[11px] text-gray-400 truncate mt-0.5">
                          {entry.studentId} · {entry.department}
                        </p>
                        {entry.reason && (
                          <p className="text-[11px] text-red-400 truncate mt-0.5">{entry.reason}</p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-1 flex-shrink-0">
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                          entry.status === 'allowed'
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-red-50 text-red-500'
                        }`}>
                          {entry.status === 'allowed' ? 'ALLOWED' : 'DENIED'}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">{entry.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Analytics ── */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Analytics Overview</span>
              <div className="flex-1 h-px bg-gray-100" />
              <Link href="/analytics-dashboard" className="text-xs font-bold text-red-600 hover:text-red-700 transition-colors whitespace-nowrap">
                Full analytics →
              </Link>
            </div>
            <AnalyticsWidgets />
          </div>

          {/* ── Data Management ── */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Data Management</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>
            <ManagementTabs />
          </div>

        </div>

        {/* Footer */}
        <footer className="px-8 py-6 mt-2">
          <p className="text-[11px] text-gray-300 text-center">
            © {new Date().getFullYear()} Cor Jesu College — Learning & Information Resource Center
          </p>
        </footer>
      </main>
    </div>
  );
}