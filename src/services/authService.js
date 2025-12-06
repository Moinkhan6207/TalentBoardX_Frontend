// Using Vite's import.meta.env for environment variables
const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

console.log('API Base URL:', API_URL); // For debugging

// Login user
export const loginUser = async (email, password) => {
  try {
    console.log('Sending login request to:', `${API_URL}/auth/login`);
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    console.log('Login response:', JSON.stringify(data, null, 2));

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    // Ensure the response has the expected structure
    if (!data.token) {
      console.error('No token in response:', data);
      throw new Error('No authentication token received');
    }

    // Ensure user data exists and has a role
    if (!data.user) {
      console.warn('No user data in response, creating default user object');
      data.user = { email, role: 'jobseeker' };
    } else if (!data.user.role) {
      console.warn('User data has no role, setting default role');
      data.user.role = 'jobseeker';
    }

    console.log('Returning from loginUser with:', {
      token: data.token,
      user: data.user,
      role: data.user.role
    });

    return {
      token: data.token,
      user: data.user,
      role: data.user.role // Explicitly include role
    };
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

// Register new user
export const signupUser = async (userData) => {
  try {
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed');
    }

    return {
      token: data.token,
      user: data.user,
    };
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

// Get current user using token
export const getCurrentUser = async (token) => {
  try {
    console.log('Fetching current user with token:', token ? 'token exists' : 'no token');
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    console.log('Current user response:', JSON.stringify(data, null, 2));

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch user');
    }

    // Ensure we have a user object with a role
    if (!data.user) {
      console.warn('No user data in response, creating default user');
      data.user = { role: 'jobseeker' };
    } else if (!data.user.role) {
      console.warn('User data has no role, setting default role');
      data.user.role = 'jobseeker';
    }

    console.log('Returning user with role:', data.user.role);
    return data.user;
  } catch (error) {
    console.error('Get current user error:', error);
    throw error;
  }
};

// Logout user
export const logoutUser = async () => {
  // In a real app, you might want to call a logout endpoint to invalidate the token
  return { success: true };
};
