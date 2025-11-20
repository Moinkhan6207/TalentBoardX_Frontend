import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const AnalyticsPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    
    setStats({
      userGrowth: [
        { month: 'Jan', users: 4200 },
        { month: 'Feb', users: 5800 },
        { month: 'Mar', users: 7200 },
        { month: 'Apr', users: 9100 },
        { month: 'May', users: 11500 },
        { month: 'Jun', users: 14200 },
      ],
      jobStats: {
        totalPosted: 10234,
        activeJobs: 8521,
        avgApplications: 24,
        successRate: 78,
      },
      topCategories: [
        { name: 'Software Development', jobs: 3421, percentage: 33 },
        { name: 'Design', jobs: 1532, percentage: 15 },
        { name: 'Marketing', jobs: 1124, percentage: 11 },
        { name: 'Sales', jobs: 982, percentage: 10 },
        { name: 'Other', jobs: 3175, percentage: 31 },
      ],
      recentMetrics: {
        dailyActiveUsers: 12847,
        newJobsToday: 43,
        applicationsToday: 892,
        conversionRate: 4.2,
      },
    });

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Platform Analytics</h1>
          <p className="text-gray-600">Insights and metrics for TalentBoardX</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Daily Active Users</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.recentMetrics.dailyActiveUsers.toLocaleString()}</p>
            <p className="text-green-600 text-sm mt-2">↑ 12% from yesterday</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">New Jobs Today</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.recentMetrics.newJobsToday}</p>
            <p className="text-green-600 text-sm mt-2">↑ 8% from average</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Applications Today</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.recentMetrics.applicationsToday}</p>
            <p className="text-green-600 text-sm mt-2">↑ 15% from yesterday</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm">Conversion Rate</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stats.recentMetrics.conversionRate}%</p>
            <p className="text-red-600 text-sm mt-2">↓ 0.3% from last week</p>
          </div>
        </div>

        {/* User Growth Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">User Growth Trend</h2>
          <div className="h-64 flex items-end justify-around space-x-4">
            {stats.userGrowth.map((data, index) => {
              const maxUsers = Math.max(...stats.userGrowth.map((d) => d.users));
              const height = (data.users / maxUsers) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-gradient-to-t from-indigo-500 to-blue-600 rounded-t-lg relative group" style={{ height: `${height}%` }}>
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                      {data.users.toLocaleString()} users
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{data.month}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Job Statistics */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6">Job Statistics</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Total Jobs Posted</span>
                <span className="text-2xl font-bold text-indigo-600">{stats.jobStats.totalPosted.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Active Jobs</span>
                <span className="text-2xl font-bold text-green-600">{stats.jobStats.activeJobs.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Avg Applications/Job</span>
                <span className="text-2xl font-bold text-blue-600">{stats.jobStats.avgApplications}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Success Rate</span>
                <span className="text-2xl font-bold text-purple-600">{stats.jobStats.successRate}%</span>
              </div>
            </div>
          </div>

          {/* Top Categories */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6">Top Job Categories</h2>
            <div className="space-y-4">
              {stats.topCategories.map((category, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">{category.name}</span>
                    <span className="text-sm text-gray-600">{category.jobs.toLocaleString()} jobs</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-right mt-1">
                    <span className="text-xs text-gray-500">{category.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Indicators */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-6">Platform Health Indicators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-5xl mb-2">✓</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">System Status</h3>
              <p className="text-green-600 font-medium">All Systems Operational</p>
              <p className="text-sm text-gray-600 mt-2">99.9% Uptime</p>
            </div>

            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="text-5xl mb-2">⚡</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Response Time</h3>
              <p className="text-blue-600 font-medium">142ms Average</p>
              <p className="text-sm text-gray-600 mt-2">Excellent Performance</p>
            </div>

            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <div className="text-5xl mb-2">😊</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">User Satisfaction</h3>
              <p className="text-purple-600 font-medium">4.7/5.0 Rating</p>
              <p className="text-sm text-gray-600 mt-2">Based on 2.4k reviews</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AnalyticsPage;
