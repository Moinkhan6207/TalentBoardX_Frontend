// Mock profile service

export const getProfile = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    name: 'John Doe',
    email: 'jobseeker@test.com',
    phone: '+1 234 567 8900',
    location: 'San Francisco, CA',
    title: 'Senior React Developer',
    bio: 'Passionate frontend developer with 5+ years of experience building scalable web applications.',
    skills: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    experience: [
      {
        id: '1',
        title: 'Senior Frontend Developer',
        company: 'Tech Corp',
        duration: '2021 - Present',
        description: 'Leading frontend development for enterprise applications',
      },
      {
        id: '2',
        title: 'Frontend Developer',
        company: 'StartupXYZ',
        duration: '2019 - 2021',
        description: 'Built responsive web applications using React and Redux',
      },
    ],
    education: [
      {
        id: '1',
        degree: 'Bachelor of Science in Computer Science',
        institution: 'University of California',
        year: '2019',
      },
    ],
  };
};

export const updateProfile = async (profileData) => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  
  return {
    success: true,
    message: 'Profile updated successfully',
    data: profileData,
  };
};
