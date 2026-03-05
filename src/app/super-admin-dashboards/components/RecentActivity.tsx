interface ActivityEntry {
  id: string;
  studentName: string;
  studentId: string;
  department: string;
  time: string;
  status: 'allowed' | 'denied';
  reason?: string;
}

interface RecentActivityProps {
  entries: ActivityEntry[];
}

export default function RecentActivity({ entries }: RecentActivityProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-800 text-base">Recent Entry Activity</h3>
          <p className="text-xs text-gray-400 mt-0.5">Live log of student entries</p>
        </div>
        {/* Refresh icon */}
        <button className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-400">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Entries */}
      <div className="divide-y divide-gray-50 max-h-[420px] overflow-y-auto">
        {entries.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-gray-300">
            <p className="text-sm mt-2">No entries yet</p>
          </div>
        )}
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50/70 transition-colors"
          >
            {/* Status dot */}
            <div
              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                entry.status === 'allowed' ? 'bg-emerald-400' : 'bg-red-400'
              }`}
            />

            {/* Student info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{entry.studentName}</p>
              <p className="text-xs text-gray-400 truncate mt-0.5">
                {entry.studentId} · {entry.department}
              </p>
              {entry.reason && (
                <p className="text-xs text-red-400 truncate mt-0.5">{entry.reason}</p>
              )}
            </div>

            {/* Status label + time */}
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <span
                className={`text-[11px] font-bold tracking-wide ${
                  entry.status === 'allowed' ? 'text-emerald-500' : 'text-red-500'
                }`}
              >
                {entry.status === 'allowed' ? 'ALLOWED' : 'DENIED'}
              </span>
              <span className="text-[10px] text-gray-400 font-mono">{entry.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}