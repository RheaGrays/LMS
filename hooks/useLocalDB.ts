'use client';

import { useState, useEffect, useCallback } from 'react';
import { LocalDB } from '@/lib/db/indexeddb';
import { Student, ScanRecord, StudentFormData } from '@/types/student';

interface UseLocalDBReturn {
  isInitialized: boolean;
  error: Error | null;
  saveStudent: (data: StudentFormData) => Promise<string>;
  getStudent: (id: string) => Promise<Student | undefined>;
  getAllStudents: () => Promise<Student[]>;
  updateStudent: (id: string, updates: Partial<Student>) => Promise<Student>;
  deleteStudent: (id: string) => Promise<boolean>;
  saveScan: (data: Omit<ScanRecord, 'id'>) => Promise<number>;
}

export function useLocalDB(): UseLocalDBReturn {
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const initDb = async () => {
      try {
        await LocalDB.open();
        setIsInitialized(true);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to initialize database'));
      }
    };

    initDb();
  }, []);

  const saveStudent = useCallback(async (data: StudentFormData) => {
    return LocalDB.saveStudent(data);
  }, []);

  const getStudent = useCallback(async (id: string) => {
    return LocalDB.getStudent(id);
  }, []);

  const getAllStudents = useCallback(async () => {
    return LocalDB.getAllStudents();
  }, []);

  const updateStudent = useCallback(async (id: string, updates: Partial<Student>) => {
    return LocalDB.updateStudent(id, updates);
  }, []);

  const deleteStudent = useCallback(async (id: string) => {
    return LocalDB.deleteStudent(id);
  }, []);

  const saveScan = useCallback(async (data: Omit<ScanRecord, 'id'>) => {
    return LocalDB.saveScan(data);
  }, []);

  return {
    isInitialized,
    error,
    saveStudent,
    getStudent,
    getAllStudents,
    updateStudent,
    deleteStudent,
    saveScan
  };
}
