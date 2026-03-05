import Link from 'next/link';
import Icon from '@/src/components/ui/AppIcon';

interface KioskHeaderProps {
  currentTime: string;
  currentDate: string;
}

export default function KioskHeader({ currentTime, currentDate }: KioskHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-2.5 bg-gray-900 text-white shadow-lg z-10">
      <div className="flex items-center gap-3">
        {/* CJC School Seal */}
        <div className="w-15 h-15 rounded-full overflow-hidden flex-shrink-0 border-1 border-amber-500">
          <img
            src="/assets/cjclogo.png"
            alt="CJC Logo"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="font-bold text-base leading-tight tracking-wide">COR JESU COLLEGE</h1>
          <p className="text-xs text-gray-400 leading-tight">Learning and Information Resource Center</p>
        </div>
      </div>

      {/* Center: Time display */}
      <div className="hidden sm:flex flex-col items-center">
        <p className="text-xl font-mono font-semibold leading-none">{currentTime}</p>
        <p className="text-xs text-gray-400 mt-0.5">{currentDate}</p>
      </div>

      {/* Right: Nav icons */}
      <div className="flex items-center gap-2">
        <Link
          href="/super-admin-dashboards"
          className="flex items-center justify-center w-9 h-9 rounded-full bg-red-600 hover:bg-red-700 transition-standard"
          aria-label="Admin Login"
        >
          <Icon name="ArrowRightOnRectangleIcon" size={18} variant="outline" className="text-white" />
        </Link>
        <Link
          href="/analytics-dashboard"
          className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-700 hover:bg-gray-600 transition-standard"
          aria-label="Analytics"
        >
          <Icon name="ArrowLeftOnRectangleIcon" size={18} variant="outline" className="text-white" />
        </Link>
      </div>
    </header>
  );
}