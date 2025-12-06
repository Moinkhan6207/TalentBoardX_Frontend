import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import useAuthStore from '../store/authStore';

// Public Pages
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/Auth/LoginPage';
import SignupPage from '../pages/Auth/SignupPage';
import AuthTest from '../components/AuthTest';

// Job Seeker Pages
import JobListPage from '../pages/Jobseeker/JobListPage';
import JobDetailsPage from '../pages/Jobseeker/JobDetailsPage';
import MyApplicationsPage from '../pages/Jobseeker/MyApplicationsPage';
import ProfilePage from '../pages/Jobseeker/ProfilePage';
import ResumeFeedback from '../pages/Jobseeker/ResumeFeedback';

// Employer Pages
import EmployerDashboard from '../pages/Employer/EmployerDashboard';
import PostJobPage from '../pages/Employer/PostJobPage';

// Admin Pages
import AdminDashboard from '../pages/Admin/AdminDashboard';
import UserListPage from '../pages/Admin/UserListPage';
import JobListAdminPage from '../pages/Admin/JobListAdminPage';
import AnalyticsPage from '../pages/Admin/AnalyticsPage';

const AppRouter = () => {
  const { isAuthenticated, user } = useAuthStore();

  // Auto redirect from home if logged in
  const HomeRedirect = () => {
    if (isAuthenticated) {
      if (user?.role === 'admin') 
        return <Navigate to="/admin/dashboard" replace />;
      if (user?.role === 'employer') 
        return <Navigate to="/employer/dashboard" replace />;
      
      return <Navigate to="/jobs" replace />;
    }
    return <HomePage />;
  };

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/" replace /> : <SignupPage />} />
      <Route path="/auth-test" element={<AuthTest />} />
      
      {/* Job Seeker Routes */}
      <Route path="/jobs" element={
        <ProtectedRoute allowedRoles={['jobseeker', 'admin']}>
          <JobListPage />
        </ProtectedRoute>
      } />
      
      {/* Employer Routes */}
      <Route path="/employer/dashboard" element={
        <ProtectedRoute allowedRoles={['employer', 'admin']}>
          <EmployerDashboard />
        </ProtectedRoute>
      } />
      
      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      
      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" replace />} />

      {/* Job Seeker Routes */}
      <Route
        path="/jobs"
        element={
          <ProtectedRoute allowedRoles={['jobseeker']}>
            <JobListPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/jobs/:id"
        element={
          <ProtectedRoute allowedRoles={['jobseeker']}>
            <JobDetailsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-applications"
        element={
          <ProtectedRoute allowedRoles={['jobseeker']}>
            <MyApplicationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={['jobseeker']}>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resume-feedback"
        element={
          <ProtectedRoute allowedRoles={['jobseeker']}>
            <ResumeFeedback />
          </ProtectedRoute>
        }
      />

      {/* Employer Routes */}
      <Route
        path="/employer/dashboard"
        element={
          <ProtectedRoute allowedRoles={['employer']}>
            <EmployerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employer/post-job"
        element={
          <ProtectedRoute allowedRoles={['employer']}>
            <PostJobPage />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <UserListPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/jobs"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <JobListAdminPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AnalyticsPage />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;
