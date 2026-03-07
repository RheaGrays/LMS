import Icon from '@/src/components/ui/AppIcon';

interface MetricCard {
  label: string;
  value: string;
  subtext: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  trend: string;
  trendUp: boolean;
}

const metrics: MetricCard[] = [
  { label: 'AVG DAILY ENTRIES', value: '342',      subtext: 'students per day',           icon: 'UserGroupIcon',        iconBg: 'bg-red-50',    iconColor: 'text-red-500',    trend: '+8.2% vs last month',  trendUp: true  },
  { label: 'PEAK HOUR',         value: '9–10 AM',  subtext: 'highest traffic window',     icon: 'ClockIcon',            iconBg: 'bg-amber-50',  iconColor: 'text-amber-500',  trend: 'Consistent pattern',   trendUp: true  },
  { label: 'TOP DEPARTMENT',    value: 'BSCS',     subtext: '38% of total entries',       icon: 'AcademicCapIcon',      iconBg: 'bg-blue-50',   iconColor: 'text-blue-500',   trend: '+5.1% this week',      trendUp: true  },
  { label: 'PEAK OCCUPANCY',    value: '187',      subtext: 'max simultaneous students',  icon: 'BuildingLibraryIcon',  iconBg: 'bg-violet-50', iconColor: 'text-violet-500', trend: '93.5% of capacity',    trendUp: false },
];

export default function MetricsSummaryPanel() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {metrics.map((m) => (
        <div
          key={m.label}
          className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
        >
          {/* Label + icon */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest leading-tight">
              {m.label}
            </span>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${m.iconBg}`}>
              <Icon name={m.icon as any} size={14} variant="outline" className={m.iconColor} />
            </div>
          </div>

          {/* Value */}
          <div>
            <p className="text-2xl font-bold text-gray-900 leading-none tracking-tight">{m.value}</p>
            <p className="text-[10px] text-gray-400 mt-1">{m.subtext}</p>
          </div>

          {/* Trend */}
          <div className={`flex items-center gap-1 text-[10px] font-bold ${m.trendUp ? 'text-emerald-500' : 'text-amber-500'}`}>
            <Icon
              name={m.trendUp ? 'ArrowTrendingUpIcon' : 'ArrowTrendingDownIcon'}
              size={11}
              variant="outline"
            />
            <span>{m.trend}</span>
          </div>
        </div>
      ))}
    </div>
  );
}