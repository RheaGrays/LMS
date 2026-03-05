'use client';

import { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";
import Icon from "@/src/components/ui/AppIcon";

interface DeptData {
  name: string;
  entries: number;
  color: string;
}

const departmentData: DeptData[] = [
  { name: "BSCS", entries: 1284, color: "#1e3a8a" },
  { name: "BSED", entries: 876, color: "#1e40af" },
  { name: "BSBA", entries: 743, color: "#d97706" },
  { name: "BSN", entries: 698, color: "#059669" },
  { name: "BSIT", entries: 612, color: "#7c3aed" },
  { name: "BSPSYCH", entries: 489, color: "#dc2626" },
  { name: "Others", entries: 298, color: "#6b7280" },
];

type ChartType = "pie" | "bar";

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; payload: DeptData }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (active && payload && payload.length) {
    const total = departmentData.reduce((s, d) => s + d.entries, 0);
    const pct = ((payload[0].value / total) * 100).toFixed(1);
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-3 shadow-elevated">
        <p className="text-sm font-semibold text-[var(--color-text-primary)]">{payload[0].name}</p>
        <p className="text-xs text-[var(--color-text-secondary)]">{payload[0].value.toLocaleString()} entries</p>
        <p className="text-xs font-medium text-[var(--color-accent)]">{pct}% of total</p>
      </div>
    );
  }
  return null;
}

export default function DepartmentDistributionChart() {
  const [chartType, setChartType] = useState<ChartType>("pie");
  const [selectedDept, setSelectedDept] = useState<string | null>(null);

  const filteredData = selectedDept
    ? departmentData.filter((d) => d.name === selectedDept)
    : departmentData;

  const total = departmentData.reduce((s, d) => s + d.entries, 0);

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-1">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Department Entry Distribution</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setChartType("pie")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-standard ${
              chartType === "pie" ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-muted)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            <Icon name="ChartPieIcon" size={13} variant="outline" />
            Pie
          </button>
          <button
            onClick={() => setChartType("bar")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-standard ${
              chartType === "bar" ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-muted)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            <Icon name="ChartBarIcon" size={13} variant="outline" />
            Bar
          </button>
        </div>
      </div>
      <p className="text-xs text-[var(--color-text-secondary)] mb-4">Total entries by department — click to filter</p>

      {/* Department filter pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        <button
          onClick={() => setSelectedDept(null)}
          className={`px-2.5 py-1 rounded-full text-xs font-medium transition-standard ${
            !selectedDept ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-muted)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
          }`}
        >
          All
        </button>
        {departmentData.map((d) => (
          <button
            key={d.name}
            onClick={() => setSelectedDept(selectedDept === d.name ? null : d.name)}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-standard ${
              selectedDept === d.name ? "text-white" : "bg-[var(--color-muted)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
            }`}
            style={selectedDept === d.name ? { backgroundColor: d.color } : {}}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="w-full h-64" aria-label="Department Distribution Chart">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "pie" ? (
            <PieChart>
              <Pie
                data={filteredData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={95}
                paddingAngle={2}
                dataKey="entries"
                nameKey="name"
              >
                {filteredData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: "11px" }}
                formatter={(value) => <span className="text-[var(--color-text-secondary)]">{value}</span>}
              />
            </PieChart>
          ) : (
            <BarChart data={filteredData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--color-text-secondary)" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--color-muted)" }} />
              <Bar dataKey="entries" radius={[4, 4, 0, 0]}>
                {filteredData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Summary row */}
      <div className="mt-4 pt-4 border-t border-border grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-lg font-bold text-[var(--color-text-primary)]">{total.toLocaleString()}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Total Entries</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-[var(--color-text-primary)]">{departmentData.length}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Departments</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-[var(--color-text-primary)]">{departmentData[0].name}</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Top Dept</p>
        </div>
      </div>
    </div>
  );
}