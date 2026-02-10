import { useAuth } from '@/contexts/AuthContext';
import AdminDashboard from './AdminDashboard';
import EnseignantDashboard from './EnseignantDashboard';

export default function DashboardPage() {
  const { user } = useAuth();
  return user?.role === 'admin' ? <AdminDashboard /> : <EnseignantDashboard />;
}
