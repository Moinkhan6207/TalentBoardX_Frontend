import { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import JobCard from '../../components/JobCard';
import SearchInput from '../../components/SearchInput';

// Mock data
const mockJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'Tech Corp',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120k - $150k',
    description: 'We are looking for an experienced React developer to join our growing team. You will work on cutting-edge projects using the latest technologies.',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS'],
    postedDate: '2 days ago',
  },
  {
    id: '2',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$100k - $130k',
    description: 'Join our innovative startup and help build products that matter. We need a versatile full-stack engineer.',
    skills: ['JavaScript', 'React', 'Python', 'PostgreSQL', 'Docker'],
    postedDate: '1 week ago',
  },
  {
    id: '3',
    title: 'Frontend Developer',
    company: 'Design Studio',
    location: 'San Francisco, CA',
    type: 'Contract',
    salary: '$90k - $110k',
    description: 'Looking for a creative frontend developer passionate about building beautiful user interfaces.',
    skills: ['React', 'CSS', 'JavaScript', 'Figma', 'Tailwind CSS'],
    postedDate: '3 days ago',
  },
  {
    id: '4',
    title: 'Backend Developer',
    company: 'Cloud Solutions Inc',
    location: 'Remote',
    type: 'Full-time',
    salary: '$110k - $140k',
    description: 'Build scalable backend systems for our cloud platform. Experience with microservices required.',
    skills: ['Node.js', 'MongoDB', 'Redis', 'Kubernetes', 'AWS'],
    postedDate: '5 days ago',
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'Enterprise Tech',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$115k - $145k',
    description: 'Manage and optimize our CI/CD pipeline and cloud infrastructure.',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Terraform'],
    postedDate: '1 day ago',
  },
  {
    id: '6',
    title: 'UI/UX Designer',
    company: 'Creative Agency',
    location: 'Los Angeles, CA',
    type: 'Full-time',
    salary: '$85k - $105k',
    description: 'Design intuitive and engaging user experiences for web and mobile applications.',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research'],
    postedDate: '4 days ago',
  },
];

const JobListPage = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('all');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setJobs(mockJobs);
      setFilteredJobs(mockJobs);
      setLoading(false);
    }, 800);
  }, []);

  const handleSearch = (query) => {
    const filtered = jobs.filter((job) =>
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.toLowerCase().includes(query.toLowerCase()) ||
      job.skills.some((skill) => skill.toLowerCase().includes(query.toLowerCase()))
    );
    setFilteredJobs(filtered);
  };

  const handleFilterByType = (type) => {
    setSelectedType(type);
    if (type === 'all') {
      setFilteredJobs(jobs);
    } else {
      const filtered = jobs.filter((job) => job.type === type);
      setFilteredJobs(filtered);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Find Your Dream Job</h1>
          <p className="text-gray-600">Browse through {jobs.length} available positions</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="mb-4">
            <SearchInput
              onSearch={handleSearch}
              placeholder="Search by title, company, or skills..."
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleFilterByType('all')}
              className={`px-4 py-2 rounded-lg transition ${
                selectedType === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Jobs
            </button>
            <button
              onClick={() => handleFilterByType('Full-time')}
              className={`px-4 py-2 rounded-lg transition ${
                selectedType === 'Full-time'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Full-time
            </button>
            <button
              onClick={() => handleFilterByType('Contract')}
              className={`px-4 py-2 rounded-lg transition ${
                selectedType === 'Contract'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Contract
            </button>
          </div>
        </div>

        {/* Jobs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                <div className="flex space-x-2">
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                  <div className="h-6 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} showApply={true} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs found matching your criteria</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default JobListPage;
