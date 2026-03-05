'use client';

import { useState, useEffect, useCallback } from 'react';
import Icon from '@/src/components/ui/AppIcon';
import KioskHeader from './KioskHeader';
import ScannerViewfinder from './ScannerViewFinder';
import ManualEntryForm from './KioskManualEntry';
import FeedbackCard, { StudentFeedback } from './FeedbackCard';
import RecentEntries, { EntryLog } from './KioskRecentEntry';

interface MockStudent {
  id: string;
  name: string;
  department: string;
  yearLevel: string;
  photo: string;
  photoAlt: string;
  status: 'active' | 'suspended' | 'graduated';
}

const MOCK_STUDENTS: MockStudent[] = [
  {
    id: 'CJC-2024-00123',
    name: 'Maria Santos',
    department: 'College of Nursing',
    yearLevel: '3rd Year',
    photo: 'https://img.rocket.new/generatedImages/rocket_gen_img_1355f8040-1772612029080.png',
    photoAlt: 'Young Filipino woman with long black hair in white nursing uniform smiling',
    status: 'active',
  },
  {
    id: 'CJC-2024-00456',
    name: 'Juan dela Cruz',
    department: 'College of Engineering',
    yearLevel: '2nd Year',
    photo: 'https://img.rocket.new/generatedImages/rocket_gen_img_1818f145b-1772542823793.png',
    photoAlt: 'Young Filipino man with short black hair in blue polo shirt',
    status: 'active',
  },
  {
    id: 'CJC-2024-00789',
    name: 'Ana Reyes',
    department: 'College of Education',
    yearLevel: '1st Year',
    photo: 'https://img.rocket.new/generatedImages/rocket_gen_img_19616c033-1763299341150.png',
    photoAlt: 'Young woman with brown hair in casual attire smiling at camera',
    status: 'active',
  },
  {
    id: 'CJC-2023-99999',
    name: 'Pedro Villanueva',
    department: 'College of Business',
    yearLevel: '4th Year',
    photo: 'https://img.rocket.new/generatedImages/rocket_gen_img_1e25c3770-1772187540586.png',
    photoAlt: 'Young man in formal business attire with confident expression',
    status: 'suspended',
  },
];

const DENIAL_REASONS: Record<string, string> = {
  suspended: "Account suspended. Please contact the Registrar's Office.",
  graduated: 'Student record shows graduation. Alumni access requires special permit.',
  not_found: 'Student ID not found in the system. Please verify your ID or contact the librarian.',
  library_closed: 'Library is currently closed. Operating hours: 7:00 AM - 9:00 PM.',
};

