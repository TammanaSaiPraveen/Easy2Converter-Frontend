import { Link, useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'

export default function Pricing(){
	const navigate = useNavigate()
	const usdToInr = 83 // approx; for display only
	const proInr = 9 * usdToInr
	const inrFmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

	const tiers = [
		{
			name: 'Free',
			price: '$0',
			desc: 'For basic, occasional conversions',
			features: ['Single-file conversions', 'Up to 50 MB per file', 'Standard speed']
		},
		{	
			name: 'Pro',
			price: '$9/mo',
			desc: 'For power users and small teams',
			features: ['Batch conversions', 'Up to 100 MB per file', 'Priority processing', 'OCR & advanced tools', 'Beta: Some features may be unstable']
		},
		{
			name: 'Business',
			price: 'Contact us',
			desc: 'For organizations with higher needs',
			features: ['Custom limits', 'SLA & support', 'Admin tools', 'API access']
		}
	]

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
			<div className="bg-white border-b border-slate-200">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<h1 className="text-4xl font-bold text-slate-900">Pricing</h1>
					<p className="text-slate-600 mt-2">Flexible plans that scale with your needs.</p>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{tiers.map(t => (
						<div key={t.name} className="relative bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-lg transition">
							{t.name === 'Pro' && (
								<div className="absolute -top-3 left-4">
									<span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 shadow-sm">Beta: Some features may be unstable</span>
								</div>
							)}
							<h3 className="text-lg font-semibold text-slate-900">{t.name}</h3>
							<p className="text-3xl font-bold mt-2">{t.price}</p>
							{t.name === 'Pro' && (
								<p className="text-slate-600 text-sm mt-1">
								{/* {inrFmt.format(proInr)}  */}
								or Rs 799 per month</p>
							)}
							<p className="text-slate-600 text-sm mt-1">{t.desc}</p>
							<ul className="mt-4 space-y-2">
								{t.features.map(f => (
									<li key={f} className="flex items-center gap-2 text-slate-700">
										<Check className="h-4 w-4 text-green-600" /> {f}
									</li>
								))}
							</ul>
							<div className="mt-6">
								{t.name === 'Business' ? (
									<Link to="/contact" className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50 transition">Contact Sales</Link>
								) : t.name === 'Pro' ? (
									<button
										onClick={() => navigate('/pay?usd=9')}
										className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
									>
										Pay 799
										{/* {inrFmt.format(proInr)}  */}
										(Test)
									</button>
								) : (
									<Link to="/register" className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition">Get Started</Link>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
