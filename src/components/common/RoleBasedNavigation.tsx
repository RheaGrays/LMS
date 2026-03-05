'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/src/components/ui/AppIcon';

type UserRole = 'super_admin' | 'librarian';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: UserRole[];
  description: string;
  badge?: string;
}

interface RoleBasedNavigationProps {
  userRole?: UserRole;
  onNavigate?: (path: string) => void;
  className?: string;
}

const ALL_NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    path: '/super-admin-dashboard',
    icon: 'HomeIcon',
    roles: ['super_admin', 'librarian'],
    description: 'System overview and key metrics',
  },
  {
    label: 'Analytics',
    path: '/analytics-dashboard',
    icon: 'ChartBarIcon',
    roles: ['super_admin', 'librarian'],
    description: 'Reports and usage pattern analysis',
  },
  {
    label: 'Kiosk Mode',
    path: '/kiosk-scanner-interface',
    icon: 'QrCodeIcon',
    roles: ['super_admin', 'librarian'],
    description: 'Launch student entry scanner',
    badge: 'Live',
  },
];

const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: 'Super Administrator',
  librarian: 'Librarian',
};

const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  super_admin: ['Full system access', 'User management', 'Analytics', 'Configuration'],
  librarian: ['Dashboard access', 'Analytics view', 'Kiosk operation'],
};

const RoleBasedNavigation = ({
  userRole = 'super_admin',
  onNavigate,
  className = '',
}: RoleBasedNavigationProps) => {
  const pathname = usePathname();
  const [showPermissions, setShowPermissions] = useState(false);

  const visibleItems = ALL_NAV_ITEMS.filter((item) => item.roles.includes(userRole));

  const handleNavClick = (path: string) => {
    onNavigate?.(path);
  };

  const isActive = (path: string) => pathname === path;

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {/* Role badge */}
      <div className="mb-2">
        <button
          onClick={() => setShowPermissions((prev) => !prev)}
          className="flex items-center gap-2 w-full px-3 py-2 rounded-md bg-primary/5 hover:bg-primary/10 transition-standard group"
          aria-expanded={showPermissions}
          aria-label={`Role: ${ROLE_LABELS[userRole]}. Click to view permissions.`}
        >
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <Icon
              name={userRole === 'super_admin' ? 'ShieldCheckIcon' : 'UserIcon'}
              size={12}
              variant="solid"
              className="text-primary-foreground"
            />
          </div>
          <span className="font-caption text-xs font-medium text-primary truncate flex-1 text-left">
            {ROLE_LABELS[userRole]}
          </span>
          <Icon
            name={showPermissions ? 'ChevronUpIcon' : 'ChevronDownIcon'}
            size={12}
            variant="outline"
            className="text-text-secondary flex-shrink-0"
          />
        </button>

        {/* Permissions dropdown */}
        {showPermissions && (
          <div className="mt-1 px-3 py-2 bg-muted rounded-md border border-border">
            <p className="font-caption text-[10px] text-text-secondary uppercase tracking-wider mb-1.5">
              Permissions
            </p>
            <ul className="space-y-1">
              {ROLE_PERMISSIONS[userRole].map((permission) => (
                <li key={permission} className="flex items-center gap-1.5">
                  <Icon name="CheckIcon" size={10} variant="outline" className="text-success flex-shrink-0" />
                  <span className="font-caption text-xs text-text-primary">{permission}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Navigation items */}
      {visibleItems.map((item) => {
        const active = isActive(item.path);
        return (
          <Link
            key={item.path}
            href={item.path}
            onClick={() => handleNavClick(item.path)}
            aria-label={item.label}
            aria-current={active ? 'page' : undefined}
            title={item.description}
            className={`
              flex items-center gap-3 px-3 rounded-md min-h-[48px] font-body font-medium text-sm
              transition-standard relative
              ${active
                ? 'bg-primary text-primary-foreground shadow-card'
                : 'text-text-primary hover:bg-muted hover:text-primary'
              }
            `}
          >
            {active && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-accent rounded-r-full" />
            )}
            <Icon
              name={item.icon as any}
              size={20}
              variant={active ? 'solid' : 'outline'}
              className="flex-shrink-0"
            />
            <span className="truncate flex-1">{item.label}</span>
            {item.badge && (
              <span className={`
                font-caption text-[10px] font-medium px-1.5 py-0.5 rounded-sm flex-shrink-0
                ${active ? 'bg-accent text-accent-foreground' : 'bg-success/20 text-success'}
              `}>
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
};

export default RoleBasedNavigation;