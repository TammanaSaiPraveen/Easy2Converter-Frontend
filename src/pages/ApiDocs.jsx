import { Link } from 'react-router-dom'
import { Code, KeyRound, BookOpen, Link as LinkIcon, ExternalLink } from 'lucide-react'

export default function ApiDocs(){
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
			<div className="bg-white border-b border-slate-200">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<h1 className="text-4xl font-bold text-slate-900">API Documentation</h1>
					<p className="text-slate-600 mt-2">Integrate our conversion services into your app with simple REST endpoints.</p>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div className="bg-white border border-slate-200 rounded-xl p-6">
						<div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
							<Code className="h-5 w-5 text-blue-600" />
						</div>
						<h3 className="font-semibold text-slate-900 mb-1">REST Endpoints</h3>
						<p className="text-slate-600 text-sm">/api/convert/* for conversions, /api/auth/* for auth</p>
					</div>
					<div className="bg-white border border-slate-200 rounded-xl p-6">
						<div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
							<KeyRound className="h-5 w-5 text-purple-600" />
						</div>
						<h3 className="font-semibold text-slate-900 mb-1">Authentication</h3>
						<p className="text-slate-600 text-sm">Use Bearer JWT tokens. Obtain via /api/auth/login</p>
					</div>
					<div className="bg-white border border-slate-200 rounded-xl p-6">
						<div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
							<BookOpen className="h-5 w-5 text-green-600" />
						</div>
						<h3 className="font-semibold text-slate-900 mb-1">Examples</h3>
						<p className="text-slate-600 text-sm">cURL / JS snippets for PDF↔Word, JPG↔PDF, etc.</p>
					</div>
				</div>

				<div className="bg-white border border-slate-200 rounded-xl p-6">
					<h2 className="text-xl font-bold text-slate-900 mb-4">Quick Start</h2>
					<pre className="bg-slate-900 text-slate-100 rounded-lg p-4 overflow-auto text-sm">
curl -X POST \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@sample.docx" \
  http://localhost:5000/api/convert/word-to-pdf
					</pre>
					<div className="mt-4 text-sm text-slate-600">
						Need help? Visit the <Link to="/help" className="text-blue-600 hover:text-blue-700">Help Center</Link> or <Link to="/contact" className="text-blue-600 hover:text-blue-700">Contact Support</Link>.
					</div>
				</div>
			</div>
		</div>
	)
}
