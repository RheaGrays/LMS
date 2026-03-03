import { Student, ScanRecord, SyncQueueItem, StudentFormData } from '@/types/student';

class LIRCDatabase {
  private static instance: LIRCDatabase | null = null;
  private db: IDBDatabase | null = null;
  private dbName = 'LIRCScanDB';
  private dbVersion = 2;

  static getInstance(): LIRCDatabase {
    if (!LIRCDatabase.instance) {
      LIRCDatabase.instance = new LIRCDatabase();
    }
    return LIRCDatabase.instance;
  }

  async open(): Promise<IDBDatabase> {
    if (this.db) return this.db;

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create scans store
        if (!db.objectStoreNames.contains('scans')) {
          db.createObjectStore('scans', { keyPath: 'id', autoIncrement: true });
        }

        // Create students store
        if (!db.objectStoreNames.contains('students')) {
          const studentStore = db.createObjectStore('students', { keyPath: 'studentId' });
          studentStore.createIndex('lastName', 'lastName', { unique: false });
          studentStore.createIndex('college', 'college', { unique: false });
          studentStore.createIndex('syncStatus', 'syncStatus', { unique: false });
        }

        // Create sync queue
        if (!db.objectStoreNames.contains('syncQueue')) {
          db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true });
        }
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        reject((event.target as IDBOpenDBRequest).error);
      };
    });
  }

  private async ensureDb(): Promise<IDBDatabase> {
    if (!this.db) {
      await this.open();
    }
    return this.db!;
  }

  // Student operations
  async saveStudent(studentData: StudentFormData): Promise<string> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('students', 'readwrite');
      const store = tx.objectStore('students');

      const studentToSave: Student = {
        ...studentData,
        syncStatus: 'pending',
        lastModified: new Date().toISOString(),
        createdAt: new Date().toISOString()
      };

      const request = store.put(studentToSave);

      request.onsuccess = () => {
        this.queueForSync('SAVE_STUDENT', studentToSave);
        resolve(studentData.studentId);
      };

      request.onerror = () => reject(request.error);
    });
  }

  async getStudent(studentId: string): Promise<Student | undefined> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('students', 'readonly');
      const store = tx.objectStore('students');
      const request = store.get(studentId);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getAllStudents(): Promise<Student[]> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('students', 'readonly');
      const store = tx.objectStore('students');
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async updateStudent(studentId: string, updates: Partial<Student>): Promise<Student> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('students', 'readwrite');
      const store = tx.objectStore('students');
      const getRequest = store.get(studentId);

      getRequest.onsuccess = () => {
        const existingStudent = getRequest.result;
        if (!existingStudent) {
          reject(new Error('Student not found'));
          return;
        }

        const updatedStudent: Student = {
          ...existingStudent,
          ...updates,
          lastModified: new Date().toISOString(),
          syncStatus: 'pending'
        };

        const putRequest = store.put(updatedStudent);
        putRequest.onsuccess = () => {
          this.queueForSync('UPDATE_STUDENT', updatedStudent);
          resolve(updatedStudent);
        };
        putRequest.onerror = () => reject(putRequest.error);
      };

      getRequest.onerror = () => reject(getRequest.error);
    });
  }

  async deleteStudent(studentId: string): Promise<boolean> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('students', 'readwrite');
      const store = tx.objectStore('students');
      const request = store.delete(studentId);

      request.onsuccess = () => {
        this.queueForSync('DELETE_STUDENT', { studentId });
        resolve(true);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // Scan operations
  async saveScan(scanData: Omit<ScanRecord, 'id'>): Promise<number> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('scans', 'readwrite');
      const store = tx.objectStore('scans');
      const request = store.add({
        ...scanData,
        timestamp: scanData.timestamp || new Date().toISOString()
      });

      request.onsuccess = () => resolve(request.result as number);
      request.onerror = () => reject(request.error);
    });
  }

  // Sync queue operations
  async queueForSync(operation: SyncQueueItem['operation'], data: unknown): Promise<number> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('syncQueue', 'readwrite');
      const store = tx.objectStore('syncQueue');
      const request = store.add({
        operation,
        data,
        timestamp: new Date().toISOString(),
        attempts: 0
      });

      request.onsuccess = () => resolve(request.result as number);
      request.onerror = () => reject(request.error);
    });
  }

  async getSyncQueue(): Promise<SyncQueueItem[]> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('syncQueue', 'readonly');
      const store = tx.objectStore('syncQueue');
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async removeFromSyncQueue(id: number): Promise<boolean> {
    const db = await this.ensureDb();

    return new Promise((resolve, reject) => {
      const tx = db.transaction('syncQueue', 'readwrite');
      const store = tx.objectStore('syncQueue');
      const request = store.delete(id);

      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  }
}

export const LocalDB = LIRCDatabase.getInstance();
