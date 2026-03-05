'use client';

import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

const hourlyData = [
  { hour: "7 AM", entries: 28 },
  { hour: "8 AM", entries: 95 },
  { hour: "9 AM", entries: 187 },
  { hour: "10 AM", entries: 162 },
  { hour: "11 AM", entries: 134 },
  { hour: "12 PM", entries: 89 },
  { hour: "1 PM", entries: 143 },
  { hour: "2 PM", entries: 156 },
  { hour: "3 PM", entries: 121 },
  { hour: "4 PM", entries: 98 },
  { hour: "5 PM", entries: 67 },
  { hour: "6 PM", entries: 34 },
];

const PEAK_COLOR = "#d97706";
const DEFAULT_COLOR = "#1e3a8a";

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-3 shadow-elevated">
        <p className="text-xs text-[var(--color-text-secondary)] mb-1">{label}</p>
        <p className="text-base font-bold text-[var(--color-text-primary)]">
          {payload[0].value} <span className="text-xs font-normal">entries</span>
        </p>
      </div>
    );
  }
  return null;
}

export default function PeakHourChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxVal = Math.max(...hourlyData.map((d) => d.entries));

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Peak-Hour Entry Analysis</h3>
        <span className="text-xs text-[var(--color-text-secondary)] bg-[var(--color-muted)] px-2 py-1 rounded">Today</span>
      </div>
      <p className="text-xs text-[var(--color-text-secondary)] mb-5">Hourly student entry count — gold bar indicates peak hour</p>
      <div className="w-full h-64" aria-label="Peak-Hour Entry Bar Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={hourlyData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}
            onMouseLeave={() => setActiveIndex(null)}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
            <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--color-muted)" }} />
            <Bar dataKey="entries" radius={[4, 4, 0, 0]}
              onMouseEnter={(_, index) => setActiveIndex(index)}>
              {hourlyData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.entries === maxVal ? PEAK_COLOR : activeIndex === index ? "#1e40af" : DEFAULT_COLOR}
                  opacity={activeIndex !== null && activeIndex !== index ? 0.6 : 1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}