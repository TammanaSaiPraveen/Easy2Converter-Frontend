import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Mail, Lock, HelpCircle } from 'lucide-react'
import { ConverterButton } from '../components/ConverterButton.jsx'
import { ConverterInput } from '../components/ConverterInput.jsx'
import { ConverterLabel } from '../components/ConverterLabel.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Link } from 'react-router-dom'
import { buildApiUrl } from '../config/api.js'

export default function ForgotPassword() {
  const { forgotPassword, error, clearError } = useAuth()
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [mode, setMode] = useState('request') // request -> verify -> reset
  const [emailForReset, setEmailForReset] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [securityQuestion, setSecurityQuestion] = useState('')

  const onSubmit = async ({ email }) => {
    try {
      setIsSubmitting(true)
      setSuccessMessage('')
      clearError()
      
      const response = await fetch(buildApiUrl('/auth/forgot-password'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to process request')
      }
      
      setEmailForReset(email)
      
      if (data.mode === 'security_question' && data.securityQuestion) {
        setSecurityQuestion(data.securityQuestion)
        setMode('verify')
        setSuccessMessage('Please answer your security question to reset your password.')
      } else {
        setSuccessMessage(data.message || 'If an account exists, steps to reset your password are available.')
      }
    } catch (e) {
      console.error('Forgot password error:', e)
    } finally {
      setIsSubmitting(false)
    }
  }

  const verifyAnswer = async (data) => {
    try {
      setIsSubmitting(true)
      setSuccessMessage('')
      clearError()
      
      const response = await fetch(buildApiUrl('/auth/forgot-password/verify-security'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailForReset, answer: data.answer })
      })
      
      const json = await response.json()
      
      if (!response.ok) {
        throw new Error(json.error || 'Verification failed')
      }
      
      setResetToken(json.resetToken)
      setMode('reset')
      setSuccessMessage('Security answer verified. You can now set a new password.')
    } catch (e) {
      console.error('Verification error:', e)
      setSuccessMessage('')
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetPassword = async (data) => {
    try {
      setIsSubmitting(true)
      setSuccessMessage('')
      clearError()
      
      const response = await fetch(buildApiUrl('/auth/forgot-password/reset'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resetToken, newPassword: data.newPassword })
      })
      
      const json = await response.json()
      
      if (!response.ok) {
        throw new Error(json.error || 'Reset failed')
      }
      
      setSuccessMessage('Password updated successfully. You can now log in.')
      setMode('request')
      setEmailForReset('')
      setResetToken('')
      setSecurityQuestion('')
    } catch (e) {
      console.error('Reset error:', e)
      setSuccessMessage('')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="relative mx-auto min-h-[calc(100vh-64px)] w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />
      </div>

      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-0 p-4 sm:p-8">
        <div className="mx-auto w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 shadow-md">
          <h1 className="text-[28px] font-semibold leading-tight text-slate-900">Forgot your password?</h1>
          <p className="mt-1 text-sm text-slate-600">Enter the email associated with your account and we'll help you reset your password.</p>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div>
          )}
          {successMessage && (
            <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{successMessage}</div>
          )}

          {mode === 'request' && (
          <form className="mt-6 space-y-5" onSubmit={handleSubmit(onSubmit)}>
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

            <ConverterButton
              type="submit"
              className="w-full bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Continue'}
            </ConverterButton>
          </form>)}

          {mode === 'verify' && (
          <form className="mt-6 space-y-5" onSubmit={handleSubmit(verifyAnswer)}>
            <div>
              <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2">
                  <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-blue-900 mb-1">Answer your security question</div>
                    <div className="text-sm text-blue-700 mb-2">We have your question on file for <span className="font-medium">{emailForReset}</span>.</div>
                    <div className="text-sm font-medium text-blue-900">{securityQuestion}</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ConverterLabel htmlFor="answer">Your answer</ConverterLabel>
              <ConverterInput 
                id="answer" 
                type="text" 
                placeholder="Type your answer" 
                className={errors.answer ? 'border-red-300 focus:border-red-500' : ''}
                {...register('answer', { required: 'Answer is required' })} 
              />
              {errors.answer && <p className="mt-1 text-xs text-red-600">{errors.answer.message}</p>}
            </div>
            <ConverterButton 
              type="submit" 
              className="w-full bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Verifying...' : 'Verify'}
            </ConverterButton>
          </form>)}

          {mode === 'reset' && (
          <form className="mt-6 space-y-5" onSubmit={handleSubmit(resetPassword)}>
            <div>
              <ConverterLabel htmlFor="newPassword">New password</ConverterLabel>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <ConverterInput 
                  id="newPassword" 
                  type="password" 
                  placeholder="Create a new password" 
                  className={`pl-10 ${errors.newPassword ? 'border-red-300 focus:border-red-500' : ''}`}
                  {...register('newPassword', { 
                    required: 'Password is required', 
                    minLength: { value: 8, message: 'At least 8 characters' },
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                      message: 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
                    }
                  })} 
                />
              </div>
              {errors.newPassword && <p className="mt-1 text-xs text-red-600">{errors.newPassword.message}</p>}
            </div>
            <ConverterButton 
              type="submit" 
              className="w-full bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed" 
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Updating...' : 'Update password'}
            </ConverterButton>
          </form>)}

          <p className="mt-4 text-center text-sm text-slate-600">
            Remembered your password? <Link className="font-medium text-red-600 hover:text-red-700" to="/login">Back to login</Link>
          </p>
        </div>
      </div>
    </section>
  )
}


