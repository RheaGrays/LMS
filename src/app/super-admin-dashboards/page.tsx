import type { Metadata } from 'next';
import DashboardInteractive from './components/DashboardInteractive';

export const metadata: Metadata = {
  title: 'Super Admin Dashboard - LibraryOS',
  description: 'Comprehensive system oversight and management for Cor Jesu College Library entrance monitoring, occupancy tracking, and student records.',
};

export default function SuperAdminDashboardPage() {
  return <DashboardInteractive />;
}