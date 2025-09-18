import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { ConverterTooltipProvider as TooltipProvider } from './components/ConverterTooltip.jsx'
import { ConverterToaster as Sonner } from './components/ConverterToaster.jsx'
import Toaster from './components/Toaster.jsx'
import TopNav from './components/TopNav.jsx'
import Footer from './components/Footer.jsx'
import Index from './pages/Index.jsx'
import ToolPage from './pages/ToolPage.jsx'
import TestConnection from './pages/TestConnection.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Profile from './pages/Profile.jsx'
import AboutUs from './pages/AboutUs.jsx'
import ContactUs from './pages/ContactUs.jsx'
import HelpCenter from './pages/HelpCenter.jsx'
import FAQ from './pages/FAQ.jsx'
import SystemStatus from './pages/SystemStatus.jsx'
import Tutorials from './pages/Tutorials.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetail from './pages/BlogDetail.jsx'
import ApiDocs from './pages/ApiDocs.jsx'
import Pricing from './pages/Pricing.jsx'
import Payment from './pages/Payment.jsx'
import Settings from './pages/Settings.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import ClerkLogin from './pages/ClerkLogin.jsx'
import ClerkSignUp from './pages/ClerkSignUp.jsx'
import { ClerkAppProvider } from './components/ClerkAuthProvider.jsx'
import { useClerkAuth } from './contexts/ClerkAuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminRoute from './components/AdminRoute.jsx'

const queryClient = new QueryClient()

// Clerk Protected Route Component
const ClerkProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useClerkAuth();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Clerk Admin Route Component
const ClerkAdminRoute = ({ children }) => {
  const { isAuthenticated, isLoading, isAdmin } = useClerkAuth();
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
            <Shield className="h-10 w-10 text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Access Denied</h1>
          <p className="text-slate-600 mb-6">
            You need administrator privileges to access this page. 
            Contact your system administrator if you believe this is an error.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ClerkAppProvider>
            <AppChrome>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/t/:slug" element={<ToolPage />} />
                
                {/* Deprecated clerk-login: redirect to /login */}
                <Route path="/clerk-login" element={<Navigate to="/login" replace />} />
                <Route path="/clerk-signup" element={<Navigate to="/register" replace />} />
                
                {/* Legacy Authentication Routes (keep for backward compatibility) */}
                <Route path="/login" element={<ProtectedRoute requireAuth={false}><Login /></ProtectedRoute>} />
                <Route path="/register" element={<ProtectedRoute requireAuth={false}><Register /></ProtectedRoute>} />
                <Route path="/forgot-password" element={<ProtectedRoute requireAuth={false}><ForgotPassword /></ProtectedRoute>} />
                
                {/* Protected Routes with Clerk */}
                <Route path="/profile" element={<ClerkProtectedRoute><Profile /></ClerkProtectedRoute>} />
                <Route path="/settings" element={<ClerkProtectedRoute><Settings /></ClerkProtectedRoute>} />
                <Route path="/admin" element={<ClerkAdminRoute><AdminDashboard /></ClerkAdminRoute>} />
                
                {/* Public Routes */}
                <Route path="/test-connection" element={<TestConnection />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/help" element={<HelpCenter />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/status" element={<SystemStatus />} />
                <Route path="/tutorials" element={<Tutorials />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogDetail />} />
                <Route path="/api" element={<ApiDocs />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/pay" element={<Payment />} />
                
                {/* Catch-all route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AppChrome>
          </ClerkAppProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App

// Layout chrome that hides TopNav/Footer on login page
function AppChrome({ children }) {
  const location = useLocation()
  const hideChromePaths = ['/login', '/register']
  const hideChrome = hideChromePaths.includes(location.pathname)

  return (
    <div className="flex flex-col min-h-screen">
      {!hideChrome && <TopNav />}
      <main className="flex-1">
        {children}
      </main>
      {!hideChrome && <Footer />}
    </div>
  )
}
