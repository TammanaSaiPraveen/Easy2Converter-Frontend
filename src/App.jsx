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
import { AuthProvider } from './contexts/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminRoute from './components/AdminRoute.jsx'

const queryClient = new QueryClient()

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<TooltipProvider>
				<Toaster />
				<Sonner />
				<BrowserRouter>
					<AuthProvider>
						<AppChrome>
							<Routes>
									<Route path="/" element={<Index />} />
									<Route path="/t/:slug" element={<ToolPage />} />
									{/* Redirect deprecated clerk login route to normal login */}
									<Route path="/clerk-login" element={<Navigate to="/login" replace />} />
									{/* Redirect deprecated clerk signup route to normal register */}
									<Route path="/clerk-signup" element={<Navigate to="/register" replace />} />
									<Route path="/login" element={<ProtectedRoute requireAuth={false}><Login /></ProtectedRoute>} />
									<Route path="/register" element={<ProtectedRoute requireAuth={false}><Register /></ProtectedRoute>} />
									<Route path="/forgot-password" element={<ProtectedRoute requireAuth={false}><ForgotPassword /></ProtectedRoute>} />
									<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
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
									<Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
									<Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
									{/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
									<Route path="*" element={<NotFound />} />
								</Routes>
						</AppChrome>
					</AuthProvider>
				</BrowserRouter>
			</TooltipProvider>
		</QueryClientProvider>
	)
}
export default App

// Layout wrapper that hides TopNav/Footer on login-related pages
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
