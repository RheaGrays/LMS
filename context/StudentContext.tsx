'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Student, StudentStatus } from '@/types/student';

interface StudentContextType {
  currentStudent: Student | null;
  status: StudentStatus;
  avatarSrc: string;
  setCurrentStudent: (student: Student | null) => void;
  setStatus: (status: StudentStatus) => void;
  setAvatarSrc: (src: string) => void;
  resetStudent: () => void;
}

const defaultAvatar = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='%23ffffff44'%3E%3Ccircle cx='12' cy='8' r='4'/%3E%3Cpath d='M12 14c-4 0-6 2-6 4h12c0-2-2-4-6-4z'/%3E%3C/svg%3E";

const StudentContext = createContext<StudentContextType | null>(null);

interface StudentProviderProps {
  children: ReactNode;
}

export function StudentProvider({ children }: StudentProviderProps) {
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [status, setStatus] = useState<StudentStatus>('awaiting');
  const [avatarSrc, setAvatarSrc] = useState(defaultAvatar);

  const resetStudent = useCallback(() => {
    setCurrentStudent(null);
    setStatus('awaiting');
    setAvatarSrc(defaultAvatar);
  }, []);

  return (
    <StudentContext.Provider
      value={{
        currentStudent,
        status,
        avatarSrc,
        setCurrentStudent,
        setStatus,
        setAvatarSrc,
        resetStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudentContext(): StudentContextType {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudentContext must be used within a StudentProvider');
  }
  return context;
}
