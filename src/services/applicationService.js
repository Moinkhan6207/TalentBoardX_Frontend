// Mock application service for job applications

const mockApplications = [
  {
    id: '1',
    jobId: '1',
    jobTitle: 'Senior React Developer',
    company: 'Tech Corp',
    appliedDate: '2024-01-15',
    status: 'Under Review',
    location: 'Remote',
  },
  {
    id: '2',
    jobId: '2',
    jobTitle: 'Full Stack Engineer',
    company: 'StartupXYZ',
    appliedDate: '2024-01-10',
    status: 'Interview Scheduled',
    location: 'New York, NY',
  },
  {
    id: '3',
    jobId: '3',
    jobTitle: 'Frontend Developer',
    company: 'Design Studio',
    appliedDate: '2024-01-05',
    status: 'Rejected',
    location: 'San Francisco, CA',
  },
];

export const getMyApplications = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockApplications;
};

export const applyToJob = async (jobId, resumeData) => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  
  const newApplication = {
    id: Date.now().toString(),
    jobId,
    appliedDate: new Date().toISOString().split('T')[0],
    status: 'Submitted',
  };
  
  return newApplication;
};

export const withdrawApplication = async (applicationId) => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { success: true, message: 'Application withdrawn successfully' };
};
