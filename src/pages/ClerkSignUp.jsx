import { Link, useNavigate } from 'react-router-dom';
import { SignUp, useSignUp } from '@clerk/clerk-react';
import { ArrowLeft, Shield, Mail, HelpCircle } from 'lucide-react';

export default function ClerkSignUp() {
  const { signUp, isLoaded } = useSignUp();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              E2C
            </div>
          </div>
          
          <h2 className="mt-6 text-3xl font-bold text-slate-900">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Join Easy2Convert and start converting files instantly
          </p>
        </div>

        {/* Clerk Sign Up Component */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200',
                formFieldInput: 'w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
                formFieldLabel: 'block text-sm font-medium text-slate-700 mb-1',
                card: 'shadow-none',
                headerTitle: 'text-2xl font-bold text-slate-900',
                headerSubtitle: 'text-slate-600',
                socialButtonsBlockButton: 'w-full flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors duration-200',
                socialButtonsBlockButtonText: 'ml-2 text-slate-700',
                dividerLine: 'bg-slate-200',
                dividerText: 'text-slate-500',
                formFieldInputShowPasswordButton: 'text-slate-400 hover:text-slate-600',
                identityPreviewText: 'text-slate-600',
                formFieldSuccessText: 'text-green-600',
                formFieldErrorText: 'text-red-600',
                footerActionLink: 'text-blue-600 hover:text-blue-700',
                formFieldInputShowPasswordIcon: 'text-slate-400 hover:text-slate-600',
                formFieldInputShowPasswordButton: 'text-slate-400 hover:text-slate-600',
              },
            }}
            routing="hash"
            signInUrl="/login"
            afterSignUpUrl="/"
            redirectUrl="/"
          />
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <p className="text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
              Sign in here
            </Link>
          </p>
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">What you get with Easy2Convert:</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="h-4 w-4 text-green-600" />
              </div>
              <span className="text-sm text-slate-600">Secure file conversions with Google OAuth</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Mail className="h-4 w-4 text-blue-600" />
              </div>
              <span className="text-sm text-slate-600">One-click Google sign-in</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <HelpCircle className="h-4 w-4 text-purple-600" />
              </div>
              <span className="text-sm text-slate-600">Admin dashboard for user management</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
