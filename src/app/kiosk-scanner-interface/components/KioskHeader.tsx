import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface KioskHeaderProps {
  currentTime: string;
  currentDate: string;
}

export default function KioskHeader({ currentTime, currentDate }: KioskHeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white shadow-lg z-10">
      <div className="flex items-center gap-4">
        {/* CJC School Seal */}
        <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-amber-500 shadow-md">
          <img
            src="/assets/cjclogo.png"
            alt="CJC Logo"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight tracking-wide">COR JESU COLLEGE</h1>
          <p className="text-sm text-gray-400 leading-tight mt-0.5">Learning and Information Resource Center</p>
        </div>
      </div>

      {/* Center: Time display */}
      <div className="hidden sm:flex flex-col items-center gap-1">
        <p className="text-2xl font-mono font-bold leading-none">{currentTime}</p>
        <p className="text-xs text-gray-400 tracking-wide">{currentDate}</p>
      </div>

      {/* Right: Nav icons */}
      <div className="flex items-center gap-3">
        <Link
          href="/super-admin-dashboards"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-all text-sm font-semibold"
          aria-label="Admin Login"
        >
          <Icon name="ArrowRightOnRectangleIcon" size={16} variant="outline" className="text-white" />
          <span className="hidden md:inline">Admin</span>
        </Link>
        <Link
          href="/analytics-dashboard"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-all text-sm font-semibold"
          aria-label="Analytics"
        >
          <Icon name="ChartBarIcon" size={16} variant="outline" className="text-white" />
          <span className="hidden md:inline">Analytics</span>
        </Link>
      </div>
    </header>
  );
}
