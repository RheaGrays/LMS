import type { Metadata } from 'next';
import StudentManagementInteractive from './components/StudentRecordsTab';

export const metadata: Metadata = {
  title: 'Student Management - LibraryOS',
  description: 'Manage student records, violations, and access status for Cor Jesu College LIRC.',
};

export default function StudentManagementPage() {
  return <StudentManagementInteractive />;
}