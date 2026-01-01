import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
    
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const response = await authAPI.getProfile();
          setUser(response.data.user);
        } catch (error) {
          console.error('Auth initialization failed:', error);
          localStorage.removeItem('token');
          setToken(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      
      // Handle different error scenarios
      if (!error.response) {
        // Network error - server is down or no internet
        return {
          success: false,
          message: 'Unable to connect to server. Please check your internet connection.'
        };
      }

      const status = error.response.status;
      const responseData = error.response?.data;
      
      // Get error message - handle both formats
      let errorMessage = responseData?.message;
      
      // If there's an errors array (validation errors), get the first one
      if (!errorMessage && responseData?.errors && Array.isArray(responseData.errors)) {
        errorMessage = responseData.errors[0]?.msg || responseData.errors[0]?.message;
      }

      switch (status) {
        case 400:
          // Bad request - validation errors
          return {
            success: false,
            message: errorMessage || 'Invalid email or password format.'
          };
        
        case 401:
          // Unauthorized - wrong credentials
          return {
            success: false,
            message: errorMessage || 'Invalid email or password. Please check your credentials and try again.'
          };
        
        case 404:
          // User not found
          return {
            success: false,
            message: errorMessage || 'No account found with this email. Please register first.'
          };
        
        case 429:
          // Too many requests
          return {
            success: false,
            message: errorMessage || 'Too many login attempts. Please try again later.'
          };
        
        case 500:
        case 502:
        case 503:
          // Server errors
          return {
            success: false,
            message: errorMessage || 'Server error. Please try again later.'
          };
        
        default:
          return {
            success: false,
            message: errorMessage || 'Login failed. Please try again.'
          };
      }
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      
      // Handle different error scenarios
      if (!error.response) {
        // Network error
        return {
          success: false,
          message: 'Unable to connect to server. Please check your internet connection.'
        };
      }

      const status = error.response.status;
      const responseData = error.response?.data;
      
      // Get error message - handle both formats
      let errorMessage = responseData?.message;
      
      // If there's an errors array (validation errors), get the first one
      if (!errorMessage && responseData?.errors && Array.isArray(responseData.errors)) {
        errorMessage = responseData.errors[0]?.msg || responseData.errors[0]?.message;
      }

      switch (status) {
        case 400:
          // Validation errors
          return {
            success: false,
            message: errorMessage || 'Invalid registration details. Please check your information.'
          };
        
        case 409:
          // Conflict - user already exists
          return {
            success: false,
            message: errorMessage || 'An account with this email already exists. Please login instead.'
          };
        
        case 422:
          // Unprocessable entity - validation failed
          return {
            success: false,
            message: errorMessage || 'Please check your registration details.'
          };
        
        case 429:
          // Too many requests
          return {
            success: false,
            message: errorMessage || 'Too many registration attempts. Please try again later.'
          };
        
        case 500:
        case 502:
        case 503:
          // Server errors
          return {
            success: false,
            message: errorMessage || 'Server error. Please try again later.'
          };
        
        default:
          return {
            success: false,
            message: errorMessage || 'Registration failed. Please try again.'
          };
      }
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
  };

  const value = {
    user,
    token,
    loading,
    theme,
    login,
    register,
    logout,
    updateUser,
    changeTheme,
    isAuthenticated: !!token
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};