'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/src/components/ui/AppIcon';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: string[];
  tooltip: string;
  group: 'main' | 'management';
  badge?: string;
}

interface AdminSidebarProps {
  isCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  userRole?: 'super_admin' | 'librarian';
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',      path: '/super-admin-dashboards',   icon: 'Squares2X2Icon',      roles: ['super_admin', 'librarian'], tooltip: 'System overview',   group: 'main' },
  { label: 'Analytics',      path: '/analytics-dashboard',      icon: 'ChartBarIcon',         roles: ['super_admin', 'librarian'], tooltip: 'Usage analytics',  group: 'main' },
  { label: 'Reports',        path: '/admin-reports',            icon: 'DocumentChartBarIcon', roles: ['super_admin'],              tooltip: 'Generate reports', group: 'main' },
  { label: 'Students',       path: '/student-management',   icon: 'UserGroupIcon',        roles: ['super_admin', 'librarian'], tooltip: 'Student records',  group: 'management', badge: '2,740' },
  { label: 'Scanner Status', path: '/kiosk-scanner-interface',  icon: 'QrCodeIcon',           roles: ['super_admin', 'librarian'], tooltip: 'Kiosk scanner',    group: 'management' },
];

export default function AdminSidebar({ isCollapsed = false, onCollapsedChange, userRole = 'super_admin' }: AdminSidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(isCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => { setCollapsed(isCollapsed); }, [isCollapsed]);

  const handleCollapseToggle = () => {
    const next = !collapsed;
    setCollapsed(next);
    onCollapsedChange?.(next);
  };

  const filtered = NAV_ITEMS.filter(i => i.roles.includes(userRole));
  const mainItems = filtered.filter(i => i.group === 'main');
  const mgmtItems = filtered.filter(i => i.group === 'management');
  const isActive = (path: string) => pathname === path;

  const NavLink = ({ item }: { item: NavItem }) => {
    const active = isActive(item.path);
    return (
      <Link
        href={item.path}
        title={collapsed ? item.label : undefined}
        aria-current={active ? 'page' : undefined}
        className={`
          relative flex items-center gap-3 px-6 py-2.5 rounded-lg text-sm transition-all group
          ${active ? 'bg-red-50 text-red-700 font-semibold' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800 font-medium'}
          ${collapsed ? 'justify-center px-5' : ''}
        `}
      >
        {active && !collapsed && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-red-500 rounded-r-full" />
        )}
        <Icon
          name={item.icon as any}
          size={18}
          variant={active ? 'solid' : 'outline'}
          className={`flex-shrink-0 ${active ? 'text-red-600' : 'text-gray-400 group-hover:text-gray-600'}`}
        />
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge && (
              <span className="text-xs font-bold bg-red-100 text-red-600 px-5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </>
        )}
      </Link>
    );
  };

  const Content = () => (
    <div className="flex flex-col h-full">
      {/* Logo header */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-gray-100 flex-shrink-0">
        {!collapsed ? (
          <Link href="/super-admin-dashboards" className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-black text-xs">CJC</span>
            </div>
            <div className="min-w-0">
              <p className="text-gray-900 font-bold text-sm truncate">LibraryOS</p>
              <p className="text-gray-400 text-xs uppercase tracking-widest truncate">Admin Portal</p>
            </div>
          </Link>
        ) : (
          <Link href="/super-admin-dashboards" className="mx-auto">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center">
              <span className="text-white font-black text-xs">CJC</span>
            </div>
          </Link>
        )}
        <button
          onClick={handleCollapseToggle}
          className="hidden lg:flex w-7 h-7 rounded-md items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all flex-shrink-0 ml-1"
        >
          <Icon name={collapsed ? 'ChevronRightIcon' : 'ChevronLeftIcon'} size={14} variant="outline" />
        </button>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 px-6 py-5 space-y-5 overflow-y-auto">
        <div>
          {!collapsed && <p className="text-xs font-extrabold text-gray-400 uppercase tracking-widest px-6 mb-2">Main</p>}
          <div className="space-y-3">
            {mainItems.map(item => <NavLink key={item.label} item={item} />)}
          </div>
        </div>
        <div>
          {!collapsed && <p className="text-xs font-extrabold text-gray-400 uppercase tracking-widest px-6 mb-2">Management</p>}
          <div className="space-y-3">
            {mgmtItems.map(item => <NavLink key={item.label} item={item} />)}
          </div>
        </div>
      </nav>

      {/* User + sign out */}
      <div className="flex-shrink-0 px-6 py-4 border-t border-gray-100 space-y-3">
        {!collapsed ? (
          <div className="flex items-center gap-3 px-6 py-2.5 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xs">SA</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-gray-700 truncate">Super Admin</p>
              <p className="text-xs text-gray-400 truncate">Full Access</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-center py-1">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">SA</span>
            </div>
          </div>
        )}
        <button
          className={`flex items-center gap-2.5 w-full px-6 py-2.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all text-sm ${collapsed ? 'justify-center' : ''}`}
        >
          <Icon name="ArrowRightOnRectangleIcon" size={16} variant="outline" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(p => !p)}
        className="lg:hidden fixed top-4 left-4 z-[150] w-9 h-9 rounded-lg bg-white border border-gray-200 shadow flex items-center justify-center text-gray-600"
      >
        <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={18} variant="outline" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/25 z-[140] backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile drawer */}
      <aside className={`lg:hidden fixed top-0 left-0 h-full w-[240px] z-[150] bg-white border-r border-gray-100 shadow-xl transition-transform duration-[250ms] ease-out ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Content />
      </aside>

      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex flex-col fixed top-0 left-0 h-full z-[100] bg-white border-r border-gray-100 shadow-sm transition-all duration-[250ms] ease-out ${collapsed ? 'w-[64px]' : 'w-[240px]'}`}>
        <Content />
      </aside>
    </>
  );
}