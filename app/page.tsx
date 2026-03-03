'use client';

import { useState, useCallback, useEffect } from 'react';
import { BackgroundOverlay } from '@/components/layout/BackgroundOverlay';
import { Header } from '@/components/layout/Header';
import { ProfileSidebar } from '@/components/layout/ProfileSidebar';
import { ScanArea } from '@/components/scanner/ScanArea';
import { AdminModal } from '@/components/modals/AdminModal';
import { SignupModal } from '@/components/modals/SignupModal';
import { ScannerProvider, useScannerContext } from '@/context/ScannerContext';
import { StudentProvider, useStudentContext } from '@/context/StudentContext';
import { useLocalDB } from '@/hooks/useLocalDB';
import { StudentFormData } from '@/types/student';

function MainContent() {
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  const { isConnected } = useScannerContext();
  const { currentStudent, status, avatarSrc, setCurrentStudent, setStatus, setAvatarSrc, resetStudent } = useStudentContext();
  const { saveStudent, getStudent, saveScan } = useLocalDB();

  // Format current date
  useEffect(() => {
    const formatDate = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      };
      const timeOptions: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      };
      const date = now.toLocaleDateString('en-US', options);
      const time = now.toLocaleTimeString('en-US', timeOptions).toLowerCase();
      setCurrentDate(`${date} | ${time}`);
    };

    formatDate();
    const interval = setInterval(formatDate, 60000);
    return () => clearInterval(interval);
  }, []);

  // Handle scan detection
  const handleScanDetected = useCallback(async (barcode: string) => {
    console.log('Scanned:', barcode);
    setStatus('processing');

    // Try to find existing student
    const existingStudent = await getStudent(barcode);

    if (existingStudent) {
      setCurrentStudent(existingStudent);
      if (existingStudent.profilePhoto && existingStudent.profilePhoto !== 'default') {
        setAvatarSrc(existingStudent.profilePhoto);
      }

      // Save scan record
      await saveScan({
        barcode,
        type: 'CHECK_IN',
        timestamp: new Date().toISOString()
      });

      setStatus('checked_in');

      // Reset after 5 seconds
      setTimeout(() => {
        resetStudent();
      }, 5000);
    } else {
      // Student not found, open signup
      setIsSignupModalOpen(true);
      setStatus('awaiting');
    }
  }, [getStudent, saveScan, setCurrentStudent, setStatus, setAvatarSrc, resetStudent]);

  // Handle student registration
  const handleSignupSubmit = useCallback(async (formData: StudentFormData) => {
    try {
      await saveStudent(formData);
      console.log('Student registered:', formData);

      // Update display
      setCurrentStudent({
        ...formData,
        syncStatus: 'pending',
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString()
      });

      if (formData.profilePhoto && formData.profilePhoto !== 'default') {
        setAvatarSrc(formData.profilePhoto);
      }

      setStatus('registered');
      setIsSignupModalOpen(false);

      alert('Student registered successfully!');

      // Reset after 5 seconds
      setTimeout(() => {
        resetStudent();
      }, 5000);
    } catch (error) {
      console.error('Registration error:', error);
      alert('Failed to register student. Please try again.');
    }
  }, [saveStudent, setCurrentStudent, setAvatarSrc, setStatus, resetStudent]);

  // Handle sign out
  const handleSignOut = useCallback(() => {
    resetStudent();
  }, [resetStudent]);

  // Play sound on scan area click
  const handleScanAreaClick = useCallback(() => {
    if (isConnected) {
      try {
        const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const audioContext = new AudioContextClass();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 880;
        gainNode.gain.value = 0.1;
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.1);
      } catch {
        console.log('Audio not supported');
      }
    }
  }, [isConnected]);

  // Get display values
  const displayName = currentStudent
    ? `${currentStudent.lastName}, ${currentStudent.firstName} ${currentStudent.middleName || ''}`
    : '---';

  const displayYearProgram = currentStudent
    ? `${currentStudent.college} - ${currentStudent.program} (Year ${currentStudent.yearLevel || 'N/A'})`
    : '---';

  return (
    <>
      <BackgroundOverlay />
      <Header
        onAdminClick={() => setIsAdminModalOpen(true)}
        onSignOut={handleSignOut}
      />

      <main className="login-container">
        <div className="login-card">
          <section className="login-main">
            <div className="mb-8">
              <h1 className="mb-2 text-2xl font-bold text-text-main">
                <span className="typing-animation">
                  Welcome to <span className="text-cjc-red">LIRC,</span> Cor Jesians!
                </span>
              </h1>
              <p className="text-sm text-text-muted">{currentDate}</p>
            </div>

            <ScanArea
              isConnected={isConnected}
              onScanAreaClick={handleScanAreaClick}
            />

            <div className="or-divider">
              <span>OR</span>
            </div>

            <div>
              <input
                type="text"
                className="form-input mb-3"
                placeholder="Enter name / ID number here"
              />
              <p className="text-sm text-text-muted">
                Don&apos;t have an Account?{' '}
                <button
                  className="text-cjc-red hover:underline"
                  onClick={() => setIsSignupModalOpen(true)}
                >
                  Sign Up
                </button>
              </p>
            </div>
          </section>

          <ProfileSidebar
            name={displayName}
            yearProgram={displayYearProgram}
            status={status}
            avatarSrc={avatarSrc}
          />
        </div>
      </main>

      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />

      <SignupModal
        isOpen={isSignupModalOpen}
        onClose={() => setIsSignupModalOpen(false)}
        onSubmit={handleSignupSubmit}
      />
    </>
  );
}

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(console.error);
    }
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <ScannerProvider>
      <StudentProvider>
        <MainContent />
      </StudentProvider>
    </ScannerProvider>
  );
}
