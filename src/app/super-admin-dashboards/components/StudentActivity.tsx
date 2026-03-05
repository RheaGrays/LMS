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
    <div className="bg-card border border-border rounded-lg shadow-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h3 className="font-heading font-semibold text-text-primary text-lg">Recent Entry Activity</h3>
        <p className="font-caption text-xs text-text-secondary mt-0.5">Live log of student entries</p>
      </div>
      <div className="divide-y divide-border max-h-[340px] overflow-y-auto">
        {entries.map((entry) => (
          <div key={entry.id} className="flex items-center gap-3 px-5 py-3 hover:bg-muted transition-standard">
            <div
              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                entry.status === 'allowed' ? 'bg-success' : 'bg-error'
              }`}
            />
            <div className="flex-1 min-w-0">
              <p className="font-body text-sm font-medium text-text-primary truncate">{entry.studentName}</p>
              <p className="font-caption text-xs text-text-secondary truncate">
                {entry.studentId} &bull; {entry.department}
              </p>
              {entry.reason && (
                <p className="font-caption text-xs text-error truncate">{entry.reason}</p>
              )}
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <span
                className={`font-caption text-[10px] font-medium px-2 py-0.5 rounded-sm ${
                  entry.status === 'allowed' ?'bg-success/10 text-success' :'bg-error/10 text-error'
                }`}
              >
                {entry.status === 'allowed' ? 'Allowed' : 'Denied'}
              </span>
              <span className="font-caption text-[10px] text-text-secondary">{entry.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}