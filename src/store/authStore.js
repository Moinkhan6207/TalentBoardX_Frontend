import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { loginUser, signupUser, getCurrentUser, logoutUser } from '../services/authService';

const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      role: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login action
      login: async (email, password) => {
        console.log('Login initiated for:', email);
        set({ isLoading: true, error: null });
        
        try {
          console.log('Calling loginUser service...');
          const response = await loginUser(email, password);
          console.log('Login response received:', response);
          
          if (!response || !response.token) {
            throw new Error('Invalid response from server');
          }
          
          const { token, user } = response;
          
          if (!user) {
            throw new Error('User data not found in response');
          }
          
          console.log('Setting auth state with user:', user);
          
          // Ensure user object has a role
          if (!user.role) {
            console.warn('User object does not have a role property:', user);
            user.role = 'jobseeker'; // Default role if not provided
          }
          
          const authState = {
            token,
            user,
            role: user.role, // This will now always have a value
            isAuthenticated: true,
            isLoading: false,
            error: null
          };
          
          console.log('Setting auth state with role:', authState.role);
          
          console.log('Updating auth store with:', authState);
          set(authState);
          
          // Return the complete auth state for debugging
          return { 
            success: true, 
            user,
            role: user.role,
            token
          };
        } catch (error) {
          const errorMessage = error.message || 'Login failed';
          console.error('Login error:', errorMessage);
          set({ 
            error: errorMessage,
            isLoading: false 
          });
          throw new Error(errorMessage);
        }
      },

      // Signup action
      signup: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const { token, user } = await signupUser(userData);
          set({
            token,
            user,
            role: user?.role || null,
            isAuthenticated: true,
            isLoading: false,
          });
          return { success: true };
        } catch (error) {
          set({ 
            error: error.message || 'Registration failed',
            isLoading: false 
          });
          throw error;
        }
      },

      // Logout action
      logout: async () => {
        try {
          await logoutUser();
          set({
            token: null,
            user: null,
            role: null,
            isAuthenticated: false,
            isLoading: false,
            error: null
          });
        } catch (error) {
          console.error('Logout error:', error);
          set({ error: 'Failed to logout' });
        }
      },

      // Check if user is authenticated
      checkAuth: async () => {
        const { token } = get();
        console.log('Checking auth, token exists:', !!token);
        
        if (!token) {
          console.log('No token found, user is not authenticated');
          set({ isAuthenticated: false, user: null, role: null });
          return false;
        }

        try {
          console.log('Fetching current user...');
          const user = await getCurrentUser(token);
          console.log('Current user fetched:', user);
          
          if (!user) {
            throw new Error('No user data received');
          }
          
          // Ensure user object has a role
          if (!user.role) {
            console.warn('User object from checkAuth does not have a role property:', user);
            user.role = 'jobseeker'; // Default role if not provided
          }
          
          const authState = {
            user,
            role: user.role, // This will now always have a value
            isAuthenticated: true,
            isLoading: false,
            error: null
          };
          
          console.log('Setting auth state from checkAuth with role:', authState.role);
          
          console.log('Updating auth state:', authState);
          set(authState);
          return true;
          
        } catch (error) {
          console.error('Auth check failed:', error);
          set({ 
            token: null, 
            user: null, 
            role: null, 
            isAuthenticated: false, 
            error: error.message,
            isLoading: false
          });
          return false;
        }
      },

      // Update user profile
      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData },
          role: userData.role || state.role,
        }));
      },

      // Clear any errors
      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      // Only persist these fields
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;
