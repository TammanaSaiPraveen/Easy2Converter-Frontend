# Clerk Authentication Setup Guide

## 1. Environment Variables

Create a `.env.local` file in the frontend directory with:

```env
# Clerk Configuration
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here

# Your existing API configuration
VITE_API_BASE_URL=http://localhost:5001
```

## 2. Clerk Dashboard Setup

1. Go to [Clerk Dashboard](https://dashboard.clerk.com/)
2. Create a new application
3. Choose React framework
4. Copy your publishable key to `.env.local`

## 3. Google OAuth Setup

### In Google Cloud Console:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create/select a project
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Set application type to "Web application"
6. Add authorized redirect URIs:
   - `https://your-clerk-domain.clerk.accounts.dev/v1/oauth_callback/google`

### In Clerk Dashboard:
1. Go to "Authentication" → "Social Connections"
2. Click "Add connection" → "Google"
3. Enter your Google Client ID and Secret
4. Enable the connection

## 4. Implementation

The implementation files are already created:
- `src/contexts/ClerkAuthContext.jsx` - Clerk authentication context
- `src/components/ClerkAuthProvider.jsx` - Clerk provider wrapper
- `src/pages/ClerkLogin.jsx` - Login page with Google OAuth
- `src/pages/ClerkSignUp.jsx` - Sign up page with Google OAuth

## 5. Usage

Replace your existing auth system with Clerk:

1. Wrap your app with `ClerkAuthProvider`
2. Use `useClerkAuth()` hook for authentication
3. Use Clerk components for login/signup forms

## 6. Admin Integration

Clerk provides built-in user management and admin features:
- User roles and permissions
- Admin dashboard
- User management
- Security monitoring
