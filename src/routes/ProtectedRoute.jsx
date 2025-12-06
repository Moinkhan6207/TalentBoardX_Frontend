import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { useEffect, useState } from 'react';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const location = useLocation();
  const { isAuthenticated, user, role, checkAuth } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  console.log('ProtectedRoute - Current auth state:', {
    isAuthenticated,
    userRole: user?.role,
    roleFromStore: role,
    allowedRoles,
    path: location.pathname
  });

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        console.log('Verifying authentication...');
        await checkAuth();
      } catch (error) {
        console.error('Auth verification failed:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    verifyAuth();
  }, [checkAuth]);

  // Show loading state while checking auth
  if (isLoading) {
    console.log('Auth check in progress, showing loading...');
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    console.log('User not authenticated, redirecting to login');
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  // Determine the current role (prefer role from store, fallback to user.role)
  const currentRole = role || user?.role || 'jobseeker';
  console.log('Current role:', currentRole, 'Allowed roles:', allowedRoles);

  // Check if user has required role
  if (allowedRoles.length > 0 && !allowedRoles.includes(currentRole)) {
    console.log(`Access denied: Role ${currentRole} not in allowed roles:`, allowedRoles);
    
    // Redirect based on user role
    if (currentRole === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (currentRole === 'employer') {
      return <Navigate to="/employer/dashboard" replace />;
    } else {
      return <Navigate to="/jobs" replace />;
    }
  }

  console.log('Access granted for role:', currentRole);
  return children;
};

export default ProtectedRoute;