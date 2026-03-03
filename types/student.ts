export interface Student {
  studentId: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  college: string;
  program: string;
  programCode: string;
  yearLevel: string;
  profilePhoto: string; // Base64 or 'default'
  syncStatus: 'pending' | 'synced' | 'failed';
  createdAt: string;
  lastModified: string;
}

export interface ScanRecord {
  id?: number;
  barcode: string;
  type: 'CHECK_IN' | 'CHECK_OUT';
  timestamp: string;
}

export interface SyncQueueItem {
  id?: number;
  operation: 'SAVE_STUDENT' | 'UPDATE_STUDENT' | 'DELETE_STUDENT';
  data: unknown;
  timestamp: string;
  attempts: number;
}

export type StudentStatus = 'awaiting' | 'processing' | 'checked_in' | 'registered';

export interface StudentFormData {
  studentId: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  college: string;
  program: string;
  programCode: string;
  yearLevel: string;
  profilePhoto: string;
}
