import { Outlet, Navigate } from 'react-router-dom';
import { useSimpleAuth } from '@/lib/SimpleAuth';

export default function ProtectedRoute({ unauthenticatedElement }) {
  const { isAuthenticated } = useSimpleAuth();

  if (!isAuthenticated) {
    return unauthenticatedElement || <Navigate to="/login" replace />;
  }

  return <Outlet />;
}