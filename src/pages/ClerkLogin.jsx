import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SignIn, useSignIn } from '@clerk/clerk-react';
import { ConverterButton } from '../components/ConverterButton.jsx';
import { ConverterInput } from '../components/ConverterInput.jsx';
import { ConverterLabel } from '../components/ConverterLabel.jsx';
import { Facebook, Mail, Lock, Eye, EyeOff, Shield, HelpCircle, ArrowLeft } from 'lucide-react';

export default function ClerkLogin() {
  const { signIn, isLoaded } = useSignIn();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;

    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      setIsSubmitting(true);
      setError('');

      const result = await signIn.create({
        identifier: email,
        password: password,
      });

      if (result.status === 'complete') {
        navigate('/');
      }
    } catch (err) {
      setError(err.errors?.[0]?.message || 'Sign in failed');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Sign in to your Easy2Convert account
          </p>
        </div>

        {/* Clerk Sign In Component */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <SignIn
            appearance={{
              elements: {
                formButtonPrimary: 'bg-sky-600 hover:bg-sky-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200',
                formFieldInput: 'w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent',
                formFieldLabel: 'block text-sm font-medium text-slate-700 mb-1',
                card: 'shadow-none',
                headerTitle: 'text-2xl font-bold text-slate-900',
                headerSubtitle: 'text-slate-600',
                socialButtonsBlockButton: 'w-full flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg hover:bg-sky-50 transition-colors duration-200',
                socialButtonsBlockButtonText: 'ml-2 text-slate-700',
                dividerLine: 'bg-slate-200',
                dividerText: 'text-slate-500',
                formFieldInputShowPasswordButton: 'text-slate-400 hover:text-slate-600',
                identityPreviewText: 'text-slate-600',
                formFieldSuccessText: 'text-green-600',
                formFieldErrorText: 'text-red-600',
                footerActionLink: 'text-sky-600 hover:text-sky-700',
              },
            }}
            routing="hash"
            signUpUrl="/register"
            afterSignInUrl="/"
            redirectUrl="/"
          />
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <p className="text-sm text-slate-600">
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-blue-600 hover:text-blue-700">
              Sign up here
            </Link>
          </p>
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Why choose Easy2Convert?</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="h-4 w-4 text-green-600" />
              </div>
              <span className="text-sm text-slate-600">Secure file conversions</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Mail className="h-4 w-4 text-blue-600" />
              </div>
              <span className="text-sm text-slate-600">Google OAuth integration</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <HelpCircle className="h-4 w-4 text-purple-600" />
              </div>
              <span className="text-sm text-slate-600">24/7 customer support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
