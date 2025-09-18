import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { ConverterButton } from '../components/ConverterButton.jsx'
import { ConverterInput } from '../components/ConverterInput.jsx'
import { ConverterLabel } from '../components/ConverterLabel.jsx'
import { User, Mail, Calendar, Edit3, Save, X, Shield, CheckCircle, AlertCircle, KeyRound, Eye, EyeOff } from 'lucide-react'

export default function Profile() {
  const { user, updateProfile, changePassword, error, clearError } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || ''
  })
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData(prev => ({ ...prev, [name]: value }))
  }

  // Update form data when user changes
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || ''
      })
    }
  }, [user])

  const handleProfileUpdate = async (e) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })
    try {
      setIsSubmitting(true)
      clearError()
      await updateProfile(formData)
      setMessage({ type: 'success', text: 'Profile updated successfully!' })
      setIsEditing(false)
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    } catch (error) {
      console.error('Profile update failed:', error)
      setMessage({ type: 'error', text: error.message || 'Failed to update profile' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePasswordUpdate = async (e) => {
    e.preventDefault()
    setMessage({ type: '', text: '' })
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'New passwords do not match' })
      return
    }
    
    if (passwordData.newPassword.length < 8) {
      setMessage({ type: 'error', text: 'New password must be at least 8 characters long' })
      return
    }
    
    try {
      setIsSubmitting(true)
      clearError()
      await changePassword(passwordData.currentPassword, passwordData.newPassword)
      setMessage({ type: 'success', text: 'Password changed successfully!' })
      setIsChangingPassword(false)
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    } catch (error) {
      console.error('Password change failed:', error)
      setMessage({ type: 'error', text: error.message || 'Failed to change password' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }))
  }

  const cancelEdit = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || ''
    })
    setIsEditing(false)
    clearError()
  }

  const cancelPasswordChange = () => {
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setIsChangingPassword(false)
    clearError()
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Header Section */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 flex items-center justify-center text-sky-50 text-lg font-bold shadow">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Profile Settings</h1>
              <p className="text-slate-600 mt-0.5 text-sm">Manage your account information and security preferences</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Message Display */}
        {(message.text || error) && (
          <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 ${
            message.type === 'success' || !error
              ? 'bg-green-50 border border-green-200 text-green-800' 
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle className="h-5 w-5 flex-shrink-0" />
            ) : (
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
            )}
            <span className="font-medium">{message.text || error}</span>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Profile Information */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-sky-600 to-sky-500 px-5 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-white" />
                  <h2 className="text-lg font-semibold text-white">Profile Information</h2>
                </div>
                {!isEditing && (
                  <ConverterButton
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Edit3 className="h-4 w-4" />
                    Edit
                  </ConverterButton>
                )}
              </div>
            </div>
            
            <div className="p-5">

              {isEditing ? (
                <form onSubmit={handleProfileUpdate} className="space-y-5">
                  <div className="space-y-3">
                    <div>
                      <ConverterLabel htmlFor="name">Full Name</ConverterLabel>
                      <ConverterInput
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <ConverterLabel htmlFor="email">Email Address</ConverterLabel>
                      <ConverterInput
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-2"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-slate-200">
                    <ConverterButton
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-5 py-2 rounded-full bg-sky-600 text-white hover:bg-sky-700 shadow-sm"
                    >
                      <Save className="h-4 w-4" />
                      {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </ConverterButton>
                    <ConverterButton
                      type="button"
                      variant="outline"
                      onClick={cancelEdit}
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-5 py-2 text-slate-600 hover:text-slate-800"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </ConverterButton>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-sky-50 to-sky-100 rounded-lg border border-sky-100">
                    <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                      <User className="h-5 w-5 text-sky-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-semibold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-600">Full Name</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-semibold text-slate-900">{user.email}</p>
                      <p className="text-xs text-slate-600">Email Address</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-sky-50 to-sky-100 rounded-lg border border-sky-100">
                    <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-sky-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-semibold text-slate-900">
                        {new Date(user.createdAt).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-xs text-slate-600">Member Since</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-red-600 to-pink-600 px-5 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-white" />
                  <h2 className="text-lg font-semibold text-white">Security Settings</h2>
                </div>
                {!isChangingPassword && (
                  <ConverterButton
                    variant="outline"
                    size="sm"
                    onClick={() => setIsChangingPassword(true)}
                    className="flex items-center gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <KeyRound className="h-4 w-4" />
                    Change Password
                  </ConverterButton>
                )}
              </div>
            </div>
            
            <div className="p-5">

              {isChangingPassword ? (
                <form onSubmit={handlePasswordUpdate} className="space-y-6">
                  <div className="space-y-5">
                    <div>
                      <ConverterLabel htmlFor="currentPassword">Current Password</ConverterLabel>
                      <div className="relative mt-2">
                        <ConverterInput
                          id="currentPassword"
                          name="currentPassword"
                          type={showPasswords.current ? "text" : "password"}
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                          required
                          className="pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('current')}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPasswords.current ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <ConverterLabel htmlFor="newPassword">New Password</ConverterLabel>
                      <div className="relative mt-2">
                        <ConverterInput
                          id="newPassword"
                          name="newPassword"
                          type={showPasswords.new ? "text" : "password"}
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                          required
                          className="pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('new')}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPasswords.new ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Minimum 8 characters with uppercase, lowercase, and numbers</p>
                    </div>
                    
                    <div>
                      <ConverterLabel htmlFor="confirmPassword">Confirm New Password</ConverterLabel>
                      <div className="relative mt-2">
                        <ConverterInput
                          id="confirmPassword"
                          name="confirmPassword"
                          type={showPasswords.confirm ? "text" : "password"}
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                          required
                          className="pr-12"
                        />
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('confirm')}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          {showPasswords.confirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 pt-4 border-t border-slate-200">
                    <ConverterButton
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-rose-600 to-fuchsia-600 text-white hover:from-rose-700 hover:to-fuchsia-700 shadow-sm"
                    >
                      <Save className="h-4 w-4" />
                      {isSubmitting ? 'Updating...' : 'Update Password'}
                    </ConverterButton>
                    <ConverterButton
                      type="button"
                      variant="outline"
                      onClick={cancelPasswordChange}
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-6 py-2"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </ConverterButton>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="p-5 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl">
                    <div className="flex items-start gap-3">
                      <Shield className="h-6 w-6 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-amber-900 mb-2">Password Security Tips</h3>
                        <p className="text-sm text-amber-800 leading-relaxed">
                          Keep your password secure and change it regularly. Use a strong password with at least 8 characters, including uppercase, lowercase, and numbers.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl border border-slate-200">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-slate-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg font-semibold text-slate-900">
                        {user.lastPasswordChange ? new Date(user.lastPasswordChange).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        }) : 'Never'}
                      </p>
                      <p className="text-sm text-slate-600">Last Password Change</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
