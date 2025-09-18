import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import authService from '../services/authService'
import { Link } from 'react-router-dom'
import { User, Lock, Bell, Globe, Trash2, Save, KeyRound, CheckCircle, AlertCircle } from 'lucide-react'

export default function Settings() {
	const { user, updateProfile, changePassword: changePasswordAPI } = useAuth()
	const [profile, setProfile] = useState({
		name: user?.name || '',
		email: user?.email || '',
	})
	const [emailPassword, setEmailPassword] = useState('')
	const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
	const [prefs, setPrefs] = useState({
		notifyEmail: true,
		notifyProduct: false,
		language: 'en',
		theme: 'light',
	})
	const [saving, setSaving] = useState(false)
	const [message, setMessage] = useState({ type: '', text: '' })
	const [errors, setErrors] = useState({})

	// Update profile state when user changes
	useEffect(() => {
		if (user) {
			setProfile({
				name: user.name || '',
				email: user.email || '',
			})
			// When user context updates to match edited email, clear the email password
			setEmailPassword('')
		}
	}, [user])

	// If the edited email matches the current user email, clear the email password field
	useEffect(() => {
		if (profile.email === user?.email) {
			setEmailPassword('')
		}
	}, [profile.email, user])

	const saveProfile = async (e) => {
		e.preventDefault()
		setSaving(true)
		setMessage({ type: '', text: '' })
		setErrors({})
		
		try {
			if (profile.email !== user?.email && !emailPassword) {
				setSaving(false)
				setErrors({ currentPassword: 'Current password is required to change email' })
				return
			}
			await updateProfile({ ...profile, currentPassword: emailPassword || undefined })
			setMessage({ type: 'success', text: 'Profile updated successfully!' })
			// Clear message after 3 seconds
			setTimeout(() => setMessage({ type: '', text: '' }), 3000)
			// Clear the email password after successful update so next change requires re-entry
			setEmailPassword('')
		} catch (error) {
			console.error('Profile update error:', error)
			setMessage({ type: 'error', text: error.message || 'Failed to update profile' })
			
			// Handle validation errors
			if (error.message.includes('Validation failed')) {
				setErrors({ validation: 'Please check your input and try again' })
			} else if (error.message.includes('Email is already taken')) {
				setErrors({ email: 'This email is already in use' })
			} else if (error.message.includes('Current password is incorrect')) {
				setErrors({ currentPassword: 'Current password is incorrect' })
			}
		} finally {
			setSaving(false)
		}
	}

	const changePassword = async (e) => {
		e.preventDefault()
		setMessage({ type: '', text: '' })
		setErrors({})
		
		if (passwords.next !== passwords.confirm) {
			setMessage({ type: 'error', text: 'New passwords do not match' })
			return
		}
		
		if (passwords.next.length < 8) {
			setMessage({ type: 'error', text: 'New password must be at least 8 characters long' })
			return
		}
		
		setSaving(true)
		try {
			await changePasswordAPI(passwords.current, passwords.next)
			setMessage({ type: 'success', text: 'Password changed successfully!' })
			setPasswords({ current: '', next: '', confirm: '' })
			// Clear message after 3 seconds
			setTimeout(() => setMessage({ type: '', text: '' }), 3000)
		} catch (error) {
			console.error('Password change error:', error)
			setMessage({ type: 'error', text: error.message || 'Failed to change password' })
			
			// Handle specific password errors
			if (error.message.includes('Current password is incorrect')) {
				setErrors({ current: 'Current password is incorrect' })
			}
		} finally {
			setSaving(false)
		}
	}

	const savePrefs = async (e) => {
		e.preventDefault()
		setSaving(true)
		try {
			await new Promise(r => setTimeout(r, 400))
		} finally {
			setSaving(false)
		}
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
			<div className="bg-white border-b border-slate-200">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<h1 className="text-3xl font-bold text-slate-900">Settings</h1>
					<p className="text-slate-600 mt-2">Manage your profile, security, and preferences</p>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Left nav */}
				<div className="space-y-3">
					<div className="bg-white border border-slate-200 rounded-xl p-4">
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-600 to-sky-500 flex items-center justify-center text-sky-50 text-sm font-semibold">
								{user?.name?.charAt(0) || 'U'}
							</div>
							<div>
								<p className="font-semibold text-slate-900">{user?.name || 'User'}</p>
								<p className="text-sm text-slate-600">{user?.email}</p>
							</div>
						</div>
						<ul className="mt-4 space-y-2 text-sm">
							<li className="flex items-center gap-2 text-slate-700"><User className="h-4 w-4"/> Profile</li>
							<li className="flex items-center gap-2 text-slate-700"><Lock className="h-4 w-4"/> Security</li>
							<li className="flex items-center gap-2 text-slate-700"><Bell className="h-4 w-4"/> Notifications</li>
							<li className="flex items-center gap-2 text-slate-700"><Globe className="h-4 w-4"/> Preferences</li>
						</ul>
					</div>
					<div className="bg-white border border-slate-200 rounded-xl p-4">
						<p className="text-sm text-slate-600">Need help? Visit the <Link to="/help" className="text-blue-600">Help Center</Link></p>
					</div>
				</div>

				{/* Right content */}
				<div className="lg:col-span-2 space-y-8">
					{/* Message Display */}
					{message.text && (
						<div className={`p-4 rounded-lg flex items-center gap-2 ${
							message.type === 'success' 
								? 'bg-green-50 border border-green-200 text-green-800' 
								: 'bg-red-50 border border-red-200 text-red-800'
						}`}>
							{message.type === 'success' ? (
								<CheckCircle className="h-5 w-5" />
							) : (
								<AlertCircle className="h-5 w-5" />
							)}
							<span>{message.text}</span>
						</div>
					)}

					{/* Profile */}
					<form onSubmit={saveProfile} className="bg-white border border-slate-200 rounded-xl p-6">
						<h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2"><User className="h-5 w-5"/> Profile</h2>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<label className="block">
								<span className="text-sm text-slate-600">Name</span>
								<input 
									className={`mt-1 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
										errors.name ? 'border-red-300' : 'border-slate-300'
									}`}
									value={profile.name} 
									onChange={e=>setProfile({...profile, name:e.target.value})}
									required
									minLength={2}
									maxLength={50}
								/>
								{errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
							</label>
							<label className="block">
								<span className="text-sm text-slate-600">Email</span>
								<input 
									type="email" 
									className={`mt-1 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
										errors.email ? 'border-red-300' : 'border-slate-300'
									}`}
									value={profile.email} 
									onChange={e=>setProfile({...profile, email:e.target.value})}
									required
								/>
								{errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
							</label>
					{profile.email !== user?.email && (
						<label className="block">
							<span className="text-sm text-slate-600">Current password (required to change email)</span>
							<input 
								type="password" 
								className={`mt-1 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-500 ${
									errors.currentPassword ? 'border-red-300' : 'border-slate-300'
								}`}
								value={emailPassword} 
								onChange={e=>setEmailPassword(e.target.value)}
								required
							/>
							{errors.currentPassword && <p className="text-red-600 text-sm mt-1">{errors.currentPassword}</p>}
						</label>
					)}
						</div>
						<div className="mt-4">
						<button disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"><Save className="h-4 w-4"/> Save Profile</button>
						<button type="button" onClick={() => authService.startGoogleLogin()} className="ml-3 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50">
							<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-4 w-4"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12 c0-6.627,5.373-12,12-12c3.059,0,5.842,1.155,7.961,3.039l5.657-5.657C33.337,6.053,28.884,4,24,4C12.955,4,4,12.955,4,24 s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,16.108,18.961,13,24,13c3.059,0,5.842,1.155,7.961,3.039l5.657-5.657 C33.337,6.053,28.884,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.197l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.279-7.946 l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.093,5.565c0.001-0.001,0.002-0.001,0.003-0.002 l6.19,5.238C36.271,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/></svg>
							Sign in with Google
						</button>
						</div>
					</form>

					{/* Security */}
					<form onSubmit={changePassword} className="bg-white border border-slate-200 rounded-xl p-6">
						<h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2"><KeyRound className="h-5 w-5"/> Security</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<label className="block">
								<span className="text-sm text-slate-600">Current password</span>
								<input 
									type="password" 
									className={`mt-1 w-full rounded-lg border px-3 py-2 ${
										errors.current ? 'border-red-300' : 'border-slate-300'
									}`}
									value={passwords.current} 
									onChange={e=>setPasswords({...passwords, current:e.target.value})}
									required
								/>
								{errors.current && <p className="text-red-600 text-sm mt-1">{errors.current}</p>}
							</label>
							<label className="block">
								<span className="text-sm text-slate-600">New password</span>
								<input 
									type="password" 
									className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" 
									value={passwords.next} 
									onChange={e=>setPasswords({...passwords, next:e.target.value})}
									required
									minLength={8}
								/>
								<p className="text-xs text-slate-500 mt-1">Minimum 8 characters</p>
							</label>
							<label className="block">
								<span className="text-sm text-slate-600">Confirm new password</span>
								<input 
									type="password" 
									className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" 
									value={passwords.confirm} 
									onChange={e=>setPasswords({...passwords, confirm:e.target.value})}
									required
								/>
							</label>
						</div>
						<div className="mt-4 flex items-center gap-3">
							<button disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"><Save className="h-4 w-4"/> Update Password</button>
							<button type="button" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"><Trash2 className="h-4 w-4"/> Logout all devices</button>
						</div>
					</form>

					{/* Preferences */}
					<form onSubmit={savePrefs} className="bg-white border border-slate-200 rounded-xl p-6">
						<h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2"><Bell className="h-5 w-5"/> Preferences</h2>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<label className="flex items-center gap-2"><input type="checkbox" checked={prefs.notifyEmail} onChange={e=>setPrefs({...prefs, notifyEmail:e.target.checked})}/> Email notifications</label>
							<label className="flex items-center gap-2"><input type="checkbox" checked={prefs.notifyProduct} onChange={e=>setPrefs({...prefs, notifyProduct:e.target.checked})}/> Product updates</label>
							<label className="block">
								<span className="text-sm text-slate-600">Language</span>
								<select className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" value={prefs.language} onChange={e=>setPrefs({...prefs, language:e.target.value})}>
									<option value="en">English</option>
									<option value="hi">Hindi</option>
									<option value="te">Telugu</option>
								</select>
							</label>
							<label className="block">
								<span className="text-sm text-slate-600">Theme</span>
								<select className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" value={prefs.theme} onChange={e=>setPrefs({...prefs, theme:e.target.value})}>
									<option value="light">Light</option>
									<option value="dark">Dark</option>
								</select>
							</label>
						</div>
						<div className="mt-4">
							<button disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"><Save className="h-4 w-4"/> Save Preferences</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	)
}
