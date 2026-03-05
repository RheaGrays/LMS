'use client';

import { useState } from "react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart,  } from "recharts";

type ViewMode = "daily" | "weekly" | "monthly";

const dailyData = [
  { date: "Feb 24", current: 298, previous: 271 },
  { date: "Feb 25", current: 315, previous: 289 },
  { date: "Feb 26", current: 342, previous: 310 },
  { date: "Feb 27", current: 287, previous: 305 },
  { date: "Feb 28", current: 361, previous: 298 },
  { date: "Mar 1", current: 0, previous: 0 },
  { date: "Mar 2", current: 0, previous: 0 },
  { date: "Mar 3", current: 378, previous: 321 },
  { date: "Mar 4", current: 342, previous: 315 },
];

const weeklyData = [
  { date: "Week 1", current: 1620, previous: 1480 },
  { date: "Week 2", current: 1745, previous: 1590 },
  { date: "Week 3", current: 1698, previous: 1620 },
  { date: "Week 4", current: 1823, previous: 1710 },
];

const monthlyData = [
  { date: "Oct", current: 6820, previous: 6200 },
  { date: "Nov", current: 7140, previous: 6580 },
  { date: "Dec", current: 4320, previous: 5100 },
  { date: "Jan", current: 7560, previous: 6890 },
  { date: "Feb", current: 7230, previous: 7100 },
  { date: "Mar", current: 1420, previous: 6980 },
];

const dataMap: Record<ViewMode, typeof dailyData> = {
  daily: dailyData,
  weekly: weeklyData,
  monthly: monthlyData,
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-3 shadow-elevated">
        <p className="text-xs text-[var(--color-text-secondary)] mb-2">{label}</p>
        {payload.map((p) => (
          <div key={p.name} className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-[var(--color-text-secondary)] capitalize">{p.name}:</span>
            <span className="font-semibold text-[var(--color-text-primary)]">{p.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
}

export default function DailyAttendanceChart() {
  const [view, setView] = useState<ViewMode>("daily");
  const data = dataMap[view];

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-1">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Daily Attendance Trends</h3>
        <div className="flex items-center gap-1 bg-[var(--color-muted)] rounded-md p-1">
          {(["daily", "weekly", "monthly"] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 rounded text-xs font-medium transition-standard capitalize ${
                view === v
                  ? "bg-[var(--color-primary)] text-white shadow-sm"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xs text-[var(--color-text-secondary)] mb-5">Current period vs previous period comparison</p>
      <div className="w-full h-64" aria-label="Daily Attendance Trend Area Chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="currentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="previousGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d97706" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
              formatter={(value) => <span className="text-[var(--color-text-secondary)] capitalize">{value}</span>}
            />
            <Area type="monotone" dataKey="current" stroke="#1e3a8a" strokeWidth={2} fill="url(#currentGrad)" dot={false} activeDot={{ r: 4 }} name="current" />
            <Area type="monotone" dataKey="previous" stroke="#d97706" strokeWidth={2} strokeDasharray="4 3" fill="url(#previousGrad)" dot={false} activeDot={{ r: 4 }} name="previous" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}