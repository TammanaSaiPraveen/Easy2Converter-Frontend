// API Configuration
const API_CONFIG = {
  // Backend server URL
  // Prefer same-origin in dev (with Vite proxy) unless an explicit API base is provided
  BASE_URL: (typeof window !== 'undefined' && window.__API_BASE__) || '',
  
  // API endpoints
  ENDPOINTS: {
    CONVERT: '/api/convert',
    HEALTH: '/health',
    TOOLS: '/api/convert/tools',
    DOWNLOAD: '/api/convert/download',
    VIEW: '/api/convert/view',
    FILE_INFO: '/api/convert/file-info',
    STATUS: '/api/convert/status',
    // Authentication endpoints
    AUTH: '/api/auth',
    REGISTER: '/api/auth/register',
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    PROFILE: '/api/auth/profile',
    CHANGE_PASSWORD: '/api/auth/change-password',
    FORGOT_PASSWORD: '/api/auth/forgot-password'
  }
}

// Export API_BASE for backward compatibility and authService
export const API_BASE = API_CONFIG.BASE_URL
export const setApiBase = (base) => { API_CONFIG.BASE_URL = base }
export const getApiBase = () => API_CONFIG.BASE_URL

// Helper function to build full API URLs
export const buildApiUrl = (endpoint, params = {}) => {
  let url = `${API_CONFIG.BASE_URL}${endpoint}`
  
  // Replace path parameters
  Object.keys(params).forEach(key => {
    url = url.replace(`:${key}`, params[key])
  })
  
  return url
}

// Export configuration
export default API_CONFIG 