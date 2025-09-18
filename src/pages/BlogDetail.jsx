import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, Tag, ArrowLeft, Share2, Bookmark, Clock, User } from 'lucide-react'

export default function BlogDetail() {
	const { id } = useParams()
	const [post, setPost] = useState(null)
	const [loading, setLoading] = useState(true)

	// Static blog data - easy to convert to API calls later
	const staticPosts = {
		1: {
			id: 1,
			title: '10 Tips to Keep PDF Formatting Intact',
			excerpt: 'Simple practices to preserve layout, fonts, and images when converting to and from PDF.',
			date: '2025-08-10',
			author: 'Easy2Convert Team',
			readTime: '5 min read',
			tags: ['pdf', 'tips', 'formatting'],
			content: `
				<h2>Introduction</h2>
				<p>When converting documents to and from PDF format, maintaining the original formatting is crucial for professional presentations and document integrity. Here are 10 essential tips to ensure your PDFs look exactly as intended.</p>
				
				<h2>1. Use High-Quality Source Files</h2>
				<p>Always start with the best possible source material. If converting from Word, Excel, or PowerPoint, ensure your original document uses:</p>
				<ul>
					<li>Standard fonts (Arial, Times New Roman, Calibri)</li>
					<li>Consistent spacing and margins</li>
					<li>High-resolution images (300 DPI minimum)</li>
					<li>Proper table formatting</li>
				</ul>
				
				<h2>2. Choose the Right Conversion Tool</h2>
				<p>Not all PDF converters are created equal. Our Easy2Convert tool is specifically designed to:</p>
				<ul>
					<li>Preserve exact font rendering</li>
					<li>Maintain table structures</li>
					<li>Keep image quality intact</li>
					<li>Preserve page layouts</li>
				</ul>
				
				<h2>Conclusion</h2>
				<p>By following these tips, you can ensure your PDF conversions maintain the highest quality and formatting integrity. Our Easy2Convert tool implements these best practices automatically, giving you professional results every time.</p>
			`,
			relatedPosts: [2, 3, 4]
		},
		2: {
			id: 2,
			title: 'Best Settings for Word → PDF',
			excerpt: 'Choose the right export options in Word and our tool to get pixel‑perfect PDFs.',
			date: '2025-08-03',
			author: 'Easy2Convert Team',
			readTime: '4 min read',
			tags: ['word', 'pdf', 'settings'],
			content: `
				<h2>Introduction</h2>
				<p>Converting Word documents to PDF requires careful attention to settings to ensure the best possible output quality. This guide covers the optimal settings for both Microsoft Word and our Easy2Convert tool.</p>
				
				<h2>Microsoft Word Settings</h2>
				<h3>Document Preparation</h3>
				<p>Before converting, optimize your Word document:</p>
				<ul>
					<li>Use standard fonts (Arial, Times New Roman, Calibri)</li>
					<li>Set consistent margins (1 inch all around)</li>
					<li>Use paragraph spacing instead of multiple line breaks</li>
					<li>Embed fonts if using custom typefaces</li>
				</ul>
				
				<h2>Conclusion</h2>
				<p>By following these settings and best practices, you can achieve professional-quality PDF conversions from Word documents. Our Easy2Convert tool automatically applies many of these optimizations.</p>
			`,
			relatedPosts: [1, 3, 4]
		},
		3: {
			id: 3,
			title: 'Using OCR to Extract Text Accurately',
			excerpt: 'When to enable OCR, language packs, and how to review results for scanned documents.',
			date: '2025-07-26',
			author: 'Easy2Convert Team',
			readTime: '6 min read',
			tags: ['ocr', 'tips', 'text-extraction'],
			content: `
				<h2>Introduction</h2>
				<p>Optical Character Recognition (OCR) technology has revolutionized how we handle scanned documents and images. This guide explains when and how to use OCR effectively for accurate text extraction.</p>
				
				<h2>What is OCR?</h2>
				<p>OCR (Optical Character Recognition) is technology that converts images containing text into machine-readable text. It's essential for:</p>
				<ul>
					<li>Scanned documents</li>
					<li>Images with text</li>
					<li>PDFs that are image-based</li>
					<li>Handwritten notes (with advanced OCR)</li>
				</ul>
				
				<h2>Conclusion</h2>
				<p>OCR technology makes scanned documents searchable and editable, but success depends on proper preparation and review. Our Easy2Convert tool provides advanced OCR capabilities with multiple language support.</p>
			`,
			relatedPosts: [1, 2, 4]
		},
		4: {
			id: 4,
			title: 'Converting Large Excel Files Reliably',
			excerpt: 'Optimize big spreadsheets and avoid timeouts with these quick adjustments.',
			date: '2025-07-18',
			author: 'Easy2Convert Team',
			readTime: '5 min read',
			tags: ['excel', 'tips', 'large-files'],
			content: `
				<h2>Introduction</h2>
				<p>Large Excel files can be challenging to convert to PDF due to their size and complexity. This guide provides strategies to ensure reliable conversion of even the largest spreadsheets while maintaining data integrity and formatting.</p>
				
				<h2>Understanding Excel File Sizes</h2>
				<p>Several factors contribute to large Excel file sizes:</p>
				<ul>
					<li><strong>Data Volume:</strong> Large numbers of rows and columns</li>
					<li><strong>Formulas:</strong> Complex calculations and references</li>
					<li><strong>Images and Charts:</strong> Embedded graphics and visualizations</li>
					<li><strong>Formatting:</strong> Extensive cell formatting and styles</li>
				</ul>
				
				<h2>Conclusion</h2>
				<p>Converting large Excel files to PDF requires careful preparation and the right tools. Our Easy2Convert tool is specifically designed to handle large files efficiently while maintaining data integrity.</p>
			`,
			relatedPosts: [1, 2, 3]
		}
	}

	useEffect(() => {
		// Simulate loading - easy to replace with API call later
		setTimeout(() => {
			const foundPost = staticPosts[id]
			if (foundPost) {
				setPost(foundPost)
			}
			setLoading(false)
		}, 500)
	}, [id])

	if (loading) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
					<p className="text-slate-600">Loading article...</p>
				</div>
			</div>
		)
	}

	if (!post) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold text-slate-900 mb-4">Article Not Found</h1>
					<p className="text-slate-600 mb-6">The article you're looking for doesn't exist.</p>
					<Link to="/blog" className="text-blue-600 hover:text-blue-700 font-medium">
						← Back to Blog
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
			{/* Header */}
			<div className="bg-white border-b border-slate-200">
				<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
					<Link to="/blog" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
						<ArrowLeft className="h-4 w-4" />
						Back to Blog
					</Link>
					
					<div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
						<div className="flex items-center gap-2">
							<Calendar className="h-4 w-4" />
							<span>{new Date(post.date).toLocaleDateString()}</span>
						</div>
						<div className="flex items-center gap-2">
							<User className="h-4 w-4" />
							<span>{post.author}</span>
						</div>
						<div className="flex items-center gap-2">
							<Clock className="h-4 w-4" />
							<span>{post.readTime}</span>
						</div>
					</div>
					
					<h1 className="text-4xl font-bold text-slate-900 mb-4">{post.title}</h1>
					<p className="text-xl text-slate-600 mb-6">{post.excerpt}</p>
					
					<div className="flex items-center gap-4">
						<div className="flex gap-2">
							{post.tags.map(tag => (
								<span key={tag} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
									<Tag className="h-3 w-3" /> {tag}
								</span>
							))}
						</div>
						<div className="flex gap-2">
							<button className="p-2 text-slate-400 hover:text-slate-600 transition">
								<Share2 className="h-4 w-4" />
							</button>
							<button className="p-2 text-slate-400 hover:text-slate-600 transition">
								<Bookmark className="h-4 w-4" />
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Content */}
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="bg-white rounded-xl p-8 shadow-sm">
					<div 
						className="prose prose-slate max-w-none"
						dangerouslySetInnerHTML={{ __html: post.content }}
					/>
				</div>
			</div>

			{/* Related Posts */}
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<h2 className="text-2xl font-bold text-slate-900 mb-6">Related Articles</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{post.relatedPosts.map(relatedId => {
						const relatedPost = staticPosts[relatedId]
						if (!relatedPost) return null
						
						return (
							<Link 
								key={relatedId} 
								to={`/blog/${relatedId}`}
								className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-lg transition"
							>
								<div className="text-sm text-slate-500 mb-2">
									{new Date(relatedPost.date).toLocaleDateString()}
								</div>
								<h3 className="text-lg font-semibold text-slate-900 mb-2">{relatedPost.title}</h3>
								<p className="text-slate-600 mb-4">{relatedPost.excerpt}</p>
								<div className="text-blue-600 hover:text-blue-700 font-medium">
									Read more →
								</div>
							</Link>
						)
					})}
				</div>
			</div>
		</div>
	)
}
