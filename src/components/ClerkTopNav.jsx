import { Link } from 'react-router-dom'
import {
  ConverterDropdownMenu as Dropdown,
  ConverterDropdownMenuTrigger as DropdownTrigger,
  ConverterDropdownMenuContent as DropdownContent,
  ConverterDropdownMenuItem as DropdownItem,
  ConverterDropdownMenuLabel as DropdownLabel,
  ConverterDropdownMenuSeparator as DropdownSeparator,
  ConverterDropdownMenuSub as DropdownSub,
  ConverterDropdownMenuSubTrigger as DropdownSubTrigger,
  ConverterDropdownMenuSubContent as DropdownSubContent,
} from './ConverterDropdownMenu.jsx'
import { ChevronDown, Menu, X, User, LogOut, Settings, Shield } from 'lucide-react'
import { useState } from 'react'
import { useClerkAuth } from '../contexts/ClerkAuthContext.jsx'
import logo from '../assets/logo2.jpg'

export default function ClerkTopNav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { user, isAuthenticated, logout, isAdmin } = useClerkAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/95 backdrop-blur-md shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center py-4 group">
          <img src={logo} alt="Easy2Convert" className="h-10 w-auto object-contain sm:h-11 md:h-12 shrink-0" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          <Link className="text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200 relative group" to="/">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          
          {/* Quick Tools Dropdown */}
          <Dropdown>
            <DropdownTrigger className="inline-flex items-center gap-2 text-base font-semibold text-slate-700 hover:text-blue-600 focus:outline-none transition-colors duration-200 relative group">
              Quick Tools <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </DropdownTrigger>
            <DropdownContent className="w-80 max-h-96 overflow-y-auto p-6 bg-white border border-slate-200 shadow-xl rounded-2xl">
              <div className="space-y-4">
                <DropdownLabel className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 block sticky top-0 bg-white py-2">
                  Popular Conversions
                </DropdownLabel>
                
                {/* PDF Tools */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">PDF Tools</div>
                  <div className="grid grid-cols-2 gap-2">
                    <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                      <Link to="/t/merge-pdf" className="flex items-center gap-3 w-full">
                        <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                        </svg>
                        <span>Merge PDF</span>
                      </Link>
                    </DropdownItem>
                    <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                      <Link to="/t/split-pdf" className="flex items-center gap-3 w-full">
                        <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                        </svg>
                        <span>Split PDF</span>
                      </Link>
                    </DropdownItem>
                    <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                      <Link to="/t/compress-pdf" className="flex items-center gap-3 w-full">
                        <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                        </svg>
                        <span>Compress PDF</span>
                      </Link>
                    </DropdownItem>
                    <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                      <Link to="/t/pdf-to-word" className="flex items-center gap-3 w-full">
                        <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                        </svg>
                        <span>PDF to Word</span>
                      </Link>
                    </DropdownItem>
                  </div>
                </div>
              </div>
            </DropdownContent>
          </Dropdown>

          <Link className="text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200 relative group" to="/about">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link className="text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200 relative group" to="/contact">
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link className="text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200 relative group" to="/help">
            Help
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link className="text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200 relative group" to="/resources">
            Resources
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          {isAuthenticated ? (
            <Dropdown>
              <DropdownTrigger className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 rounded-lg hover:bg-slate-100 relative group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 flex items-center justify-center text-white text-sm font-semibold">
                  {user?.firstName?.charAt(0) || user?.name?.charAt(0) || 'U'}
                </div>
                <span>{user?.firstName || user?.name || 'User'}</span>
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </DropdownTrigger>
              <DropdownContent className="w-56 p-2 bg-white border border-slate-200 shadow-xl rounded-xl">
                <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                  <Link to="/profile" className="w-full text-black">
                    <User className="h-4 w-4 text-black" />
                    <span>Profile</span>
                  </Link>
                </DropdownItem>
                <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                  <Link to="/settings" className="w-full">
                    <Settings className="h-4 w-4 text-slate-600" />
                    <span>Settings</span>
                  </Link>
                </DropdownItem>
                {isAdmin && (
                  <>
                    <DropdownSeparator />
                    <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 transition-all duration-200">
                      <Link to="/admin" className="w-full">
                        <Shield className="h-4 w-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    </DropdownItem>
                  </>
                )}
                <DropdownSeparator />
                <DropdownItem 
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 transition-all duration-200"
                  onClick={() => logout()}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </DropdownItem>
              </DropdownContent>
            </Dropdown>
          ) : (
            <>
              <Link 
                className="px-6 py-2.5 text-sm font-medium text-sky-700 hover:text-sky-900 transition-colors duration-200 relative group" 
                to="/login"
              >
                Login
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-700 transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link 
                className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-sky-600 to-sky-500 rounded-full hover:from-sky-700 hover:to-sky-600 transition-all duration-200 hover:scale-105 shadow-md" 
                to="/register"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors duration-200"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-6 space-y-4">
            <Link 
              className="block py-2 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors duration-200 relative group" 
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            
            {/* Mobile Auth Section */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 flex items-center justify-center text-white text-sm font-semibold">
                      {user?.firstName?.charAt(0) || user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{user?.firstName || user?.name || 'User'}</p>
                      <p className="text-xs text-slate-600">{user?.email}</p>
                    </div>
                  </div>
                  <Link 
                    className="block w-full text-center py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 relative group" 
                    to="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Profile
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all duration-200 group-hover:w-full"></span>
                  </Link>
                  <Link 
                    className="block w-full text-center py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 relative group" 
                    to="/settings"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Settings
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                  </Link>
                  {isAdmin && (
                    <Link 
                      className="block w-full text-center py-2.5 text-sm font-medium text-red-600 hover:text-red-700 transition-colors duration-200 relative group" 
                      to="/admin"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Shield className="h-4 w-4 inline mr-2" />
                      Admin Dashboard
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-200 group-hover:w-full"></span>
                    </Link>
                  )}
                  <button 
                    className="block w-full text-center py-2.5 text-sm font-medium text-red-600 hover:text-red-700 transition-colors duration-200" 
                    onClick={() => {
                      logout()
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    className="block w-full text-center py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 relative group" 
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all duration-200 group-hover:w-full"></span>
                  </Link>
                  <Link 
                    className="block w-full text-center py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-200" 
                    to="/register"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
