import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Calendar, Tag, ArrowRight, Clock, User } from 'lucide-react'

export default function Blog() {
	const [search, setSearch] = useState('')
	const [selectedTag, setSelectedTag] = useState('all')

	const tags = ['all', 'pdf', 'word', 'excel', 'ocr', 'tips', 'security', 'formatting']

	const posts = [
		{
			id: 1,
			title: '10 Tips to Keep PDF Formatting Intact',
			excerpt: 'Simple practices to preserve layout, fonts, and images when converting to and from PDF. Learn the essential techniques that professionals use to maintain document integrity.',
			date: '2025-08-10',
			author: 'Easy2Convert Team',
			readTime: '5 min read',
			tags: ['pdf', 'tips', 'formatting'],
			featured: true
		},
		{
			id: 2,
			title: 'Best Settings for Word → PDF',
			excerpt: 'Choose the right export options in Word and our tool to get pixel‑perfect PDFs. Discover the optimal configuration for professional document conversion.',
			date: '2025-08-03',
			author: 'Easy2Convert Team',
			readTime: '4 min read',
			tags: ['word', 'pdf', 'settings']
		},
		{
			id: 3,
			title: 'Using OCR to Extract Text Accurately',
			excerpt: 'When to enable OCR, language packs, and how to review results for scanned documents. Master the art of converting images to editable text.',
			date: '2025-07-26',
			author: 'Easy2Convert Team',
			readTime: '6 min read',
			tags: ['ocr', 'tips', 'text-extraction']
		},
		{
			id: 4,
			title: 'Converting Large Excel Files Reliably',
			excerpt: 'Optimize big spreadsheets and avoid timeouts with these quick adjustments. Handle massive datasets without compromising quality.',
			date: '2025-07-18',
			author: 'Easy2Convert Team',
			readTime: '5 min read',
			tags: ['excel', 'tips', 'large-files']
		},
		{
			id: 5,
			title: 'Security Best Practices for File Conversion',
			excerpt: 'Protect your sensitive documents during conversion. Learn about encryption, secure uploads, and data privacy measures.',
			date: '2025-07-10',
			author: 'Easy2Convert Team',
			readTime: '4 min read',
			tags: ['security', 'tips', 'privacy']
		},
		{
			id: 6,
			title: 'Advanced PDF Compression Techniques',
			excerpt: 'Reduce file sizes while maintaining quality. Professional compression methods for different use cases and requirements.',
			date: '2025-07-02',
			author: 'Easy2Convert Team',
			readTime: '5 min read',
			tags: ['pdf', 'compression', 'tips']
		}
	]

	const filtered = posts.filter(p => {
		const text = (p.title + ' ' + p.excerpt).toLowerCase()
		const matchesSearch = text.includes(search.toLowerCase())
		const matchesTag = selectedTag === 'all' || p.tags.includes(selectedTag)
		return matchesSearch && matchesTag
	})

	const featuredPost = posts.find(p => p.featured)
	const regularPosts = filtered.filter(p => !p.featured)

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
			<div className="bg-white border-b border-slate-200">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<h1 className="text-4xl font-bold text-slate-900">Blog & Tips</h1>
					<p className="text-slate-600 mt-2">Short, practical guides to get the best results from file conversions.</p>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
					<div className="relative w-full md:w-1/2">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
						<input
							type="text"
							placeholder="Search articles..."
							value={search}
							onChange={e => setSearch(e.target.value)}
							className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500"
						/>
					</div>
					<div className="flex flex-wrap gap-2">
						{tags.map(tag => (
							<button
								key={tag}
								onClick={() => setSelectedTag(tag)}
								className={`px-3 py-1 rounded-full text-sm border transition ${selectedTag===tag? 'border-blue-500 bg-blue-50 text-blue-700':'border-slate-300 bg-white text-slate-600 hover:border-slate-400'}`}
							>
								#{tag}
							</button>
						))}
					</div>
				</div>

				{/* Featured Post */}
				{featuredPost && (
					<div className="mb-12">
						<h2 className="text-2xl font-bold text-slate-900 mb-6">Featured Article</h2>
						<div className="bg-white border border-slate-200 rounded-xl p-8 hover:border-blue-300 hover:shadow-lg transition">
							<div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
								<div className="flex items-center gap-2">
									<Calendar className="h-4 w-4" />
									<span>{new Date(featuredPost.date).toLocaleDateString()}</span>
								</div>
								<div className="flex items-center gap-2">
									<User className="h-4 w-4" />
									<span>{featuredPost.author}</span>
								</div>
								<div className="flex items-center gap-2">
									<Clock className="h-4 w-4" />
									<span>{featuredPost.readTime}</span>
								</div>
							</div>
							
							<h3 className="text-2xl font-bold text-slate-900 mb-4">{featuredPost.title}</h3>
							<p className="text-slate-600 mb-6 text-lg leading-relaxed">{featuredPost.excerpt}</p>
							
							<div className="flex items-center justify-between">
								<div className="flex gap-2">
									{featuredPost.tags.map(t => (
										<span key={t} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
											<Tag className="h-3 w-3" /> {t}
										</span>
									))}
								</div>
								<Link to={`/blog/${featuredPost.id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg inline-flex items-center gap-2 font-medium transition">
									Read Full Article <ArrowRight className="h-4 w-4" />
								</Link>
							</div>
						</div>
					</div>
				)}

				{/* Regular Posts Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{regularPosts.map(p => (
						<article key={p.id} className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition">
							<div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
								<div className="flex items-center gap-2">
									<Calendar className="h-4 w-4" />
									<span>{new Date(p.date).toLocaleDateString()}</span>
								</div>
								<div className="flex items-center gap-2">
									<Clock className="h-4 w-4" />
									<span>{p.readTime}</span>
								</div>
							</div>
							
							<h3 className="text-lg font-semibold text-slate-900 mb-3">{p.title}</h3>
							<p className="text-slate-600 mb-4 leading-relaxed">{p.excerpt}</p>
							
							<div className="flex items-center justify-between">
								<div className="flex gap-2">
									{p.tags.map(t => (
										<span key={t} className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs">
											<Tag className="h-3 w-3" /> {t}
										</span>
									))}
								</div>
								<Link to={`/blog/${p.id}`} className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 font-medium">
									Read more <ArrowRight className="h-4 w-4" />
								</Link>
							</div>
						</article>
					))}
				</div>

				{/* No Results Message */}
				{filtered.length === 0 && (
					<div className="text-center py-12">
						<div className="text-slate-400 mb-4">
							<Search className="h-16 w-16 mx-auto" />
						</div>
						<h3 className="text-lg font-semibold text-slate-900 mb-2">No articles found</h3>
						<p className="text-slate-600">Try adjusting your search terms or filter tags.</p>
					</div>
				)}

				{/* Newsletter Signup - Easy to make dynamic later */}
				<div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-center text-white">
					<h3 className="text-2xl font-bold mb-2">Stay Updated with File Conversion Tips</h3>
					<p className="text-blue-100 mb-6">Get the latest tips, tutorials, and updates delivered to your inbox.</p>
					<div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
						<input
							type="email"
							placeholder="Enter your email"
							className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:ring-2 focus:ring-blue-300"
						/>
						<button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition">
							Subscribe
						</button>
					</div>
					<p className="text-blue-200 text-sm mt-3">No spam, unsubscribe at any time.</p>
				</div>
			</div>
		</div>
	)
}
