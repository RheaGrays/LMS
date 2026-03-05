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
      <div className="flex flex-col items-center gap-4 py-4">
        {/* Photo placeholder */}
        <div className="w-28 h-28 rounded-2xl bg-white shadow-lg flex items-center justify-center overflow-hidden flex-shrink-0">
          <Icon name="UserIcon" size={56} variant="outline" className="text-gray-300" />
        </div>

        <div className="text-center">
          <p className="text-xs font-bold text-red-200 uppercase tracking-widest mb-1">NAME</p>
          <p className="text-white font-semibold text-lg">— — —</p>
        </div>

        <div className="text-center">
          <p className="text-xs font-bold text-red-200 uppercase tracking-widest mb-1">YEAR &amp; PROGRAM</p>
          <p className="text-white font-semibold text-base">— — —</p>
        </div>

        <button
          disabled
          className="w-full px-6 py-3 rounded-xl border-2 border-white/50 text-white font-bold text-sm bg-transparent cursor-default flex items-center justify-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-white/50 animate-pulse" />
          Awaiting Scan...
        </button>
      </div>
    );
  }

  // ── SUCCESS ───────────────────────────────────────────
  if (feedback.type === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 py-4">
        {/* Green banner */}
        <div className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-green-500/30 border border-green-400/40">
          <Icon name="CheckCircleIcon" size={18} variant="solid" className="text-green-300" />
          <span className="text-green-200 font-bold text-sm uppercase tracking-wider">
            {feedback.entryType === 'exit' ? 'Exit Logged' : 'Entry Approved'}
          </span>
        </div>

        {/* Photo */}
        <div className="w-28 h-28 rounded-2xl overflow-hidden border-4 border-green-400/60 shadow-lg flex-shrink-0">
          <AppImage
            src={feedback.photo || ''}
            alt={feedback.photoAlt || `Photo of ${feedback.studentName}`}
            width={112}
            height={112}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <div className="text-center">
          <p className="text-xs font-bold text-red-200 uppercase tracking-widest mb-0.5">NAME</p>
          <h2 className="text-xl font-bold text-white leading-tight">{feedback.studentName}</h2>
        </div>

        {/* Year & Program */}
        <div className="text-center">
          <p className="text-xs font-bold text-red-200 uppercase tracking-widest mb-0.5">YEAR &amp; PROGRAM</p>
          <p className="text-white font-semibold text-sm">{feedback.yearLevel}</p>
          <p className="text-red-200 text-xs">{feedback.department}</p>
        </div>

        {/* ID + Time */}
        <div className="w-full grid grid-cols-2 gap-2">
          <div className="bg-red-700/40 rounded-lg px-2 py-2 text-center">
            <p className="text-[10px] uppercase tracking-wider text-red-200/70 mb-0.5">ID</p>
            <p className="text-xs font-mono font-semibold text-white truncate">{feedback.studentId}</p>
          </div>
          <div className="bg-red-700/40 rounded-lg px-2 py-2 text-center">
            <p className="text-[10px] uppercase tracking-wider text-red-200/70 mb-0.5">TIME</p>
            <p className="text-xs font-mono font-semibold text-white">{feedback.timestamp?.split(',')[1]?.trim() ?? ''}</p>
          </div>
        </div>
      </div>
    );
  }

  // ── DENIED ────────────────────────────────────────────
  return (
    <div className="flex flex-col items-center gap-3 py-4">
      {/* Red denied banner */}
      <div className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-red-900/60 border border-red-300/30">
        <Icon name="XCircleIcon" size={18} variant="solid" className="text-red-300" />
        <span className="text-red-200 font-bold text-sm uppercase tracking-wider">Access Denied</span>
      </div>

      {/* Photo or placeholder */}
      {feedback.photo ? (
        <div className="w-28 h-28 rounded-2xl overflow-hidden border-4 border-red-300/40 shadow-lg opacity-80 flex-shrink-0">
          <AppImage
            src={feedback.photo}
            alt={feedback.photoAlt || `Photo of ${feedback.studentName}`}
            width={112}
            height={112}
            className="w-full h-full object-cover grayscale"
          />
        </div>
      ) : (
        <div className="w-28 h-28 rounded-2xl bg-red-900/40 border-4 border-red-300/20 flex items-center justify-center flex-shrink-0">
          <Icon name="UserIcon" size={48} variant="outline" className="text-red-300/60" />
        </div>
      )}

      {/* Name */}
      <div className="text-center">
        <p className="text-xs font-bold text-red-200 uppercase tracking-widest mb-0.5">NAME</p>
        <h2 className="text-xl font-bold text-white leading-tight">
          {feedback.studentName || 'Unknown Student'}
        </h2>
      </div>

      {/* Denial reason */}
      <div className="w-full bg-red-900/40 border border-red-300/20 rounded-xl px-4 py-3">
        <div className="flex items-start gap-2">
          <Icon name="ExclamationTriangleIcon" size={14} variant="solid" className="text-red-300 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-red-200 leading-relaxed">{feedback.denialReason}</p>
        </div>
      </div>

      {feedback.studentId && (
        <div className="w-full bg-red-700/40 rounded-lg px-3 py-2 text-center">
          <p className="text-[10px] uppercase tracking-wider text-red-200/60 mb-0.5">Student ID</p>
          <p className="text-xs font-mono font-semibold text-white">{feedback.studentId}</p>
        </div>
      )}
    </div>
  );
}