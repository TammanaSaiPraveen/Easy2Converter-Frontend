import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { ConverterButton } from '../components/ConverterButton.jsx'
import { ConverterInput } from '../components/ConverterInput.jsx'
import { ConverterLabel } from '../components/ConverterLabel.jsx'
import { Eye, EyeOff, CheckCircle2, Facebook, Mail, Lock, User as UserIcon, Shield, HelpCircle } from 'lucide-react'
import logo from '../assets/logo2.jpg'
import { useAuth } from '../contexts/AuthContext.jsx'
import authService from '../services/authService'

export default function Register() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register: registerUser, error, clearError } = useAuth()
  const [showSecurityHelp, setShowSecurityHelp] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otpToken, setOtpToken] = useState('')
  const [otp, setOtp] = useState('')
  
  const password = watch('password')

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true)
      clearError()
      if (!otpSent) {
        const res = await authService.sendOtp(data.email)
        setOtpSent(true)
        setOtpToken(res.otpToken)
        console.log(res?.message || 'OTP sent')
        return
      }
      await authService.verifyOtp(data.email, otp, otpToken)
      await registerUser({ ...data, otp, otpToken })
    } catch (error) {
      console.error('Registration failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="min-h-[calc(100vh-64px)] w-full bg-white">
      <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
        {/* Brand */}
        <div className="mx-auto mb-8 flex items-center justify-center">
          <img src={logo} alt="Easy2Convert" className="h-13 w-auto object-contain sm:h-20 md:h-24" />
        </div>
        <h1 className="text-center text-4xl font-semibold tracking-tight text-slate-700">Create account</h1>
        <div className="mx-auto mt-6 flex items-center gap-4 text-center text-xs uppercase tracking-[0.15em] text-slate-400">
          <div className="h-px flex-1 bg-slate-200" />
          <span>Sign up with email</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="mx-auto mt-8 w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <ConverterLabel htmlFor="name">Name</ConverterLabel>
                <div className="relative">
                  <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <ConverterInput 
                    id="name" 
                    type="text" 
                    placeholder="Name" 
                    className={`pl-10 ${errors.name ? 'border-red-300 focus:border-red-500' : ''}`}
                    {...register('name', { 
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Name must be at least 2 characters'
                      },
                      maxLength: {
                        value: 50,
                        message: 'Name must be less than 50 characters'
                      }
                    })} 
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                )}
              </div>
              
              <div>
                <ConverterLabel htmlFor="email">Email</ConverterLabel>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <ConverterInput 
                    id="email" 
                    type="email" 
                    placeholder="Enter your email" 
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
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                )}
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
                      minLength: {
                        value: 8,
                        message: 'Password must be at least 8 characters'
                      },
                      pattern: {
                        value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                        message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
                      }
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
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>

              {/* Security fields removed for minimal first-step sign up */}

              <div>
                <ConverterLabel htmlFor="confirmPassword">Confirm Password</ConverterLabel>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                  <ConverterInput 
                    id="confirmPassword" 
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm password" 
                    className={`pl-10 pr-10 ${errors.confirmPassword ? 'border-red-300 focus:border-red-500' : ''}`}
                    {...register('confirmPassword', { 
                      required: 'Please confirm your password',
                      validate: value => value === password || 'Passwords do not match'
                    })} 
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p>
                )}
              </div>

              {!otpSent && (
                <ConverterButton 
                  type="submit" 
                  className="w-full rounded-lg bg-sky-600 px-4 py-3 text-base font-medium text-white hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending OTP...' : 'Send OTP'}
                </ConverterButton>
              )}

              {otpSent && (
                <div className="space-y-4">
                  <div>
                    <ConverterLabel htmlFor="otp">Enter OTP sent to your email</ConverterLabel>
                    <ConverterInput id="otp" type="text" placeholder="6-digit OTP" value={otp} onChange={(e)=>setOtp(e.target.value)} />
                  </div>
                  <div className="flex items-center gap-3">
                    <ConverterButton type="submit" className="rounded-lg bg-sky-600 px-4 py-3 text-base font-medium text-white hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed" disabled={isSubmitting}>
                      {isSubmitting ? 'Verifying…' : 'Verify & Create account'}
                    </ConverterButton>
                    <button type="button" className="rounded-lg border border-slate-300 px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50" onClick={async()=>{ const email=document.getElementById('email')?.value; if (email) await authService.sendOtp(email); }}>
                      Resend OTP
                    </button>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={() => window.location.assign('/register')}
                className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white">
                  <span className="text-[16px]">G</span>
                </span>
                Sign up with Google
              </button>
              <div className="mt-8 h-px w-full bg-slate-200" />
              <p className="pt-2 text-center text-sm text-slate-600">Already have an account? <Link className="font-medium text-sky-600 hover:text-sky-700" to="/login">Log in</Link></p>
            </form>
        </div>
      </div>
    </section>
  )
}


