'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,  } from 'recharts';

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
  { name: 'BSBA', value: 521, color: '#1e3a8a' },
  { name: 'BSCS', value: 412, color: '#d97706' },
  { name: 'BSIT', value: 356, color: '#059669' },
  { name: 'BSCRIM', value: 334, color: '#7c3aed' },
  { name: 'BSED', value: 387, color: '#0891b2' },
  { name: 'BSN', value: 298, color: '#dc2626' },
  { name: 'Others', value: 432, color: '#94a3b8' },
];

export default function AnalyticsWidgets() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Peak Hour Bar Chart */}
      <div className="bg-card border border-border rounded-lg shadow-card p-5">
        <h3 className="font-heading font-semibold text-text-primary text-base mb-1">Peak Hour Analysis</h3>
        <p className="font-caption text-xs text-text-secondary mb-4">Today&apos;s entry distribution by hour</p>
        <div className="w-full h-52" aria-label="Peak hour entry bar chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={peakHourData} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }} />
              <YAxis tick={{ fontSize: 10, fill: 'var(--color-text-secondary)' }} />
              <Tooltip
                contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '6px', fontSize: '12px' }}
                labelStyle={{ color: 'var(--color-text-primary)', fontWeight: 600 }}
              />
              <Bar dataKey="entries" fill="var(--color-primary)" radius={[3, 3, 0, 0]} name="Entries" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Department Distribution Pie Chart */}
      <div className="bg-card border border-border rounded-lg shadow-card p-5">
        <h3 className="font-heading font-semibold text-text-primary text-base mb-1">Department Distribution</h3>
        <p className="font-caption text-xs text-text-secondary mb-4">Student entries by department today</p>
        <div className="flex items-center gap-4">
          <div className="w-full h-52 flex-shrink-0" style={{ maxWidth: '180px' }} aria-label="Department distribution pie chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={deptDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" paddingAngle={2}>
                  {deptDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '6px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-1.5 flex-1 min-w-0">
            {deptDistribution?.map((dept) => (
              <div key={dept?.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: dept?.color }} />
                <span className="font-mono text-xs text-text-secondary truncate">{dept?.name}</span>
                <span className="font-mono text-xs text-text-primary ml-auto">{dept?.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}