import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { applyToJob } from '../../services/applicationService';

const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    // Mock API call
    setTimeout(() => {
      const mockJob = {
        id: id,
        title: 'Senior React Developer',
        company: 'Tech Corp',
        location: 'Remote',
        type: 'Full-time',
        salary: '$120k - $150k',
        postedDate: '2 days ago',
        description: `We are looking for an experienced React developer to join our growing team. 
        You will work on cutting-edge projects using the latest technologies and collaborate 
        with a talented team of engineers.`,
        responsibilities: [
          'Develop and maintain React-based web applications',
          'Collaborate with designers and backend developers',
          'Write clean, maintainable, and testable code',
          'Participate in code reviews and technical discussions',
          'Mentor junior developers',
        ],
        requirements: [
          '5+ years of experience with React',
          'Strong knowledge of JavaScript/TypeScript',
          'Experience with state management (Redux, Zustand)',
          'Familiarity with modern build tools',
          'Excellent communication skills',
        ],
        skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS'],
        benefits: [
          'Competitive salary and equity',
          'Health, dental, and vision insurance',
          'Flexible work schedule',
          'Remote work options',
          'Professional development budget',
        ],
      };
      setJob(mockJob);
      setLoading(false);
    }, 600);
  }, [id]);

  const handleApply = async () => {
    setApplying(true);
    try {
      await applyToJob(id);
      setApplied(true);
      setTimeout(() => {
        navigate('/my-applications');
      }, 1500);
    } catch (error) {
      console.error('Application failed:', error);
    } finally {
      setApplying(false);
    }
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
      
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/jobs')}
          className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Jobs
        </button>

        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{job.title}</h1>
              <p className="text-xl text-indigo-600 font-medium mb-4">{job.company}</p>
              <div className="flex flex-wrap items-center gap-4 text-gray-600">
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {job.location}
                </span>
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {job.type}
                </span>
                <span className="text-green-600 font-semibold">{job.salary}</span>
              </div>
            </div>
            <button
              onClick={handleApply}
              disabled={applying || applied}
              className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50 font-medium"
            >
              {applied ? 'Applied ✓' : applying ? 'Applying...' : 'Apply Now'}
            </button>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-2xl font-semibold mb-4">Job Description</h2>
            <p className="text-gray-700 mb-6 whitespace-pre-line">{job.description}</p>

            <h2 className="text-2xl font-semibold mb-4">Responsibilities</h2>
            <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
              {job.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="text-2xl font-semibold mb-4">Requirements</h2>
            <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
              {job.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2 className="text-2xl font-semibold mb-4">Required Skills</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>

            <h2 className="text-2xl font-semibold mb-4">Benefits</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {job.benefits.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default JobDetailsPage;
