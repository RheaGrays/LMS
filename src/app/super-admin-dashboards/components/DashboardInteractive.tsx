'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/src/components/common/AdminSidebar';
import OccupancyWidget from '@/src/components/common/OccupancyWidget';
import MetricCards from './MetricCards';
import RecentActivity from './RecentActivity';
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
  { label: 'Total Students', value: '2,740', subtext: 'Registered in system', icon: 'AcademicCapIcon', iconColor: 'text-red-500', bgColor: 'bg-red-50', trend: '+12 this term · Registered in system', trendUp: true },
  { label: 'Daily Entries', value: '347', subtext: 'Entries today', icon: 'ArrowRightOnRectangleIcon', iconColor: 'text-emerald-500', bgColor: 'bg-emerald-50', trend: '+23 vs yesterday · Entries today', trendUp: true },
  { label: 'Denied Entries', value: '8', subtext: 'Rejected today', icon: 'XCircleIcon', iconColor: 'text-red-500', bgColor: 'bg-red-50', trend: '-3 vs yesterday · Rejected today', trendUp: false },
  { label: 'Pending Sync', value: '0', subtext: 'All data synced', icon: 'CloudArrowUpIcon', iconColor: 'text-cyan-500', bgColor: 'bg-cyan-50' },
];

export default function DashboardInteractive() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-shimmer w-64 h-8 rounded-md" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar
        isCollapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        userRole="super_admin"
      />

      <main
        style={{ marginLeft: sidebarCollapsed ? '64px' : '240px' }}
        className="transition-all duration-[250ms] ease-out min-h-screen overflow-y-auto bg-gray-50"
      >
        {/* Header — dark bar matching image */}
        <header
          className="sticky top-0 z-40 flex items-center justify-between px-6 py-3"
          style={{ background: '#111827', borderBottom: '1px solid #1f2937' }}
        >
          {/* Left: Logo + title */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xs">CJC</span>
            </div>
            <div className="leading-tight">
              <p className="text-white font-bold text-sm tracking-wide">COR JESU COLLEGE</p>
              <p className="text-gray-400 text-[10px] tracking-widest uppercase">Learning and Information Resource Center</p>
            </div>
          </div>

          {/* Right: status + buttons + avatar */}
          <div className="flex items-center gap-2">
            {/* Synced */}
            <div className="hidden sm:flex items-center gap-1.5 text-emerald-400 text-xs font-medium mr-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Synced · Just now
            </div>
            {/* Admin Portal */}
            <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-700 text-gray-300 text-xs font-semibold hover:bg-gray-600 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              Admin Portal
            </button>
            {/* Kiosk Mode */}
            <Link
              href="/kiosk-scanner-interface"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
            >
              <Icon name="QrCodeIcon" size={13} variant="outline" />
              Kiosk Mode
            </Link>
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm ml-1">
              SA
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="px-8 py-7 space-y-6">

          {/* Page heading */}
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Super Admin Dashboard</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Cor Jesu College — Learning &amp; Information Resource Center · Thursday, March 5, 2026
            </p>
          </div>

          {/* Metric Cards — flat white cards matching image */}
          <MetricCards metrics={metrics} />

          {/* Two-column: Occupancy+Quick Actions | Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
            {/* Left col — 2/5 */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {/* Occupancy */}
              <OccupancyWidget maxCapacity={200} variant="dashboard" />
              {/* Quick Actions */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="font-semibold text-gray-800 text-sm mb-3">Quick Actions</h3>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/kiosk-scanner-interface"
                    className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors group border border-gray-100"
                  >
                    <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                      <Icon name="QrCodeIcon" size={17} variant="outline" className="text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800">Launch Kiosk Scanner</p>
                      <p className="text-xs text-gray-400">Open student scan interface</p>
                    </div>
                    <Icon name="ChevronRightIcon" size={14} variant="outline" className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                  </Link>
                  <Link
                    href="/analytics-dashboard"
                    className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-50 transition-colors group border border-gray-100"
                  >
                    <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                      <Icon name="ChartBarIcon" size={17} variant="outline" className="text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800">View Full Analytics</p>
                      <p className="text-xs text-gray-400">Graphs, trends &amp; exports</p>
                    </div>
                    <Icon name="ChevronRightIcon" size={14} variant="outline" className="text-gray-300 group-hover:text-gray-500 transition-colors" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right col — 3/5: Recent Activity */}
            <div className="lg:col-span-3">
              <RecentActivity entries={mockActivity} />
            </div>
          </div>

          {/* Analytics Widgets */}
          <AnalyticsWidgets />

          {/* Management Tabs */}
          <ManagementTabs />
        </div>

        {/* Footer */}
        <footer className="px-8 py-4 border-t border-gray-100 mt-4">
          <p className="text-xs text-gray-400 text-center">
            &copy; {new Date().getFullYear()} Cor Jesu College — Learning &amp; Information Resource Center. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}