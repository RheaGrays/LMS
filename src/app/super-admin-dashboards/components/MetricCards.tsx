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
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow duration-200"
        >
          {/* Top row: label + icon */}
          <div className="flex items-start justify-between">
            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest leading-tight">
              {metric.label}
            </span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${metric.bgColor} flex-shrink-0`}>
              <Icon name={metric.icon as any} size={17} variant="outline" className={metric.iconColor} />
            </div>
          </div>

          {/* Value */}
          <p className="font-mono text-4xl font-extrabold text-gray-900 leading-none tracking-tight">
            {metric.value}
          </p>

          {/* Trend */}
          {metric.trend ? (
            <p className={`text-[11px] font-semibold flex items-center gap-1 ${metric.trendUp ? 'text-emerald-500' : 'text-red-500'}`}>
              {metric.trendUp ? '↑' : '↓'} {metric.trend}
            </p>
          ) : (
            <p className="text-[11px] text-gray-400">{metric.subtext}</p>
          )}
        </div>
      ))}
    </div>
  );
}