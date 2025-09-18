import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { ConverterButton } from '../components/ConverterButton.jsx'
import { ConverterInput } from '../components/ConverterInput.jsx'
import { ConverterLabel } from '../components/ConverterLabel.jsx'
import { ConverterCheckbox } from '../components/ConverterCheckbox.jsx'
import { Facebook, Mail, Lock, Eye, EyeOff, Shield, HelpCircle } from 'lucide-react'
import logo from '../assets/logo2.jpg'
import { useAuth } from '../contexts/AuthContext.jsx'
import authService from '../services/authService'
  
export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login, error, clearError } = useAuth()
  const [securityChallenge, setSecurityChallenge] = useState(null) // { tempToken, question }
  const [isVerifying, setIsVerifying] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  
  const from = location.state?.from?.pathname || '/'

  const onSubmit = async (data) => {

    try {
      setIsSubmitting(true)
      clearError()
      const result = await login(data)
      if (result?.mode === 'security_question') {
        setSecurityChallenge({ tempToken: result.tempToken, question: result.securityQuestion })
      } else {
        // Navigate handled in context
      }
      // Navigate to the page they were trying to visit or home
      navigate(from, { replace: true })
    } catch (error) {
      // Error is handled by the auth context
      console.error('Login failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const verifySecurity = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const answer = form.get('securityAnswer')
    try {
      setIsVerifying(true)
      const res = await (await import('../services/authService')).default.verifyLoginSecurity(securityChallenge.tempToken, answer)
      navigate(from, { replace: true })
    } catch (err) {
      console.error(err)
    } finally {
      setIsVerifying(false)
    }
  }

  return (
    <section className="min-h-[calc(100vh-64px)] w-full bg-white">
      <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
        {/* Brand */}
        <div className="mx-auto mb-8 flex items-center justify-center">
          <img src={logo} alt="Easy2Convert" className="h-13 w-auto object-contain sm:h-20 md:h-24" />
        </div>
        <h1 className="text-center text-4xl sm:text-5xl font-semibold tracking-tight text-slate-700">Welcome Back</h1>
        <div className="mx-auto mt-6 flex items-center gap-4 text-center text-xs uppercase tracking-[0.15em] text-slate-400">
          <div className="h-px flex-1 bg-slate-200" />
          <span>Login with email</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="mx-auto mt-8 w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {/* Form */}
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <ConverterLabel htmlFor="email">Email Address</ConverterLabel>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <ConverterInput
                  id="email"
                  type="email"
                  placeholder="Enter email"
                  className={`pl-10 ${errors.email ? 'border-red-300 focus:border-red-500' : ''}`}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                />
              </div>
            </div>

            <div>
              <ConverterLabel htmlFor="password">Password</ConverterLabel>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <ConverterInput
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  className={`pl-10 pr-10 ${errors.password ? 'border-red-300 focus:border-red-500' : ''}`}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 8, message: 'Password must be at least 8 characters' }
                  })}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                <ConverterCheckbox id="remember" />
                <span>Keep me logged in</span>
              </label>
              <Link className="text-sm font-medium text-sky-600 hover:text-sky-700" to="/forgot-password">Forgot your password?</Link>
            </div>

            <ConverterButton
              type="submit"
              className="w-full rounded-lg bg-sky-600 px-4 py-3 text-base font-medium text-white hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Logging in...' : 'Log in'}
            </ConverterButton>

        {/* Google Sign-in via backend OAuth */}
        <button
          type="button"
          onClick={() => authService.startGoogleLogin()}
          className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
        >
          <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white">
            <span className="text-[16px]">G</span>
          </span>
          Sign in with Google
        </button>
          </form>

          <div className="mt-8 h-px w-full bg-slate-200" />

          <p className="mt-6 text-center text-sm text-slate-600">
            Don’t have an account?{' '}
            <Link className="font-medium text-blue-700 hover:text-blue-800" to="/register">Sign up here</Link>
          </p>
        </div>
      </div>
    </section>
  )
}


