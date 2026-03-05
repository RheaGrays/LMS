import Icon from "@/src/components/ui/AppIcon";

interface MetricCard {
  label: string;
  value: string;
  subtext: string;
  icon: string;
  trend: string;
  trendUp: boolean;
}

const metrics: MetricCard[] = [
  {
    label: "Avg Daily Entries",
    value: "342",
    subtext: "students per day",
    icon: "UserGroupIcon",
    trend: "+8.2% vs last month",
    trendUp: true,
  },
  {
    label: "Peak Hour",
    value: "9–10 AM",
    subtext: "highest traffic window",
    icon: "ClockIcon",
    trend: "Consistent pattern",
    trendUp: true,
  },
  {
    label: "Top Department",
    value: "BSCS",
    subtext: "38% of total entries",
    icon: "AcademicCapIcon",
    trend: "+5.1% this week",
    trendUp: true,
  },
  {
    label: "Peak Occupancy",
    value: "187",
    subtext: "max simultaneous students",
    icon: "BuildingLibraryIcon",
    trend: "93.5% of capacity",
    trendUp: false,
  },
];

export default function MetricsSummaryPanel() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((m) => (
        <div
          key={m.label}
          className="bg-card border border-border rounded-lg p-5 shadow-card flex flex-col gap-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-secondary)] uppercase tracking-wider">
              {m.label}
            </span>
            <div className="w-9 h-9 rounded-md bg-[var(--color-primary)]/10 flex items-center justify-center">
              <Icon name={m.icon as any} size={18} variant="outline" className="text-[var(--color-primary)]" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-[var(--color-text-primary)] leading-tight">{m.value}</p>
            <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{m.subtext}</p>
          </div>
          <div className={`flex items-center gap-1 text-xs font-medium ${m.trendUp ? "text-[var(--color-success)]" : "text-[var(--color-warning)]"}`}>
            <Icon name={m.trendUp ? "ArrowTrendingUpIcon" : "ArrowTrendingDownIcon"} size={13} variant="outline" />
            <span>{m.trend}</span>
          </div>
        </div>
      ))}
    </div>
  );
}