import { createContext, useContext } from 'react';
import { useUser, useAuth, useClerk } from '@clerk/clerk-react';

const ClerkAuthContext = createContext();

export const useClerkAuth = () => {
  const context = useContext(ClerkAuthContext);
  if (!context) {
    throw new Error('useClerkAuth must be used within a ClerkAuthProvider');
  }
  return context;
};

export const ClerkAuthProvider = ({ children }) => {
  const { user, isLoaded: userLoaded } = useUser();
  const { isSignedIn, isLoaded: authLoaded } = useAuth();
  const clerk = useClerk();

  // Check if user is admin
  const isAdmin = user?.publicMetadata?.role === 'admin' || 
                  user?.organizationMemberships?.some(membership => 
                    membership.role === 'admin' || 
                    membership.role === 'org:admin'
                  );

  // Check if user has specific role
  const hasRole = (role) => {
    if (role === 'admin') return isAdmin;
    return user?.publicMetadata?.role === role;
  };

  // Check if user has specific permission
  const hasPermission = (permission) => {
    return user?.publicMetadata?.permissions?.includes(permission) || false;
  };

  // Login function
  const login = async (email, password) => {
    try {
      await clerk.client.signIn.create({
        identifier: email,
        password: password,
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.errors?.[0]?.message || 'Login failed' };
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      await clerk.client.signUp.create({
        emailAddress: userData.email,
        password: userData.password,
        firstName: userData.firstName,
        lastName: userData.lastName,
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.errors?.[0]?.message || 'Registration failed' };
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await clerk.signOut();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Logout failed' };
    }
  };

  // Update profile function
  const updateProfile = async (profileData) => {
    try {
      await user.update({
        firstName: profileData.firstName,
        lastName: profileData.lastName,
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.errors?.[0]?.message || 'Profile update failed' };
    }
  };

  // Change password function
  const changePassword = async (currentPassword, newPassword) => {
    try {
      await user.updatePassword({
        currentPassword,
        newPassword,
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.errors?.[0]?.message || 'Password change failed' };
    }
  };

  const value = {
    // User data
    user: user ? {
      id: user.id,
      email: user.primaryEmailAddress?.emailAddress,
      firstName: user.firstName,
      lastName: user.lastName,
      name: user.fullName,
      imageUrl: user.imageUrl,
      createdAt: user.createdAt,
      role: user.publicMetadata?.role || 'user',
      isAdmin,
    } : null,
    
    // Auth state
    isAuthenticated: isSignedIn,
    isLoading: !userLoaded || !authLoaded,
    
    // Auth functions
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    
    // Role and permission functions
    hasRole,
    hasPermission,
    
    // Clerk instance for advanced usage
    clerk,
  };

  return (
    <ClerkAuthContext.Provider value={value}>
      {children}
    </ClerkAuthContext.Provider>
  );
};
