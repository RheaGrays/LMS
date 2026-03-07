'use client';

import AppImage from '@/src/components/ui/AppImage';
import Icon from '@/src/components/ui/AppIcon';

export type FeedbackType = 'success' | 'denied' | 'idle';

export interface StudentFeedback {
  type: FeedbackType;
  studentId?: string;
  studentName?: string;
  department?: string;
  program?: string;
  yearLevel?: string;
  photo?: string;
  photoAlt?: string;
  timestamp?: string;
  denialReason?: string;
  entryType?: 'entry' | 'exit';
}

interface FeedbackCardProps {
  feedback: StudentFeedback;
}

export default function FeedbackCard({ feedback }: FeedbackCardProps) {

  // ── IDLE ──────────────────────────────────────────────
  if (feedback.type === 'idle') {
    return (
      <div className="flex flex-col items-center gap-5 py-4">
        {/* Photo placeholder */}
        <div className="w-32 h-32 rounded-2xl bg-white/5 border-2 border-dashed border-white/10 shadow-lg flex items-center justify-center overflow-hidden flex-shrink-0">
          <Icon name="UserIcon" size={56} variant="outline" className="text-white/20" />
        </div>

        <div className="text-center space-y-3 w-full">
          <div>
            <p className="text-[10px] font-bold text-red-400/60 uppercase tracking-widest mb-1">Name</p>
            <p className="text-white/30 font-semibold text-lg">— — —</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-red-400/60 uppercase tracking-widest mb-1">Year &amp; Program</p>
            <p className="text-white/30 font-semibold text-base">— — —</p>
          </div>
        </div>

        {/* Awaiting pill */}
        <div className="w-full flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl border border-white/10 bg-white/5">
          <span className="w-2 h-2 rounded-full bg-red-400/60 animate-pulse" />
          <span className="text-sm font-semibold text-white/40 tracking-wide">Awaiting Scan...</span>
        </div>
      </div>
    );
  }

  // ── SUCCESS ───────────────────────────────────────────
  if (feedback.type === 'success') {
    return (
      <div className="flex flex-col items-center gap-4 py-4">
        {/* Green banner */}
        <div className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
          <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-emerald-400" />
          <span className="text-emerald-300 font-bold text-sm uppercase tracking-wider">
            {feedback.entryType === 'exit' ? 'Exit Logged' : 'Entry Approved'}
          </span>
        </div>

        {/* Photo */}
        <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-emerald-500/50 shadow-xl shadow-emerald-900/30 flex-shrink-0">
          <AppImage
            src={feedback.photo || ''}
            alt={feedback.photoAlt || `Photo of ${feedback.studentName}`}
            width={128}
            height={128}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <div className="text-center">
          <p className="text-[10px] font-bold text-red-400/60 uppercase tracking-widest mb-1">Name</p>
          <h2 className="text-xl font-bold text-white leading-tight">{feedback.studentName}</h2>
        </div>

        {/* Year & Program */}
        <div className="text-center">
          <p className="text-[10px] font-bold text-red-400/60 uppercase tracking-widest mb-1">Year &amp; Program</p>
          <p className="text-white font-semibold text-sm">{feedback.yearLevel}</p>
          <p className="text-white/50 text-xs mt-0.5">{feedback.department}</p>
        </div>

        {/* ID + Time */}
        <div className="w-full grid grid-cols-2 gap-2">
          <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-center">
            <p className="text-[10px] uppercase tracking-wider text-white/30 mb-1">Student ID</p>
            <p className="text-xs font-mono font-semibold text-white/80 truncate">{feedback.studentId}</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-center">
            <p className="text-[10px] uppercase tracking-wider text-white/30 mb-1">Time</p>
            <p className="text-xs font-mono font-semibold text-white/80">{feedback.timestamp?.split(',')[1]?.trim() ?? ''}</p>
          </div>
        </div>
      </div>
    );
  }

  // ── DENIED ────────────────────────────────────────────
  return (
    <div className="flex flex-col items-center gap-4 py-4">
      {/* Denied banner */}
      <div className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-900/40 border border-red-500/30">
        <Icon name="XCircleIcon" size={18} variant="solid" className="text-red-400" />
        <span className="text-red-300 font-bold text-sm uppercase tracking-wider">Access Denied</span>
      </div>

      {/* Photo or placeholder */}
      {feedback.photo ? (
        <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-red-500/30 shadow-xl opacity-70 flex-shrink-0">
          <AppImage
            src={feedback.photo}
            alt={feedback.photoAlt || `Photo of ${feedback.studentName}`}
            width={128}
            height={128}
            className="w-full h-full object-cover grayscale"
          />
        </div>
      ) : (
        <div className="w-32 h-32 rounded-2xl bg-red-950/50 border-4 border-red-500/20 flex items-center justify-center flex-shrink-0">
          <Icon name="UserIcon" size={52} variant="outline" className="text-red-400/40" />
        </div>
      )}

      {/* Name */}
      <div className="text-center">
        <p className="text-[10px] font-bold text-red-400/60 uppercase tracking-widest mb-1">Name</p>
        <h2 className="text-xl font-bold text-white leading-tight">
          {feedback.studentName || 'Unknown Student'}
        </h2>
      </div>

      {/* Denial reason */}
      <div className="w-full bg-red-950/50 border border-red-800/40 rounded-xl px-4 py-3">
        <div className="flex items-start gap-2.5">
          <Icon name="ExclamationTriangleIcon" size={15} variant="solid" className="text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-200/80 leading-relaxed">{feedback.denialReason}</p>
        </div>
      </div>

      {feedback.studentId && (
        <div className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-center">
          <p className="text-[10px] uppercase tracking-wider text-white/30 mb-1">Student ID</p>
          <p className="text-sm font-mono font-semibold text-white/70">{feedback.studentId}</p>
        </div>
      )}
    </div>
  );
}