import { API_BASE } from '../config/api';

// Cookie utility functions
const setCookie = (name, value, days = 30) => {
  const expires = new Date();
  expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
  const domain = window.location.hostname === 'localhost' ? ';domain=localhost' : '';
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax${domain}`;
};

const getCookie = (name) => {
  const nameEQ = name + "=";
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
};

const deleteCookie = (name) => {
  const domain = window.location.hostname === 'localhost' ? ';domain=localhost' : '';
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;${domain}`;
};

class AuthService {
  constructor() {
    this.baseURL = `${API_BASE}/api/auth`;
    // Initialize from cookies; fall back to localStorage if cookies are unavailable
    const cookieAccess = getCookie('accessToken');
    const cookieRefresh = getCookie('refreshToken');
    const cookieUser = getCookie('user');

    const lsAccess = typeof localStorage !== 'undefined' ? localStorage.getItem('accessToken') : null;
    const lsRefresh = typeof localStorage !== 'undefined' ? localStorage.getItem('refreshToken') : null;
    const lsUser = typeof localStorage !== 'undefined' ? localStorage.getItem('user') : null;

    this.accessToken = cookieAccess || lsAccess || null;
    this.refreshToken = cookieRefresh || lsRefresh || null;
    this.user = null;
    try {
      this.user = JSON.parse(cookieUser || lsUser || 'null');
    } catch (_) {
      this.user = null;
    }
  }

