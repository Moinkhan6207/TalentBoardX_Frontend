import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavLinks = () => {
    if (!isAuthenticated) {
      return (
        <>
          <Link to="/login" className="text-gray-700 hover:text-indigo-600 transition">
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition"
          >
            Sign Up
          </Link>
        </>
      );
    }

    if (user?.role === 'admin') {
      return (
        <>
          <Link to="/admin/dashboard" className="text-gray-700 hover:text-indigo-600 transition">
            Dashboard
          </Link>
          <Link to="/admin/users" className="text-gray-700 hover:text-indigo-600 transition">
            Users
          </Link>
          <Link to="/admin/jobs" className="text-gray-700 hover:text-indigo-600 transition">
            Jobs
          </Link>
          <Link to="/admin/analytics" className="text-gray-700 hover:text-indigo-600 transition">
            Analytics
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </>
      );
    }

    if (user?.role === 'employer') {
      return (
        <>
          <Link to="/employer/dashboard" className="text-gray-700 hover:text-indigo-600 transition">
            Dashboard
          </Link>
          <Link to="/employer/post-job" className="text-gray-700 hover:text-indigo-600 transition">
            Post Job
          </Link>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Logout
          </button>
        </>
      );
    }

    // Job Seeker
    return (
      <>
        <Link to="/jobs" className="text-gray-700 hover:text-indigo-600 transition">
          Jobs
        </Link>
        <Link to="/my-applications" className="text-gray-700 hover:text-indigo-600 transition">
          My Applications
        </Link>
        <Link to="/resume-feedback" className="text-gray-700 hover:text-indigo-600 transition">
          Resume Feedback
        </Link>
        <Link to="/profile" className="text-gray-700 hover:text-indigo-600 transition">
          Profile
        </Link>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </>
    );
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-500 to-blue-600 bg-clip-text text-transparent">
              TalentBoardX
            </span>
          </Link>

          <div className="flex items-center space-x-6">
            {getNavLinks()}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
