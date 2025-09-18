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
import logo from '../assets/logo2.jpg'
import { useAuth } from '../contexts/AuthContext.jsx'

export default function TopNav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { isAuthenticated, user, logout, hasRole } = useAuth()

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
                <div className="grid grid-cols-2 gap-3">
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/t/word-to-pdf" className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-xs">W</span>
                        </div>
                      <span className="font-medium text-sm">Word to PDF</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/t/pdf-to-word" className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-xs">PDF</span>
                        </div>
                      <span className="font-medium text-sm">PDF to Word</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/t/jpg-to-pdf" className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center">
                        <span className="text-yellow-600 font-bold text-xs">JPG</span>
                        </div>
                      <span className="font-medium text-sm">JPG to PDF</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/t/merge-pdf" className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M8 4a1 1 0 011 1v1.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4.72a1 1 0 01-.97-.757l-.712-2.83a1 1 0 01.242-1.023A2 2 0 015.878 3H8z"/>
                          </svg>
                        </div>
                      <span className="font-medium text-sm">Merge PDF</span>
                      </Link>
                    </DropdownItem>
                  </div>
                  
                <DropdownSeparator className="my-4" />
                
                <div className="grid grid-cols-2 gap-3">
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/t/compress-pdf" className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0-8a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                          </svg>
                        </div>
                      <span className="font-medium text-sm">Compress PDF</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/t/edit-pdf" className="flex items-center gap-3 w-full">
                      <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                        <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/>
                          </svg>
                        </div>
                      <span className="font-medium text-sm">Edit PDF</span>
                      </Link>
                    </DropdownItem>
                  </div>
                </div>
            </DropdownContent>
          </Dropdown>




          {/* Company & Support Links */}
          <div className="flex items-center gap-6">
            <Link className="text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200 relative group" to="/about">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                      </Link>
            <Link className="text-base font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200 relative group" to="/contact">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                      </Link>
            
            {/* Help & Support Dropdown */}
            <Dropdown>
              <DropdownTrigger className="inline-flex items-center gap-2 text-base font-semibold text-slate-700 hover:text-blue-600 focus:outline-none transition-colors duration-200 relative group">
                Help <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </DropdownTrigger>
              <DropdownContent className="w-64 p-4 bg-white border border-slate-200 shadow-xl rounded-xl">
                  <div className="space-y-3">
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/help" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
                          </svg>
                      <span>Help Center</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/faq" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
                          </svg>
                      <span>FAQ</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/contact" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                          </svg>
                      <span>Contact Support</span>
                      </Link>
                    </DropdownItem>
                  <DropdownSeparator />
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/status" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                          </svg>
                      <span>System Status</span>
                      </Link>
                    </DropdownItem>
                  </div>
              </DropdownContent>
            </Dropdown>

            {/* Resources Dropdown */}
            <Dropdown>
              <DropdownTrigger className="inline-flex items-center gap-2 text-base font-semibold text-slate-700 hover:text-blue-600 focus:outline-none transition-colors duration-200 relative group">
                Resources <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </DropdownTrigger>
              <DropdownContent className="w-64 p-4 bg-white border border-slate-200 shadow-xl rounded-xl">
                  <div className="space-y-3">
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/blog" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"/>
                          </svg>
                      <span>Blog & Tips</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/tutorials" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17a1 1 0 00-.356.257l-1.714 4a1 1 0 00.356.257l7 3a1 1 0 001.788 0l7-3a1 1 0 00.356-.257l1.714-4a1 1 0 00-.356-.257L13.928 9.83a1 1 0 11.788-1.838l4-1.714a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" clipRule="evenodd"/>
                          </svg>
                      <span>Tutorials</span>
                      </Link>
                    </DropdownItem>
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/api" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
                          </svg>
                      <span>API Documentation</span>
                      </Link>
                    </DropdownItem>
                  <DropdownSeparator />
                  <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <Link to="/pricing" className="flex items-center gap-3 w-full">
                      <svg className="w-4 h-4 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.348.216.779.491 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092c.938-.177 1.791-.604 2.353-1.253a1 1 0 10-1.51-1.31c-.163.187-.452.377-.843.504v-1.941c.897-.171 1.328-.446 1.676-.662C13.398 13.235 14 12.46 14 11.5c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 6.092V5z" clipRule="evenodd"/>
                          </svg>
                      <span>Pricing</span>
                      </Link>
                    </DropdownItem>
              </div>
            </DropdownContent>
          </Dropdown>
          </div>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden lg:flex items-center gap-4">

          {isAuthenticated ? (
            <Dropdown>
              <DropdownTrigger className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors duration-200 rounded-lg hover:bg-slate-100 relative group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 flex items-center justify-center text-white text-sm font-semibold">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <span>{user?.name || 'User'}</span>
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
                {(hasRole('admin') || user?.role === 'admin') && (
                  <>
                    <DropdownSeparator />
                    <DropdownItem asChild className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 text-black transition-all duration-200">
                      <Link to="/admin" className="w-full">
                        <Shield className="h-4 w-4 text-black" />
                        <span>Admin Dashboard</span>
                      </Link>
                    </DropdownItem>
                  </>
                )}
                <DropdownSeparator />
                <DropdownItem 
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 text-red-600 transition-all duration-200"
                  onClick={logout}
                >
                  <LogOut className="h-4 w-4 text-red-600" />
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
              <Link 
                className="block py-2 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors duration-200 relative group" 
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About Us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link 
                className="block py-2 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors duration-200 relative group" 
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact Us
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link 
                className="block py-2 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors duration-200 relative group" 
                to="/help"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Help Center
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </Link>
              <Link 
                className="block py-2 text-base font-medium text-slate-900 hover:text-blue-600 transition-colors duration-200 relative group" 
              to="/tutorials"
                onClick={() => setIsMobileMenuOpen(false)}
              >
              Resources
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
            </Link>
            {/* Simplified mobile menu: Home, About Us, and account area only */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 flex items-center justify-center text-white text-sm font-semibold">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900">{user?.name || 'User'}</p>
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
                  {(hasRole('admin') || user?.role === 'admin') && (
                    <Link 
                      className="block w-full text-center py-2.5 text-sm font-medium text-black hover:text-slate-700 transition-colors duration-200 relative group" 
                      to="/admin"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Shield className="h-4 w-4 inline mr-2" />
                      Admin Dashboard
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-200 group-hover:w-full"></span>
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
                    className="block w-full text-center py-2.5 text-sm font-medium text-sky-700 hover:text-sky-900 transition-colors duration-200 relative group" 
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-700 transition-all duration-200 group-hover:w-full"></span>
                  </Link>
                  <Link 
                    className="block w-full text-center py-2.5 text-sm font-medium text-white bg-gradient-to-r from-sky-600 to-sky-500 rounded-full hover:from-sky-700 hover:to-sky-600 transition-all duration-200" 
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