function formatTimestamp(date: Date): string {
  return date.toLocaleString('en-PH', {
    month: '2-digit', day: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  });
}
function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
}
function formatDate(date: Date): string {
  return date.toLocaleDateString('en-PH', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export default function KioskInteractive() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [scannerActive, setScannerActive] = useState(true);
  const [manualMode, setManualMode] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [feedback, setFeedback] = useState<StudentFeedback>({ type: 'idle' });
  const [recentEntries, setRecentEntries] = useState<EntryLog[]>([]);
  const [pendingSync, setPendingSync] = useState(3);
  const [isOnline, setIsOnline] = useState(true);
  const [showRecentEntries, setShowRecentEntries] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    const now = new Date();
    setCurrentTime(formatTime(now));
    setCurrentDate(formatDate(now));
    const tick = setInterval(() => {
      const d = new Date();
      setCurrentTime(formatTime(d));
      setCurrentDate(formatDate(d));
    }, 1000);
    setIsOnline(navigator.onLine);
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      clearInterval(tick);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const processStudentId = useCallback((studentId: string) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setScannerActive(false);
    setTimeout(() => {
      const now = new Date();
      const ts = formatTimestamp(now);
      const student = MOCK_STUDENTS.find((s) => s.id === studentId);
      let newFeedback: StudentFeedback;
      let newEntry: EntryLog;
      if (!student) {
        newFeedback = { type: 'denied', studentId, studentName: 'Unknown Student', timestamp: ts, denialReason: DENIAL_REASONS.not_found };
        newEntry = { id: `${Date.now()}`, studentId, studentName: 'Unknown', department: 'N/A', photo: '', photoAlt: 'Unknown student placeholder', timestamp: formatTime(now), status: 'denied', entryType: 'entry' };
      } else if (student.status !== 'active') {
        newFeedback = { type: 'denied', studentId: student.id, studentName: student.name, department: student.department, yearLevel: student.yearLevel, photo: student.photo, photoAlt: student.photoAlt, timestamp: ts, denialReason: DENIAL_REASONS[student.status] || 'Access denied.' };
        newEntry = { id: `${Date.now()}`, studentId: student.id, studentName: student.name, department: student.department, photo: student.photo, photoAlt: student.photoAlt, timestamp: formatTime(now), status: 'denied', entryType: 'entry' };
      } else {
        newFeedback = { type: 'success', studentId: student.id, studentName: student.name, department: student.department, yearLevel: student.yearLevel, photo: student.photo, photoAlt: student.photoAlt, timestamp: ts, entryType: 'entry' };
        newEntry = { id: `${Date.now()}`, studentId: student.id, studentName: student.name, department: student.department, photo: student.photo, photoAlt: student.photoAlt, timestamp: formatTime(now), status: 'approved', entryType: 'entry' };
        if (!isOnline) setPendingSync((p) => p + 1);
      }
      setFeedback(newFeedback);
      setRecentEntries((prev) => [newEntry, ...prev].slice(0, 20));
      setIsProcessing(false);
      const timer = setTimeout(() => {
        setFeedback({ type: 'idle' });
        setScannerActive(true);
        setManualMode(false);
      }, 4000);
      return () => clearTimeout(timer);
    }, 1200);
  }, [isProcessing, isOnline]);

  const handleToggleManual = () => {
    setManualMode((prev) => !prev);
    setScannerActive((prev) => !prev);
  };

  const handleReset = () => {
    setFeedback({ type: 'idle' });
    setScannerActive(true);
    setManualMode(false);
    setIsProcessing(false);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-red-600 border-t-transparent animate-spin" />
          <p className="text-gray-300 font-medium">Loading Kiosk Interface...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80')` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

      {/* Header */}
      <div className="relative z-10">
        <KioskHeader currentTime={currentTime} currentDate={currentDate} />
      </div>

      {/* Offline banner */}
      {!isOnline && (
        <div className="relative z-10 flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 text-white text-sm font-medium">
          <Icon name="SignalSlashIcon" size={16} variant="outline" />
          <span>Offline Mode — {pendingSync} transaction{pendingSync !== 1 ? 's' : ''} queued for sync</span>
        </div>
      )}

      {/* Main layout */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row min-h-0">

        {/* LEFT: Scanner / Controls */}
        <div className="flex-1 flex flex-col gap-4 p-5 lg:p-6 overflow-y-auto">

          {/* Toolbar */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleManual}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all min-h-[40px] shadow ${
                  manualMode
                    ? 'bg-white text-gray-900 hover:bg-gray-100'
                    : 'bg-white/20 text-white border border-white/30 hover:bg-white/30 backdrop-blur-sm'
                }`}
              >
                <Icon name={manualMode ? 'QrCodeIcon' : 'PencilSquareIcon'} size={16} variant="outline" />
                <span>{manualMode ? 'Use Scanner' : 'Manual Entry'}</span>
              </button>
              {feedback.type !== 'idle' && (
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 text-sm font-medium hover:bg-white/30 backdrop-blur-sm transition-all min-h-[40px]"
                >
                  <Icon name="ArrowPathIcon" size={16} variant="outline" />
                  <span>Reset</span>
                </button>
              )}
            </div>
            <button
              onClick={() => setShowRecentEntries((p) => !p)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/20 text-white border border-white/30 text-sm font-medium hover:bg-white/30 backdrop-blur-sm transition-all"
            >
              <Icon name="ClockIcon" size={16} variant="outline" />
              <span className="hidden sm:inline">Recent ({recentEntries.length})</span>
            </button>
          </div>

          {/* Scanner viewfinder */}
          {!manualMode && (
            <ScannerViewfinder
              onScan={processStudentId}
              isProcessing={isProcessing}
              isActive={scannerActive}
            />
          )}

          {/* Manual entry */}
          {manualMode && (
            <>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-white/30" />
                <span className="text-white/70 text-xs font-semibold uppercase tracking-widest">Manual Entry</span>
                <div className="flex-1 h-px bg-white/30" />
              </div>
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl border border-white/50 p-6 shadow-lg">
                <ManualEntryForm onSubmit={processStudentId} isProcessing={isProcessing} />
              </div>
            </>
          )}

          {/* Recent entries */}
          {showRecentEntries && (
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg">
              <RecentEntries entries={recentEntries} />
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mt-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-white/30 p-4 text-center shadow">
              <p className="text-2xl font-mono font-bold text-green-600">
                {recentEntries.filter((e) => e.status === 'approved').length}
              </p>
              <p className="text-xs text-gray-600 mt-1 font-medium">Approved Today</p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-white/30 p-4 text-center shadow">
              <p className="text-2xl font-mono font-bold text-red-500">
                {recentEntries.filter((e) => e.status === 'denied').length}
              </p>
              <p className="text-xs text-gray-600 mt-1 font-medium">Denied Today</p>
            </div>
          </div>
        </div>

        {/* RIGHT: Student info panel */}
        <div className="w-full lg:w-[320px] xl:w-[360px] flex-shrink-0 bg-red-600 flex flex-col p-6 gap-4 overflow-y-auto">
          <FeedbackCard feedback={feedback} />

          {/* Occupancy */}
          <div className="bg-red-700/60 rounded-xl p-4 border border-red-400/30">
            <div className="flex items-center gap-2 mb-2">
              <Icon name="UsersIcon" size={18} variant="outline" className="text-red-200" />
              <h3 className="text-sm font-bold text-red-100 uppercase tracking-wide">Live Occupancy</h3>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-mono font-bold text-white">87</span>
              <span className="text-red-200 text-base mb-1">/ 200</span>
              <span className="ml-auto text-xs font-medium px-2 py-1 rounded-full bg-green-500/30 text-green-200">Available</span>
            </div>
            <div className="w-full h-1.5 bg-red-800 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-green-400 rounded-full" style={{ width: '43.5%' }} />
            </div>
          </div>

          {/* Pending sync */}
          {pendingSync > 0 && (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-500/20 border border-amber-400/30">
              <Icon name="CloudArrowUpIcon" size={18} variant="outline" className="text-amber-300 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-amber-200">{pendingSync} Pending Sync</p>
                <p className="text-xs text-amber-300">Will sync when connection is restored</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}