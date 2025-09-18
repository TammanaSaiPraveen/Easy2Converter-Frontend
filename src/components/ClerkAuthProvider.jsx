import { ClerkProvider } from '@clerk/clerk-react';
import { ClerkAuthProvider } from '../contexts/ClerkAuthContext';

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!clerkPubKey) {
  throw new Error('Missing Clerk Publishable Key. Please add VITE_CLERK_PUBLISHABLE_KEY to your .env.local file');
}

export const ClerkAppProvider = ({ children }) => {
  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <ClerkAuthProvider>
        {children}
      </ClerkAuthProvider>
    </ClerkProvider>
  );
};
