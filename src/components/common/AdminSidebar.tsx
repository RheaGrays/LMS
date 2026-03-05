'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/src/components/ui/AppIcon';
import SyncStatusIndicator from './SyncStatusIndicator';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: string[];
  tooltip: string;
}

interface AdminSidebarProps {
  isCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  userRole?: 'super_admin' | 'librarian';
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/super-admin-dashboards', icon: 'HomeIcon', roles: ['super_admin', 'librarian'], tooltip: 'System overview and key metrics' },
  { label: 'Analytics', path: '/analytics-dashboard', icon: 'ChartBarIcon', roles: ['super_admin', 'librarian'], tooltip: 'Reports and usage pattern analysis' },
  { label: 'Reports', path: '/admin-reports', icon: 'DocumentChartBarIcon', roles: ['super_admin'], tooltip: 'Generate reports by department, program, and section' },
  { label: 'Kiosk Mode', path: '/kiosk-scanner-interface', icon: 'QrCodeIcon', roles: ['super_admin', 'librarian'], tooltip: 'Launch student entry scanner' },
];

const AdminSidebar = ({ isCollapsed = false, onCollapsedChange, userRole = 'super_admin' }: AdminSidebarProps) => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(isCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => { setCollapsed(isCollapsed); }, [isCollapsed]);

  const handleCollapseToggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    onCollapsedChange?.(next);
  };

  const filteredNavItems = NAV_ITEMS.filter((item) => item.roles.includes(userRole));
  const isActive = (path: string) => pathname === path;

  const sidebarContent = (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 min-h-[64px] border-b border-white/10">
        {!collapsed && (
          <Link href="/super-admin-dashboards" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                <path d="M8 22V12l8-4 8 4v10" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                <rect x="13" y="16" width="6" height="6" rx="1" fill="white" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-white text-sm tracking-wide">LibraryOS</span>
              <span className="text-[10px] text-red-200/70 uppercase tracking-widest">Admin Portal</span>
            </div>
          </Link>
        )}
        {collapsed && (
          <Link href="/super-admin-dashboards" className="mx-auto w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <path d="M8 22V12l8-4 8 4v10" stroke="white" strokeWidth="2" strokeLinejoin="round" />
              <rect x="13" y="16" width="6" height="6" rx="1" fill="white" />
            </svg>
          </Link>
        )}
        <button
          onClick={handleCollapseToggle}
          className="hidden lg:flex items-center justify-center w-7 h-7 rounded-md text-white/50 hover:text-white hover:bg-white/10 transition-all ml-auto flex-shrink-0"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon name={collapsed ? 'ChevronRightIcon' : 'ChevronLeftIcon'} size={14} variant="outline" />
        </button>
      </div>

      {/* Sync Status */}
      <div className={`px-3 py-2 border-b border-white/10 ${collapsed ? 'flex justify-center' : ''}`}>
        <SyncStatusIndicator compact={collapsed} />
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {filteredNavItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              href={item.path}
              title={collapsed ? item.tooltip : undefined}
              aria-label={item.label}
              aria-current={active ? 'page' : undefined}
              className={`
                flex items-center gap-3 px-3 rounded-lg min-h-[44px] text-sm font-medium
                transition-all relative group
                ${active
                  ? 'bg-white text-red-700 shadow-md'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
                }
                ${collapsed ? 'justify-center px-2' : ''}
              `}
            >
              <Icon name={item.icon as any} size={18} variant={active ? 'solid' : 'outline'} className="flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {/* Active left bar */}
              {active && !collapsed && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-red-400 rounded-r-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={`px-3 py-4 border-t border-white/10 ${collapsed ? 'flex flex-col items-center gap-2' : ''}`}>
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/10 mb-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <Icon name="UserIcon" size={16} variant="solid" className="text-white" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-white text-sm font-semibold truncate">
                {userRole === 'super_admin' ? 'Super Admin' : 'Librarian'}
              </span>
              <span className="text-red-200/70 text-xs truncate">
                {userRole === 'super_admin' ? 'Full Access' : 'Standard Access'}
              </span>
            </div>
          </div>
        )}
        <button
          className={`
            flex items-center gap-3 w-full px-3 py-2.5 rounded-lg
            text-white/60 hover:text-white hover:bg-white/10
            transition-all min-h-[44px] text-sm
            ${collapsed ? 'justify-center' : ''}
          `}
          aria-label="Sign out"
          title={collapsed ? 'Sign out' : undefined}
        >
          <Icon name="ArrowRightOnRectangleIcon" size={18} variant="outline" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen((p) => !p)}
        className="lg:hidden fixed top-4 left-4 z-[150] flex items-center justify-center w-10 h-10 rounded-lg bg-red-700 shadow-lg text-white"
        aria-label="Toggle navigation menu"
      >
        <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} variant="outline" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-[190]" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`lg:hidden fixed top-0 left-0 h-full w-[240px] z-[200] transition-transform duration-[250ms] ease-out ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: 'linear-gradient(180deg, #7f1d1d 0%, #991b1b 50%, #7f1d1d 100%)' }}
      >
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed top-0 left-0 h-full z-[100] shadow-xl transition-all duration-[250ms] ease-out ${collapsed ? 'w-[64px]' : 'w-[240px]'}`}
        style={{ background: 'linear-gradient(180deg, #7f1d1d 0%, #991b1b 50%, #7f1d1d 100%)' }}
      >
        {sidebarContent}
      </aside>
    </>
  );
};

export default AdminSidebar;