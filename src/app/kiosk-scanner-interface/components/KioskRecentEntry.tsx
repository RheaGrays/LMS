'use client';

import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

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
      <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex items-center gap-2.5">
          <Icon name="ClockIcon" size={18} variant="outline" className="text-[var(--color-primary)]" />
          <h3 className="font-heading font-semibold text-[var(--color-text-primary)] text-base">Recent Entries</h3>
        </div>
        <span className="text-xs text-[var(--color-muted-foreground)] font-mono bg-gray-100 px-2 py-1 rounded-md">{entries.length} records</span>
      </div>
      <div className="divide-y divide-[var(--color-border)] max-h-[320px] overflow-y-auto">
        {entries.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-[var(--color-muted-foreground)]">
            <Icon name="InboxIcon" size={32} variant="outline" className="mb-3 opacity-40" />
            <p className="text-sm font-medium">No entries yet today</p>
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="flex items-center gap-4 px-5 py-3.5 hover:bg-[var(--color-muted)] transition-standard">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-[var(--color-border)]">
                <AppImage
                  src={entry.photo}
                  alt={entry.photoAlt}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--color-text-primary)] truncate">{entry.studentName}</p>
                <p className="text-xs text-[var(--color-text-secondary)] truncate mt-0.5">{entry.department}</p>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                  entry.status === 'approved'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  <Icon
                    name={entry.status === 'approved' ? 'CheckIcon' : 'XMarkIcon'}
                    size={11}
                    variant="solid"
                  />
                  {entry.entryType === 'exit' ? 'Exit' : entry.status === 'approved' ? 'In' : 'Denied'}
                </span>
                <span className="text-[11px] text-[var(--color-muted-foreground)] font-mono">{entry.timestamp}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
