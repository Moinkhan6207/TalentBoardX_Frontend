// Mock authentication service
export const loginUser = async (email, password) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 700));

  // Determine role based on email
  let role = 'jobseeker';
  if (email.includes('admin')) {
    role = 'admin';
  } else if (email.includes('employer')) {
    role = 'employer';
  }

  // Mock validation
  if (password !== '123456') {
    throw new Error('Invalid credentials');
  }

  return {
    token: 'mock123token_' + Date.now(),
    user: {
      id: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email,
      role,
    },
  };
};

export const signupUser = async (userData) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 700));

  const { email, password, name, role = 'jobseeker' } = userData;

  return {
    token: 'mock123token_' + Date.now(),
    user: {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role,
    },
  };
};

export const logoutUser = async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { success: true };
};
