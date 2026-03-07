'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';

const peakHourData = [
  { hour: '7AM', entries: 12 },
  { hour: '8AM', entries: 45 },
  { hour: '9AM', entries: 78 },
  { hour: '10AM', entries: 92 },
  { hour: '11AM', entries: 67 },
  { hour: '12PM', entries: 34 },
  { hour: '1PM', entries: 56 },
  { hour: '2PM', entries: 88 },
  { hour: '3PM', entries: 71 },
  { hour: '4PM', entries: 49 },
  { hour: '5PM', entries: 23 },
  { hour: '6PM', entries: 8 },
];

const deptDistribution = [
  { name: 'BSBA', value: 521, color: '#be123c' },
  { name: 'BSCS', value: 412, color: '#0f172a' },
  { name: 'BSIT', value: 356, color: '#64748b' },
  { name: 'BSCRIM', value: 334, color: '#f43f5e' },
  { name: 'BSED', value: 387, color: '#334155' },
  { name: 'BSN', value: 298, color: '#94a3b8' },
  { name: 'Others', value: 432, color: '#cbd5e1' },
];

const PEAK_HOUR_INDEX = peakHourData.reduce(
  (maxI, d, i, arr) => (d.entries > arr[maxI].entries ? i : maxI), 0
);

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function BarTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-lg px-3 py-2 shadow-lg text-xs">
      <p className="text-gray-500 mb-0.5">{label}</p>
      <p className="font-bold text-gray-900">{payload[0].value} entries</p>
    </div>
  );
}

export default function AnalyticsWidgets() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

      {/* ── Peak Hour Bar Chart ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-base font-bold text-gray-800">Peak Hour Analysis</h3>
          <span className="text-xs font-semibold text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md">Today</span>
        </div>
        <p className="text-xs text-gray-400 mb-5">Entry distribution by hour</p>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={peakHourData} margin={{ top: 2, right: 4, left: -24, bottom: 0 }} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="hour"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<BarTooltip />} cursor={{ fill: '#f8fafc' }} />
              <Bar dataKey="entries" radius={[3, 3, 0, 0]}>
                {peakHourData.map((_, index) => (
                  <Cell
                    key={index}
                    fill={index === PEAK_HOUR_INDEX ? '#be123c' : '#fecdd3'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Peak callout */}
        <div className="mt-4 flex items-center gap-2 bg-red-50 rounded-lg px-4 py-2.5">
          <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
          <p className="text-xs text-red-600 font-medium">
            Peak: <strong>{peakHourData[PEAK_HOUR_INDEX].hour}</strong> — {peakHourData[PEAK_HOUR_INDEX].entries} entries
          </p>
        </div>
      </div>

      {/* ── Department Distribution ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-base font-bold text-gray-800">Department Distribution</h3>
          <span className="text-xs font-semibold text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md">Today</span>
        </div>
        <p className="text-xs text-gray-400 mb-5">Student entries by department</p>

        <div className="flex items-center gap-5">
          {/* Pie */}
          <div className="flex-shrink-0" style={{ width: 150, height: 150 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deptDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={68}
                  dataKey="value"
                  paddingAngle={2}
                  strokeWidth={0}
                >
                  {deptDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #f1f5f9',
                    borderRadius: '8px',
                    fontSize: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex-1 grid grid-cols-1 gap-2 min-w-0">
            {deptDistribution.map((dept) => {
              const total = deptDistribution.reduce((s, d) => s + d.value, 0);
              const pct = Math.round((dept.value / total) * 100);
              return (
                <div key={dept.name} className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: dept.color }}
                  />
                  <span className="text-xs text-gray-600 font-medium w-14 flex-shrink-0">{dept.name}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: dept.color }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 w-8 text-right flex-shrink-0">{dept.value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}