  // Set tokens and user data in cookies
  setAuthData(accessToken, refreshToken, user) {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.user = user;
    
    // Store in cookies for persistence
    setCookie('accessToken', accessToken, 30); // 30 days
    setCookie('refreshToken', refreshToken, 30);
    setCookie('user', JSON.stringify(user), 30);
    
    // Also keep in localStorage for immediate access (fallback)
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify(user));
  }

  // Clear auth data from both cookies and localStorage
  clearAuthData() {
    this.accessToken = null;
    this.refreshToken = null;
    this.user = null;
    
    // Clear cookies
    deleteCookie('accessToken');
    deleteCookie('refreshToken');
    deleteCookie('user');
    
    // Clear localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  // Get current user
  getCurrentUser() {
    return this.user;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!this.accessToken && !!this.user;
  }

  // Expose refresh token presence
  hasValidRefreshToken() {
    return !!this.refreshToken;
  }

  // Get access token
  getAccessToken() {
    return this.accessToken;
  }

  // Get refresh token
  getRefreshToken() {
    return this.refreshToken;
  }

  // Make authenticated request with automatic token refresh
  async makeAuthenticatedRequest(url, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Only attach Authorization header if we have a token in memory
    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include' // rely on httpOnly cookies too
      });

      if (response.status === 401 && this.refreshToken) {
        // Try to refresh once
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          if (this.accessToken) headers.Authorization = `Bearer ${this.accessToken}`;
          const retryResponse = await fetch(url, {
            ...options,
            headers,
            credentials: 'include'
          });
          if (retryResponse.status === 401) {
            this.clearAuthData();
            throw new Error('Authentication failed after token refresh');
          }
          return retryResponse;
        } else {
          this.clearAuthData();
          throw new Error('Token refresh failed');
        }
      }

      return response;
    } catch (error) {
      console.error('Authenticated request failed:', error);
      throw error;
    }
  }

  // Register new user
  async register(userData) {
    try {
      const response = await fetch(`${this.baseURL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
        credentials: 'include', // Include cookies in requests
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      // Set auth data on successful registration
      this.setAuthData(data.accessToken, data.refreshToken, data.user);
      
      return data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  // Login user
  async login(credentials) {
    try {
      const response = await fetch(`${this.baseURL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
        credentials: 'include', // Include cookies in requests
      });
      // Always parse JSON safely to avoid 'Unexpected end of JSON input'
      let text = ''
      try { text = await response.text() } catch (_) {}
      let data = {}
      try { data = text ? JSON.parse(text) : {} } catch (_) { data = {} }

      if (!response.ok) {
        throw new Error(data.error || `Login failed (${response.status})`);
      }

      // If security challenge required, bubble up mode with tempToken and question
      if (data?.mode === 'security_question' && data.tempToken) {
        return data; // caller will handle secondary step
      }

      // Set auth data on successful login
      this.setAuthData(data.accessToken, data.refreshToken, data.user);
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  // Verify login security question
  async verifyLoginSecurity(tempToken, answer) {
    const res = await fetch(`${this.baseURL}/login/verify-security`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tempToken, answer }),
      credentials: 'include' // Include cookies in requests
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Verification failed');
    this.setAuthData(data.accessToken, data.refreshToken, data.user);
    return data;
  }

  // Logout user
  async logout() {
    try {
      if (this.accessToken) {
        await this.makeAuthenticatedRequest(`${this.baseURL}/logout`, {
          method: 'POST',
          body: JSON.stringify({ refreshToken: this.refreshToken }),
        });
      }
      
      // Clear auth data regardless of server response
      this.clearAuthData();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearAuthData();
    }
  }

  // Refresh access token
  async refreshAccessToken() {
    try {
      if (!this.refreshToken) {
        return false;
      }

      const response = await fetch(`${this.baseURL}/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken: this.refreshToken }),
        credentials: 'include', // Include cookies in requests
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Token refresh failed');
      }

      // Update tokens
      this.setAuthData(data.accessToken, data.refreshToken, this.user);
      return true;
    } catch (error) {
      console.error('Token refresh error:', error);
      this.clearAuthData();
      return false;
    }
  }

  // Get user profile
  async getProfile() {
    try {
      const response = await this.makeAuthenticatedRequest(`${this.baseURL}/profile`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      const data = await response.json();
      this.user = data.user;
      localStorage.setItem('user', JSON.stringify(data.user));
      // keep cookie in sync for any parts that rely on it
      setCookie('user', JSON.stringify(data.user), 30);
      
      return data;
    } catch (error) {
      console.error('Profile fetch error:', error);
      throw error;
    }
  }

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await this.makeAuthenticatedRequest(`${this.baseURL}/profile`, {
        method: 'PUT',
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Profile update failed');
      }

      // Update local user data
      this.user = { ...this.user, ...data.user };
      localStorage.setItem('user', JSON.stringify(this.user));
      setCookie('user', JSON.stringify(this.user), 30);
      
      return data;
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  }

  // Change password
  async changePassword(currentPassword, newPassword) {
    try {
      const response = await this.makeAuthenticatedRequest(`${this.baseURL}/change-password`, {
        method: 'PUT',
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Password change failed');
      }

      return data;
    } catch (error) {
      console.error('Password change error:', error);
      throw error;
    }
  }

  // Forgot password
  async forgotPassword(email) {
    try {
      const response = await fetch(`${this.baseURL}/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
        credentials: 'include', // Include cookies in requests
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Password reset request failed');
      }

      return data;
    } catch (error) {
      console.error('Forgot password error:', error);
      throw error;
    }
  }

  // Health check
  async healthCheck() {
    try {
      const response = await fetch(`${this.baseURL}/health`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Health check error:', error);
      throw error;
    }
  }

  // OTP: send
  async sendOtp(email) {
    const res = await fetch(`${this.baseURL}/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      credentials: 'include',
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to send OTP');
    return data;
  }

  // OTP: verify
  async verifyOtp(email, otp, otpToken) {
    const res = await fetch(`${this.baseURL}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp, otpToken }),
      credentials: 'include',
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to verify OTP');
    return data;
  }

  // Start Google OAuth flow: get URL from backend and redirect
  async startGoogleLogin() {
    const res = await fetch(`${this.baseURL}/google/url`, { credentials: 'include' });
    const data = await res.json();
    if (!res.ok || !data.url) {
      throw new Error(data.error || 'Failed to start Google login');
    }
    window.location.href = data.url;
  }
}

// Create singleton instance
const authService = new AuthService();

export default authService;
