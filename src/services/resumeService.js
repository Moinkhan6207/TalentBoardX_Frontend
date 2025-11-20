// Mock resume feedback service

export const getResumeFeedback = async (resumeFile) => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    score: 78,
    strengths: [
      'Strong technical skills section',
      'Clear and concise work experience',
      'Good use of action verbs',
      'Quantified achievements',
    ],
    improvements: [
      'Add more specific metrics to achievements',
      'Include relevant certifications',
      'Optimize keywords for ATS systems',
      'Add a professional summary',
    ],
    keywords: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'AWS', 'Agile'],
    missingKeywords: ['TypeScript', 'Docker', 'CI/CD', 'Testing'],
  };
};

export const uploadResume = async (file) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  return {
    id: Date.now().toString(),
    filename: file.name,
    uploadDate: new Date().toISOString(),
    url: URL.createObjectURL(file),
  };
};
