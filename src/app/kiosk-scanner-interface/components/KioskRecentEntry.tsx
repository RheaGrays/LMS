'use client';

import Icon from '@/src/components/ui/AppIcon';
import AppImage from '@/src/components/ui/AppImage';

export interface EntryLog {
  id: string;
  studentId: string;
  studentName: string;
  department: string;
  photo: string;
  photoAlt: string;
  timestamp: string;
  status: 'approved' | 'denied';
  entryType: 'entry' | 'exit';
}

interface RecentEntriesProps {
  entries: EntryLog[];
}

export default function RecentEntries({ entries }: RecentEntriesProps) {
  return (
    <div className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] shadow-card overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex items-center gap-2">
          <Icon name="ClockIcon" size={18} variant="outline" className="text-[var(--color-primary)]" />
          <h3 className="font-heading font-semibold text-[var(--color-text-primary)] text-base">Recent Entries</h3>
        </div>
        <span className="text-xs text-[var(--color-muted-foreground)] font-mono">{entries.length} records</span>
      </div>
      <div className="divide-y divide-[var(--color-border)] max-h-[320px] overflow-y-auto">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-[var(--color-muted-foreground)]">
            <Icon name="InboxIcon" size={32} variant="outline" className="mb-2 opacity-50" />
            <p className="text-sm">No entries yet today</p>
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[var(--color-muted)] transition-standard">
              <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 border border-[var(--color-border)]">
                <AppImage
                  src={entry.photo}
                  alt={entry.photoAlt}
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">{entry.studentName}</p>
                <p className="text-xs text-[var(--color-text-secondary)] truncate">{entry.department}</p>
              </div>
              <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                  entry.status === 'approved' ?'bg-green-100 text-green-700' :'bg-red-100 text-red-700'
                }`}>
                  <Icon
                    name={entry.status === 'approved' ? 'CheckIcon' : 'XMarkIcon'}
                    size={10}
                    variant="solid"
                  />
                  {entry.entryType === 'exit' ? 'Exit' : entry.status === 'approved' ? 'In' : 'Denied'}
                </span>
                <span className="text-[10px] text-[var(--color-muted-foreground)] font-mono">{entry.timestamp}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}