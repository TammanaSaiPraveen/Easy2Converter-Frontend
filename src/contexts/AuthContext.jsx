import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Token refresh interval
  const [refreshInterval, setRefreshInterval] = useState(null);

  // Initialize authentication state
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setIsLoading(true);
        
        // Check if user is already authenticated
        if (authService.isAuthenticated()) {
          const currentUser = authService.getCurrentUser();
          setUser(currentUser);
          setIsAuthenticated(true);
          
          // Verify token is still valid by fetching profile
          try {
            await authService.getProfile();
            // Start token refresh interval if authentication is successful
            startTokenRefreshInterval();
          } catch (error) {
            console.log('Token validation failed, attempting refresh...');
            // Try to refresh the token
            try {
              const refreshed = await authService.refreshAccessToken();
              if (refreshed) {
                // Token refreshed successfully, get updated user data
                const response = await authService.getProfile();
                setUser(response.user);
                setIsAuthenticated(true);
                // Start token refresh interval
                startTokenRefreshInterval();
              } else {
                // Refresh failed, clear auth data
                authService.clearAuthData();
                setUser(null);
                setIsAuthenticated(false);
              }
            } catch (refreshError) {
              console.error('Token refresh failed:', refreshError);
              authService.clearAuthData();
              setUser(null);
              setIsAuthenticated(false);
            }
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Cleanup effect to clear refresh interval on unmount
  useEffect(() => {
    return () => {
      if (refreshInterval) {
        clearInterval(refreshInterval);
      }
    };
  }, [refreshInterval]);

  // Handle page visibility changes to refresh token when user returns
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (!document.hidden && isAuthenticated && authService.isAuthenticated()) {
        try {
          // Check if token needs refresh when page becomes visible
          await authService.getProfile();
        } catch (error) {
          console.log('Token validation failed on page visibility change, attempting refresh...');
          try {
            const refreshed = await authService.refreshAccessToken();
            if (!refreshed) {
              // Clear auth data and redirect to login
              authService.clearAuthData();
              setUser(null);
              setIsAuthenticated(false);
              navigate('/login');
            }
          } catch (refreshError) {
            console.error('Token refresh failed on page visibility change:', refreshError);
            // Clear auth data and redirect to login
            authService.clearAuthData();
            setUser(null);
            setIsAuthenticated(false);
            navigate('/login');
          }
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isAuthenticated, navigate]);

  // Start token refresh interval
  const startTokenRefreshInterval = useCallback(() => {
    // Clear existing interval
    if (refreshInterval) {
      clearInterval(refreshInterval);
    }
    
    // Set up new interval to refresh token every 10 minutes (before 15-minute expiry)
    const interval = setInterval(async () => {
      try {
        if (authService.isAuthenticated() && authService.hasValidRefreshToken()) {
          await authService.refreshAccessToken();
          console.log('Token refreshed automatically');
        }
      } catch (error) {
        console.error('Automatic token refresh failed:', error);
        // If refresh fails, clear auth data and redirect
        authService.clearAuthData();
        setUser(null);
        setIsAuthenticated(false);
        navigate('/login');
      }
    }, 10 * 60 * 1000); // 10 minutes
    
    setRefreshInterval(interval);
  }, [refreshInterval, navigate]);

  // Stop token refresh interval
  const stopTokenRefreshInterval = useCallback(() => {
    if (refreshInterval) {
      clearInterval(refreshInterval);
      setRefreshInterval(null);
    }
  }, [refreshInterval]);

  // Login function
  const login = useCallback(async (credentials) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await authService.login(credentials);
      setUser(response.user);
      setIsAuthenticated(true);
      
      // Start token refresh interval
      startTokenRefreshInterval();
      
      // Redirect to home page or intended destination
      navigate('/');
      
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [navigate, startTokenRefreshInterval]);

  // Register function
  const register = useCallback(async (userData) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await authService.register(userData);
      setUser(response.user);
      setIsAuthenticated(true);
      
      // Start token refresh interval
      startTokenRefreshInterval();
      
      // Redirect to home page
      navigate('/');
      
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [navigate, startTokenRefreshInterval]);

  // Logout function
  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Stop token refresh interval
      stopTokenRefreshInterval();
      
      await authService.logout();
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
      
      // Redirect to login page
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, clear local state
      setUser(null);
      setIsAuthenticated(false);
      navigate('/login');
    } finally {
      setIsLoading(false);
    }
  }, [navigate, stopTokenRefreshInterval]);

  // Update user profile
  const updateProfile = useCallback(async (profileData) => {
    try {
      setError(null);
      const response = await authService.updateProfile(profileData);
      setUser(response.user);
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }, []);

  // Change password
  const changePassword = useCallback(async (currentPassword, newPassword) => {
    try {
      setError(null);
      const response = await authService.changePassword(currentPassword, newPassword);
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }, []);

  // Forgot password
  const forgotPassword = useCallback(async (email) => {
    try {
      setError(null);
      const response = await authService.forgotPassword(email);
      return response;
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Refresh user data
  const refreshUser = useCallback(async () => {
    try {
      if (isAuthenticated) {
        const response = await authService.getProfile();
        setUser(response.user);
      }
    } catch (error) {
      console.error('Failed to refresh user data:', error);
      // If refresh fails, user might be logged out
      if (error.message.includes('401') || error.message.includes('403')) {
        authService.clearAuthData();
        setUser(null);
        setIsAuthenticated(false);
        navigate('/login');
      }
    }
  }, [isAuthenticated, navigate]);

  // Check if user has specific role
  const hasRole = useCallback((role) => {
    return user?.role === role;
  }, [user]);

  // Check if user has specific permission (for future use)
  const hasPermission = useCallback((permission) => {
    return user?.permissions?.includes(permission) || false;
  }, [user]);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    forgotPassword,
    clearError,
    refreshUser,
    hasRole,
    hasPermission,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
