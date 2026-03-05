import Icon from "@/src/components/ui/AppIcon";

interface EntryRow {
  rank: number;
  studentId: string;
  name: string;
  department: string;
  visits: number;
  lastEntry: string;
  trend: "up" | "down" | "stable";
}

const topEntries: EntryRow[] = [
  { rank: 1, studentId: "2021-00142", name: "Maria Santos", department: "BSCS", visits: 48, lastEntry: "Mar 4, 9:12 AM", trend: "up" },
  { rank: 2, studentId: "2022-00389", name: "Juan dela Cruz", department: "BSED", visits: 45, lastEntry: "Mar 4, 8:47 AM", trend: "up" },
  { rank: 3, studentId: "2020-00071", name: "Ana Reyes", department: "BSN", visits: 43, lastEntry: "Mar 3, 2:30 PM", trend: "stable" },
  { rank: 4, studentId: "2023-00215", name: "Carlo Mendoza", department: "BSBA", visits: 41, lastEntry: "Mar 4, 10:05 AM", trend: "up" },
  { rank: 5, studentId: "2021-00567", name: "Liza Bautista", department: "BSIT", visits: 39, lastEntry: "Mar 4, 11:20 AM", trend: "down" },
  { rank: 6, studentId: "2022-00834", name: "Miguel Torres", department: "BSCS", visits: 37, lastEntry: "Mar 3, 4:15 PM", trend: "stable" },
  { rank: 7, studentId: "2020-00293", name: "Rosa Villanueva", department: "BSPSYCH", visits: 35, lastEntry: "Mar 4, 9:55 AM", trend: "up" },
];

const DEPT_COLORS: Record<string, string> = {
  BSCS: "bg-blue-100 text-blue-800",
  BSED: "bg-green-100 text-green-800",
  BSBA: "bg-amber-100 text-amber-800",
  BSN: "bg-emerald-100 text-emerald-800",
  BSIT: "bg-purple-100 text-purple-800",
  BSPSYCH: "bg-red-100 text-red-800",
};

export default function TopEntriesTable() {
  return (
    <div className="bg-card border border-border rounded-lg shadow-card overflow-hidden">
      <div className="px-6 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Top Frequent Visitors</h3>
          <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">Students with highest library visits this month</p>
        </div>
        <span className="text-xs bg-[var(--color-muted)] text-[var(--color-text-secondary)] px-2 py-1 rounded">March 2026</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--color-surface)] border-b border-border">
              <th className="px-6 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider w-12">#</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">Student</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">Dept</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">Visits</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider hidden md:table-cell">Last Entry</th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-[var(--color-text-secondary)] uppercase tracking-wider">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {topEntries.map((row) => (
              <tr key={row.studentId} className="hover:bg-[var(--color-surface)] transition-standard">
                <td className="px-6 py-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    row.rank === 1 ? "bg-amber-100 text-amber-700" :
                    row.rank === 2 ? "bg-slate-100 text-slate-600" :
                    row.rank === 3 ? "bg-orange-100 text-orange-700": "bg-[var(--color-muted)] text-[var(--color-text-secondary)]"
                  }`}>
                    {row.rank}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="font-medium text-[var(--color-text-primary)]">{row.name}</p>
                    <p className="text-xs text-[var(--color-text-secondary)]">{row.studentId}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${DEPT_COLORS[row.department] ?? "bg-gray-100 text-gray-700"}`}>
                    {row.department}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-semibold text-[var(--color-text-primary)]">{row.visits}</td>
                <td className="px-4 py-3 text-xs text-[var(--color-text-secondary)] hidden md:table-cell">{row.lastEntry}</td>
                <td className="px-4 py-3 text-center">
                  <Icon
                    name={row.trend === "up" ? "ArrowTrendingUpIcon" : row.trend === "down" ? "ArrowTrendingDownIcon" : "MinusIcon"}
                    size={16}
                    variant="outline"
                    className={row.trend === "up" ? "text-[var(--color-success)] mx-auto" : row.trend === "down" ? "text-[var(--color-error)] mx-auto" : "text-[var(--color-text-secondary)] mx-auto"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}