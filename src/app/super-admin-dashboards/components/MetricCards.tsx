import Icon from '@/src/components/ui/AppIcon';

interface Metric {
  label: string;
  value: string;
  subtext: string;
  icon: string;
  iconColor: string;
  bgColor: string;
  trend?: string;
  trendUp?: boolean;
}

interface MetricCardsProps {
  metrics: Metric[];
}

export default function MetricCards({ metrics }: MetricCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, i) => (
        <div
          key={metric.label}
          className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
        >
          {/* Top row: label + icon */}
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-tight">
              {metric.label}
            </span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${metric.bgColor}`}>
              <Icon name={metric.icon as any} size={16} variant="outline" className={metric.iconColor} />
            </div>
          </div>

          {/* Value */}
          <p className="text-[28px] font-bold text-gray-900 leading-none tracking-tight tabular-nums">
            {metric.value}
          </p>

          {/* Trend or subtext */}
          {metric.trend ? (
            <div className={`flex items-center gap-1 text-[11px] font-semibold ${metric.trendUp ? 'text-emerald-500' : 'text-red-400'}`}>
              <span className="text-sm leading-none">{metric.trendUp ? '↑' : '↓'}</span>
              <span>{metric.trend}</span>
            </div>
          ) : (
            <p className="text-[11px] text-gray-400">{metric.subtext}</p>
          )}

          {/* Bottom accent */}
          <div className={`h-[3px] w-8 rounded-full mt-auto ${
            i === 0 ? 'bg-red-400' :
            i === 1 ? 'bg-emerald-400' :
            i === 2 ? 'bg-red-300' :
            'bg-sky-400'
          }`} />
        </div>
      ))}
    </div>
  );
}