import { useMemo, useState, useEffect } from 'react'
import FileUpload from '../components/FileUpload.jsx'
import FileActions from '../components/FileActions.jsx'
import FileViewer from '../components/FileViewer.jsx'
import { ConverterButton } from '../components/ConverterButton.jsx'
import { ArrowLeft, FileUp, CheckCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { buildApiUrl } from '../config/api.js'
import { setApiBase, getApiBase } from '../config/api.js'

const TOOL_CONFIG = {
  'pdf-to-word': {
    title: 'PDF to Word',
    description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.',
    accept: '.pdf',
    target: 'DOCX',
  },
  'word-to-pdf': {
    title: 'Word to PDF',
    description: 'Make DOC and DOCX files easy to read by converting them to PDF.',
    accept: '.doc,.docx',
    target: 'PDF',
  },
  'pdf-to-powerpoint': {
    title: 'PDF to PowerPoint',
    description: 'Turn your PDF files into easy to edit PPT and PPTX slideshows.',
    accept: '.pdf',
    target: 'PPTX',
  },
  'powerpoint-to-pdf': {
    title: 'PowerPoint to PDF',
    description: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.',
    accept: '.ppt,.pptx',
    target: 'PDF',
  },
  'pdf-to-excel': {
    title: 'PDF to Excel',
    description: 'Pull data straight from PDFs into Excel spreadsheets in seconds.',
    accept: '.pdf',
    target: 'XLSX',
  },
  'excel-to-pdf': {
    title: 'Excel to PDF',
    description: 'Make Excel spreadsheets easy to read by converting them to PDF.',
    accept: '.xls,.xlsx',
    target: 'PDF',
  },
  'jpg-to-pdf': {
    title: 'JPG to PDF',
    description: 'Convert JPG images to PDF in seconds. Easily adjust orientation and margins.',
    accept: '.jpg,.jpeg,.png,.gif,.bmp',
    target: 'PDF',
  },
  'pdf-to-jpg': {
    title: 'PDF to JPG',
    description: 'Convert each PDF page into a JPG or extract images contained in a PDF.',
    accept: '.pdf',
    target: 'JPG',
  },
  'merge-pdf': {
    title: 'Merge PDF',
    description: 'Combine multiple PDF files into one document.',
    accept: '.pdf',
    target: 'PDF',
  },
  'compress-pdf': {
    title: 'Compress PDF',
    description: 'Reduce PDF file size while maintaining quality.',
    accept: '.pdf',
    target: 'PDF',
  },
  // Optimize
  'optimize-pdf': {
    title: 'Optimize PDF',
    description: 'Reduce file size while optimizing for maximal PDF quality.',
    accept: '.pdf',
    actionLabel: 'Compress PDF',
  },
  'split-pdf': {
    title: 'Split PDF',
    description: 'Separate one page or a whole set for easy conversion into independent PDF files.',
    accept: '.pdf',
    actionLabel: 'Split PDF',
  },
  'organize-pdf': {
    title: 'Organize PDF',
    description: 'Sort, reorder, or delete pages to arrange your PDF however you like.',
    accept: '.pdf',
    actionLabel: 'Organize',
  },
  // Edit
  'edit-pdf': {
    title: 'Edit PDF',
    description: 'Add text, images, shapes, or annotations to your PDF.',
    accept: '.pdf',
    actionLabel: 'Start editing',
  },
  'watermark-pdf': {
    title: 'Watermark',
    description: 'Stamp an image or text over your PDF in seconds.',
    accept: '.pdf',
    actionLabel: 'Add watermark',
  },
  'rotate-pdf': {
    title: 'Rotate PDF',
    description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once!',
    accept: '.pdf',
    actionLabel: 'Rotate',
  },
  'page-numbers': {
    title: 'Page numbers',
    description: 'Add page numbers to PDFs with ease. Choose positions, dimensions, typography.',
    accept: '.pdf',
    actionLabel: 'Add numbers',
  },
  'html-to-pdf': {
    title: 'HTML to PDF',
    description: 'Convert webpages in HTML to PDF with a click.',
    accept: '.html,.htm',
    actionLabel: 'Convert to PDF',
  },
  'sign-pdf': {
    title: 'Sign PDF',
    description: 'Sign yourself or request electronic signatures from others.',
    accept: '.pdf,.jpg,.jpeg,.png',
    actionLabel: 'Sign PDF',
  },
  'unlock-pdf': {
    title: 'Unlock PDF',
    description: 'Remove password protection from your PDF files.',
    accept: '.pdf',
    actionLabel: 'Unlock PDF',
  },
  'protect-pdf': {
    title: 'Protect PDF',
    description: 'Add password protection to your PDF files.',
    accept: '.pdf',
    actionLabel: 'Protect PDF',
  },
  'repair-pdf': {
    title: 'Repair PDF',
    description: 'Repair a damaged PDF and recover data from corrupt files.',
    accept: '.pdf',
    actionLabel: 'Repair',
  },
  'pdf-to-pdfa': {
    title: 'PDF to PDF/A',
    description: 'Transform your PDF to PDF/A for long‑term archiving.',
    accept: '.pdf',
    actionLabel: 'Convert to PDF/A',
  },
  'scan-to-pdf': {
    title: 'Scan to PDF',
    description: 'Capture document scans from your device and send them instantly to your browser.',
    accept: '.png,.jpg,.jpeg,.pdf',
    actionLabel: 'Scan',
  },
  'remove-pages': {
    title: 'Remove pages',
    description: 'Remove specific pages from your PDF document.',
    accept: '.pdf',
    actionLabel: 'Remove pages',
  },
  'extract-pages': {
    title: 'Extract pages',
    description: 'Extract specific pages from your PDF into a new document.',
    accept: '.pdf',
    actionLabel: 'Extract',
  },
  // Security
  'unlock-pdf': {
    title: 'Unlock PDF',
    description: 'Remove PDF password security, giving you the freedom to use your PDFs as you want.',
    accept: '.pdf',
    actionLabel: 'Unlock',
  },
  'protect-pdf': {
    title: 'Protect PDF',
    description: 'Protect PDF files with a password and restrict access.',
    accept: '.pdf',
    actionLabel: 'Protect',
  },
  'ocr-pdf': {
    title: 'OCR PDF',
    description: 'Convert scanned PDF into searchable and selectable documents.',
    accept: '.pdf,.png,.jpg,.jpeg',
    actionLabel: 'Run OCR',
  },
  'redact-pdf': {
    title: 'Redact PDF',
    description: 'Permanently remove sensitive information from a PDF.',
    accept: '.pdf',
    actionLabel: 'Redact',
  },
  'compare-pdf': {
    title: 'Compare PDF',
    description: 'Show a side-by-side document comparison and easily spot changes.',
    accept: '.pdf',
    actionLabel: 'Compare',
  },
  'crop-pdf': {
    title: 'Crop PDF',
    description: 'Crop margins of PDF documents or select specific areas.',
    accept: '.pdf',
    actionLabel: 'Crop',
  },
}

export default function ToolPage() {
  const { slug } = useParams()
  const config = useMemo(() => TOOL_CONFIG[slug] ?? TOOL_CONFIG['pdf-to-word'], [slug])
  const [file, setFile] = useState(null)
  const [files, setFiles] = useState([])
  const [splitRanges, setSplitRanges] = useState('')
  const [pageOrder, setPageOrder] = useState('')
  const [editNote, setEditNote] = useState('')
  const [watermarkText, setWatermarkText] = useState('WATERMARK')
  const [watermarkOpacity, setWatermarkOpacity] = useState(0.15)
  const [signX, setSignX] = useState(50)
  const [signY, setSignY] = useState(50)
  const [signScale, setSignScale] = useState(0.5)
  const [pdfFile, setPdfFile] = useState(null)
  const [signatureFile, setSignatureFile] = useState(null)
  const [signStep, setSignStep] = useState(1) // 1: PDF upload, 2: Signature upload
  const [rotation, setRotation] = useState(90) // Default 90 degrees clockwise
  const [password, setPassword] = useState('')
  const [userPassword, setUserPassword] = useState('')
  const [ownerPassword, setOwnerPassword] = useState('')
  const [allowPrinting, setAllowPrinting] = useState(true)
  const [allowModifying, setAllowModifying] = useState(false)
  const [allowCopying, setAllowCopying] = useState(false)
  const [allowAnnotating, setAllowAnnotating] = useState(false)
  const [allowFillingForms, setAllowFillingForms] = useState(false)
  const [allowContentAccessibility, setAllowContentAccessibility] = useState(false)
  const [allowDocumentAssembly, setAllowDocumentAssembly] = useState(false)
  const [isConverting, setIsConverting] = useState(false)
  const [convertedFile, setConvertedFile] = useState(null)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [conversionProgress, setConversionProgress] = useState('')
  const [uploadPercent, setUploadPercent] = useState(0)
  const [comparePreviews, setComparePreviews] = useState([null, null])

  useEffect(() => {
    // Initialize API base URL
    if (!getApiBase()) {
      setApiBase('http://localhost:5000')
    }
  }, [])

  // Generate side-by-side previews for Compare PDF
  useEffect(() => {
    if (slug !== 'compare-pdf') return
    const valid = (files || []).filter(f => f && f.name).slice(0, 2)
    const urls = valid.map(f => URL.createObjectURL(f))
    setComparePreviews([urls[0] || null, urls[1] || null])
    return () => {
      urls.forEach(u => { if (u) URL.revokeObjectURL(u) })
    }
  }, [files, slug])

  const startConvert = async () => {
    // For merge-pdf allow one or more files (single file passes through)
    if (slug === 'merge-pdf') {
      const validFiles = (files || []).filter(f => f && f.name)
      if (validFiles.length < 1) {
        alert('Please select at least one PDF file')
        return
      }
    } else if (slug === 'compare-pdf') {
      const validFiles = (files || []).filter(f => f && f.name)
      if (validFiles.length < 2) { alert('Please select two PDF files to compare'); return }
    } else if (slug === 'split-pdf') {
      if (!file) { alert('Please select a PDF file to split'); return }
      if (!splitRanges.trim()) { alert('Please enter page ranges, e.g., 1,3-5'); return }
    } else if (slug === 'organize-pdf') {
      if (!file) { alert('Please select a PDF file to organize'); return }
      if (!pageOrder.trim()) { alert('Please enter page order, e.g., 3,1,2'); return }
    } else if (slug === 'edit-pdf') {
      if (!file) { alert('Please select a PDF file to edit'); return }
    } else if (slug === 'watermark-pdf') {
      if (!file) { alert('Please select a PDF file to watermark'); return }
    } else if (slug === 'sign-pdf') {
      if (!pdfFile) { alert('Please select a PDF file to sign'); return }
      if (!signatureFile) { alert('Please select a signature image file'); return }
    } else if (slug === 'rotate-pdf') {
      if (!file) { alert('Please select a PDF file to rotate'); return }
    } else if (slug === 'unlock-pdf') {
      if (!file) { alert('Please select a PDF file to unlock'); return }
    } else if (slug === 'protect-pdf') {
      if (!file) { alert('Please select a PDF file to protect'); return }
      if (!password.trim()) { alert('Please enter a password to protect the PDF'); return }
    } else if (slug === 'scan-to-pdf') {
      const validFiles = (files || []).filter(f => f && f.name)
      if (validFiles.length < 1) { alert('Please select one or more images'); return }
    } else if (!file) {
      console.error('No file selected for conversion')
      return
    }
    
    if (slug === 'merge-pdf') {
      const validFiles = (files || []).filter(f => f && f.name)
      console.log('Starting conversion (merge-pdf):', {
        tool: slug,
        fileCount: validFiles.length,
        fileNames: validFiles.map(f => f.name)
      })
    } else if (slug === 'sign-pdf') {
      console.log('Starting conversion (sign-pdf):', {
        tool: slug,
        pdfFileName: pdfFile?.name,
        pdfFileSize: pdfFile?.size,
        pdfFileType: pdfFile?.type,
        signatureFileName: signatureFile?.name,
        signatureFileSize: signatureFile?.size,
        signatureFileType: signatureFile?.type
      })
    } else {
    console.log('Starting conversion:', {
      tool: slug,
        fileName: file?.name,
        fileSize: file?.size,
        fileType: file?.type
      })
    }
    
    setIsConverting(true)
    setConversionProgress('Initializing conversion...')
    
    try {
      const formData = new FormData()
      if (slug === 'merge-pdf') {
        const validFiles = (files || []).filter(f => f && f.name)
        validFiles.forEach(f => formData.append('files', f))
        try {
          const order = validFiles.map(f => f.name)
          formData.append('order', JSON.stringify(order))
        } catch {}
      } else if (slug === 'compare-pdf') {
        const validFiles = (files || []).filter(f => f && f.name).slice(0,2)
        validFiles.forEach(f => formData.append('files', f))
      } else if (slug === 'split-pdf') {
        formData.append('files', file)
        formData.append('ranges', splitRanges.trim())
      } else if (slug === 'organize-pdf') {
        formData.append('files', file)
        formData.append('pageOrder', pageOrder.trim())
      } else if (slug === 'edit-pdf') {
        formData.append('files', file)
        if (editNote.trim()) formData.append('note', editNote.trim())
      } else if (slug === 'watermark-pdf') {
        formData.append('files', file)
        formData.append('watermarkText', watermarkText)
        formData.append('watermarkOpacity', watermarkOpacity.toString())
      } else if (slug === 'sign-pdf') {
        formData.append('files', pdfFile)
        formData.append('files', signatureFile)
        formData.append('signX', signX.toString())
        formData.append('signY', signY.toString())
        formData.append('signScale', signScale.toString())
      } else if (slug === 'rotate-pdf') {
        formData.append('files', file)
        formData.append('rotation', rotation.toString())
      } else if (slug === 'unlock-pdf') {
        formData.append('files', file)
        if (password.trim()) formData.append('password', password.trim())
      } else if (slug === 'protect-pdf') {
        formData.append('files', file)
        formData.append('password', password.trim())
        if (userPassword.trim()) formData.append('userPassword', userPassword.trim())
        if (ownerPassword.trim()) formData.append('ownerPassword', ownerPassword.trim())
        formData.append('allowPrinting', allowPrinting.toString())
        formData.append('allowModifying', allowModifying.toString())
        formData.append('allowCopying', allowCopying.toString())
        formData.append('allowAnnotating', allowAnnotating.toString())
        formData.append('allowFillingForms', allowFillingForms.toString())
        formData.append('allowContentAccessibility', allowContentAccessibility.toString())
        formData.append('allowDocumentAssembly', allowDocumentAssembly.toString())
      } else if (slug === 'scan-to-pdf') {
        const validFiles = (files || []).filter(f => f && f.name)
        validFiles.forEach(f => formData.append('files', f))
      } else if (slug === 'redact-pdf') {
        formData.append('files', file)
        if (window.__redactKeywords && window.__redactKeywords.trim()) formData.append('keywords', window.__redactKeywords.trim())
        if (window.__redactRectsJson && window.__redactRectsJson.trim()) formData.append('rectsJson', window.__redactRectsJson.trim())
        if (window.__redactPages && window.__redactPages.trim()) formData.append('pages', window.__redactPages.trim())
      } else if (slug === 'crop-pdf') {
        formData.append('files', file)
        if (window.__cropJson && window.__cropJson.trim()) formData.append('cropJson', window.__cropJson.trim())
        if (window.__cropPages && window.__cropPages.trim()) formData.append('pages', window.__cropPages.trim())
      } else {
      formData.append('files', file)
      }
      // Always prefer high fidelity conversion on backend
      formData.append('qualityMode', 'true')

      // Always use the selected tool endpoint
      const apiUrl = buildApiUrl('/api/convert/:tool', { tool: slug })
      console.log('Sending request to:', apiUrl)
      if (slug === 'merge-pdf') {
        // Already logged above
      } else if (slug === 'sign-pdf') {
        console.log('File details:', { 
          pdfFile: { name: pdfFile?.name, size: pdfFile?.size, type: pdfFile?.type },
          signatureFile: { name: signatureFile?.name, size: signatureFile?.size, type: signatureFile?.type }
        })
      } else {
        console.log('File details:', { name: file?.name, size: file?.size, type: file?.type })
      }

      setConversionProgress('Uploading file to server... 0%')

      const uploadWithProgress = (url, data, onProgress, timeoutMs = 60000) => {
        return new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest()
          xhr.open('POST', url, true)
          xhr.responseType = 'json'
          xhr.timeout = timeoutMs
          xhr.upload.onprogress = (e) => {
            if (e.lengthComputable && typeof onProgress === 'function') {
              const pct = Math.round((e.loaded / e.total) * 100)
              onProgress(pct)
            }
          }
          xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) {
              const status = xhr.status
              let raw
              try {
                // Try to get response first (for JSON)
                raw = xhr.response
                if (!raw && xhr.responseType === 'json') {
                  // If response is null but responseType is json, try responseText
                  raw = xhr.responseText
                }
              } catch (e) {
                // If response access fails, use responseText
                raw = xhr.responseText
              }
              
              const safeParse = (val) => {
                if (typeof val === 'object' && val !== null) return val
                try { return val ? JSON.parse(val) : {} } catch { return {} }
              }
              if (status >= 200 && status < 300) {
                resolve(safeParse(raw))
              } else {
                const errData = safeParse(raw)
                const msg = errData?.message || errData?.error || `HTTP ${status}`
                reject(new Error(msg))
              }
            }
          }
          xhr.ontimeout = () => reject(new Error('Request timed out'))
          xhr.onerror = () => reject(new Error('Network error during upload'))
          xhr.send(data)
        })
      }

      const result = await uploadWithProgress(apiUrl, formData, (pct) => {
        setUploadPercent(pct)
        setConversionProgress(`Uploading file to server... ${pct}%`)
      }, 90000)

      setConversionProgress('Processing conversion...')
      console.log('Conversion result:', result)
      
      let normalizedFile = null
      if (result && Array.isArray(result.files) && result.files.length > 0) {
        normalizedFile = result.files[0]
      } else if (result && result.result && result.result.outputFile && result.sessionId) {
        const output = result.result
        const sessionId = result.sessionId
        const isPdf = String(output.outputFile).toLowerCase().endsWith('.pdf')
        normalizedFile = {
          filename: output.outputFile,
          size: output.fileSize,
          sizeFormatted: `${Math.round((output.fileSize || 0) / 1024)} KB`,
          downloadUrl: `/api/convert/download/${sessionId}/${output.outputFile}`,
          viewUrl: isPdf ? `/api/convert/view/${sessionId}/${output.outputFile}` : null,
          fileInfoUrl: `/api/convert/file-info/${sessionId}/${output.outputFile}`,
          canView: isPdf,
          category: isPdf ? 'pdf' : 'document'
        }
      }

      if (result?.success && normalizedFile) {
        setConversionProgress('Conversion completed successfully!')
        const fileWithPerformance = { 
          ...normalizedFile, 
          performance: result.performance || null,
          qualityMode: result.qualityMode || false,
          processingTime: result.performance?.processingTime || 0
        }
        setConvertedFile(fileWithPerformance)
        console.log('File converted successfully:', fileWithPerformance)
      } else {
        const errorMsg = result?.message || result?.error || 'No converted file received from server'
        throw new Error(errorMsg)
      }
    } catch (error) {
      console.error('Conversion error:', error)
      let errorMessage = 'Conversion failed'
      if (error.name === 'AbortError') {
        errorMessage = 'Request timed out after 2 minutes. Please try again or check if the backend is processing large files.'
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Cannot connect to server. Please check if the backend is running.'
      } else if (error.message.includes('NetworkError')) {
        errorMessage = 'Network error. Please check your internet connection.'
      } else if (error.message) {
        errorMessage = error.message
      }
      alert(`Conversion failed: ${errorMessage}`)
    } finally {
      setIsConverting(false)
      setConversionProgress('')
      setUploadPercent(0)
    }
  }

  const handleView = (file) => {
    setIsViewerOpen(true)
  }

  const handleDownload = (file) => {}

  const handleCloseViewer = () => {
    setIsViewerOpen(false)
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900">
        <ArrowLeft className="h-4 w-4" /> Back to tools
      </Link>


      <div className="mb-6 flex items-start gap-4">
        <div className="h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-sm">
          <FileUp className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-slate-900">{config.title}</h1>
          </div>
          <p className="text-slate-600">{config.description}</p>
        </div>
      </div>

      {!convertedFile ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 shadow-sm">
          {slug === 'merge-pdf' ? (
            <>
              <FileUpload multiple onFilesSelect={setFiles} acceptedTypes={'.pdf'} />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ConverterButton onClick={startConvert} disabled={((files||[]).filter(f=>f&&f.name).length<1) || isConverting} className="min-w-40">
                  {isConverting ? 'Processing…' : 'Merge PDFs'}
                </ConverterButton>
                {isConverting && conversionProgress && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                    {conversionProgress}
                    {uploadPercent > 0 && uploadPercent < 100 && (
                      <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : slug === 'compare-pdf' ? (
            <>
              <FileUpload multiple onFilesSelect={setFiles} acceptedTypes={'.pdf'} />
              {(comparePreviews[0] && comparePreviews[1]) && (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-lg overflow-hidden">
                    <div className="px-3 py-2 text-sm font-medium text-slate-700 bg-slate-50 border-b">Left file</div>
                    <object data={comparePreviews[0]} type="application/pdf" className="w-full" style={{ height: '480px' }}>
                      <iframe src={comparePreviews[0]} className="w-full" style={{ height: '480px' }} title="Left PDF preview" />
                    </object>
                  </div>
                  <div className="border rounded-lg overflow-hidden">
                    <div className="px-3 py-2 text-sm font-medium text-slate-700 bg-slate-50 border-b">Right file</div>
                    <object data={comparePreviews[1]} type="application/pdf" className="w-full" style={{ height: '480px' }}>
                      <iframe src={comparePreviews[1]} className="w-full" style={{ height: '480px' }} title="Right PDF preview" />
                    </object>
                  </div>
                </div>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ConverterButton onClick={startConvert} disabled={((files||[]).filter(f=>f&&f.name).length<2) || isConverting} className="min-w-40">
                  {isConverting ? 'Processing…' : 'Compare'}
                </ConverterButton>
                {isConverting && conversionProgress && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                    {conversionProgress}
                    {uploadPercent > 0 && uploadPercent < 100 && (
                      <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : slug === 'scan-to-pdf' ? (
            <>
              <FileUpload multiple onFilesSelect={setFiles} acceptedTypes={'.jpg,.jpeg,.png'} />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ConverterButton onClick={startConvert} disabled={((files||[]).filter(f=>f&&f.name).length<1) || isConverting} className="min-w-40">
                  {isConverting ? 'Processing…' : 'Scan'}
                </ConverterButton>
                {isConverting && conversionProgress && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                    {conversionProgress}
                    {uploadPercent > 0 && uploadPercent < 100 && (
                      <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : slug === 'split-pdf' ? (
            <>
              <FileUpload onFileSelect={setFile} acceptedTypes={'.pdf'} />
              <div className="mt-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Page ranges (e.g., 1,3-5,8)</label>
                <input
                  type="text"
                  value={splitRanges}
                  onChange={(e) => setSplitRanges(e.target.value)}
                  placeholder="e.g., 1,3-5,8"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          ) : slug === 'organize-pdf' ? (
            <>
              <FileUpload onFileSelect={setFile} acceptedTypes={'.pdf'} />
              <div className="mt-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Page order (e.g., 3,1,2)</label>
                <input
                  type="text"
                  value={pageOrder}
                  onChange={(e) => setPageOrder(e.target.value)}
                  placeholder="e.g., 3,1,2"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          ) : slug === 'edit-pdf' ? (
            <>
              <FileUpload onFileSelect={setFile} acceptedTypes={'.pdf'} />
              <div className="mt-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Note / Watermark text (optional)</label>
                <input
                  type="text"
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  placeholder="Enter a small note to stamp on each page"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </>
          ) : slug === 'watermark-pdf' ? (
            <>
              <FileUpload onFileSelect={setFile} acceptedTypes={'.pdf'} />
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Watermark text</label>
                  <input
                    type="text"
                    value={watermarkText}
                    onChange={(e) => setWatermarkText(e.target.value)}
                    placeholder="Enter watermark text"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Opacity (0.05 - 0.5)</label>
                  <input
                    type="range"
                    min="0.05"
                    max="0.5"
                    step="0.05"
                    value={watermarkOpacity}
                    onChange={(e) => setWatermarkOpacity(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs text-slate-500 mt-1">Current: {watermarkOpacity}</div>
                </div>
              </div>
            </>
          ) : slug === 'sign-pdf' ? (
            <>
              {signStep === 1 ? (
                <>
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                      <h3 className="text-lg font-semibold text-slate-900">Upload PDF File</h3>
                    </div>
                    <FileUpload onFileSelect={setPdfFile} acceptedTypes={'.pdf'} />
                  </div>
                  {pdfFile && (
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={() => setSignStep(2)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Next: Upload Signature →
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">✓</div>
                      <h3 className="text-lg font-semibold text-slate-900">PDF Uploaded</h3>
                      <span className="text-sm text-slate-600">({pdfFile.name})</span>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                      <h3 className="text-lg font-semibold text-slate-900">Upload Signature Image</h3>
                    </div>
                    <FileUpload onFileSelect={setSignatureFile} acceptedTypes={'.jpg,.jpeg,.png'} />
                  </div>
                  
                  {signatureFile && (
                    <div className="mt-4 space-y-4">
                      <div className="text-sm text-slate-600">
                        Adjust the position and size of your signature on the PDF.
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">X Position</label>
                          <input
                            type="number"
                            value={signX}
                            onChange={(e) => setSignX(parseInt(e.target.value) || 50)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Y Position</label>
                          <input
                            type="number"
                            value={signY}
                            onChange={(e) => setSignY(parseInt(e.target.value) || 50)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Scale</label>
                          <input
                            type="number"
                            min="0.1"
                            max="2"
                            step="0.1"
                            value={signScale}
                            onChange={(e) => setSignScale(parseFloat(e.target.value) || 0.5)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSignStep(1)}
                          className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          ← Back to PDF
                        </button>
                      </div>
                    </div>
                  )}
                  
                  {/* Convert button for Sign PDF - only show when both files are uploaded */}
                  {signatureFile && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <ConverterButton onClick={startConvert} disabled={isConverting} className="min-w-40">
                        {isConverting ? 'Processing…' : 'Sign PDF'}
                      </ConverterButton>
                      {isConverting && conversionProgress && (
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                          {conversionProgress}
                          {uploadPercent > 0 && uploadPercent < 100 && (
                            <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </>
          ) : slug === 'rotate-pdf' ? (
            <>
              <FileUpload onFileSelect={setFile} acceptedTypes={'.pdf'} />
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Rotation Angle</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setRotation(90)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        rotation === 90 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      90° Clockwise
                    </button>
                    <button
                      onClick={() => setRotation(180)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        rotation === 180 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      180° Upside Down
                    </button>
                    <button
                      onClick={() => setRotation(270)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        rotation === 270 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      270° Counter-clockwise
                    </button>
                  </div>
                  <div className="text-xs text-slate-500 mt-2">
                    Selected: {rotation}° {rotation === 90 ? 'clockwise' : rotation === 180 ? 'upside down' : 'counter-clockwise'}
                  </div>
                </div>
              </div>
              
              {/* Convert button for Rotate PDF */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ConverterButton onClick={startConvert} disabled={!file || isConverting} className="min-w-40">
                  {isConverting ? 'Processing…' : 'Rotate PDF'}
                </ConverterButton>
                {isConverting && conversionProgress && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                    {conversionProgress}
                    {uploadPercent > 0 && uploadPercent < 100 && (
                      <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : slug === 'unlock-pdf' ? (
            <>
              <FileUpload onFileSelect={setFile} acceptedTypes={'.pdf'} />
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">PDF Password (if protected)</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter PDF password (leave empty if not protected)"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="text-xs text-slate-500 mt-1">
                    Leave empty if the PDF is not password protected
                  </div>
                </div>
              </div>
              
              {/* Convert button for Unlock PDF */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ConverterButton onClick={startConvert} disabled={!file || isConverting} className="min-w-40">
                  {isConverting ? 'Processing…' : 'Unlock PDF'}
                </ConverterButton>
                {isConverting && conversionProgress && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                    {conversionProgress}
                    {uploadPercent > 0 && uploadPercent < 100 && (
                      <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : slug === 'protect-pdf' ? (
            <>
              <FileUpload onFileSelect={setFile} acceptedTypes={'.pdf'} />
              <div className="mt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Password *</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password to protect PDF"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">User Password (optional)</label>
                    <input
                      type="password"
                      value={userPassword}
                      onChange={(e) => setUserPassword(e.target.value)}
                      placeholder="Different password for opening"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Owner Password (optional)</label>
                    <input
                      type="password"
                      value={ownerPassword}
                      onChange={(e) => setOwnerPassword(e.target.value)}
                      placeholder="Different password for permissions"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Permissions</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={allowPrinting}
                        onChange={(e) => setAllowPrinting(e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-slate-700">Allow Printing</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={allowModifying}
                        onChange={(e) => setAllowModifying(e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-slate-700">Allow Modifying</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={allowCopying}
                        onChange={(e) => setAllowCopying(e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-slate-700">Allow Copying</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={allowAnnotating}
                        onChange={(e) => setAllowAnnotating(e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-slate-700">Allow Annotating</span>
                    </label>
                  </div>
                </div>
              </div>
              
              {/* Convert button for Protect PDF */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ConverterButton onClick={startConvert} disabled={!file || !password.trim() || isConverting} className="min-w-40">
                  {isConverting ? 'Processing…' : 'Protect PDF'}
                </ConverterButton>
                {isConverting && conversionProgress && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                    {conversionProgress}
                    {uploadPercent > 0 && uploadPercent < 100 && (
                      <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
          <FileUpload onFileSelect={setFile} acceptedTypes={config.accept} />
          {/* Simple controls for Redact PDF */}
          {slug === 'redact-pdf' && (
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Keywords (comma separated)</label>
                <input type="text" onChange={(e)=>window.__redactKeywords=e.target.value} placeholder="e.g., CONFIDENTIAL, SECRET" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Rects JSON</label>
                <input type="text" onChange={(e)=>window.__redactRectsJson=e.target.value} placeholder='[{"page":1,"x":100,"y":120,"w":200,"h":40}]' className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <p className="text-xs text-slate-500 mt-1">Coordinates from top-left in points.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Pages (optional)</label>
                <input type="text" onChange={(e)=>window.__redactPages=e.target.value} placeholder="e.g., 1,3-5" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
              </div>
            </div>
          )}
          {/* Simple controls for Crop PDF */}
          {slug === 'crop-pdf' && (
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Crop JSON</label>
                <input type="text" onChange={(e)=>window.__cropJson=e.target.value} placeholder='{"x":50,"y":50,"w":500,"h":700}' className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                <p className="text-xs text-slate-500 mt-1">Rectangle to keep (points from top-left).</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Pages (optional)</label>
                <input type="text" onChange={(e)=>window.__cropPages=e.target.value} placeholder="e.g., 1,2-4" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
              </div>
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-3">
                <ConverterButton onClick={startConvert} disabled={(slug==='merge-pdf' ? ((files||[]).filter(f=>f&&f.name).length<1) : slug==='compare-pdf' ? ((files||[]).filter(f=>f&&f.name).length<2) : slug==='scan-to-pdf' ? ((files||[]).filter(f=>f&&f.name).length<1) : slug==='split-pdf' ? (!file || !splitRanges.trim()) : slug==='organize-pdf' ? (!file || !pageOrder.trim()) : slug==='edit-pdf' ? !file : slug==='watermark-pdf' ? !file : slug==='rotate-pdf' ? !file : slug==='unlock-pdf' ? !file : slug==='protect-pdf' ? (!file || !password.trim()) : !file) || isConverting} className="min-w-40 rounded-full bg-sky-600 px-6 py-2 text-white hover:bg-sky-700">
              {isConverting ? 'Processing…' : (config.actionLabel ?? `Convert to ${config.target}`)}
            </ConverterButton>
            {isConverting && conversionProgress && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin"></div>
                {conversionProgress}
                {uploadPercent > 0 && uploadPercent < 100 && (
                  <div className="ml-3 w-40 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all" style={{ width: `${uploadPercent}%` }}></div>
                  </div>
                )}
              </div>
            )}
          </div>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-xl bg-green-50 border border-green-200 p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="flex-1">
                <h3 className="font-semibold text-green-900">Conversion Complete!</h3>
                <p className="text-green-700">Your file has been successfully converted.</p>
              </div>
            </div>
          </div>

          <FileActions file={convertedFile} onView={handleView} onDownload={handleDownload} />

          <div className="text-center">
            <button onClick={() => { 
              setFile(null); 
              setConvertedFile(null); 
              if (slug === 'sign-pdf') {
                setPdfFile(null);
                setSignatureFile(null);
                setSignStep(1);
              }
            }} className="px-6 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">Convert Another File</button>
          </div>
        </div>
      )}

      <FileViewer file={convertedFile} isOpen={isViewerOpen} onClose={handleCloseViewer} onDownload={handleDownload} />

      <p className="mt-3 text-xs text-slate-500">Supported formats: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, PNG</p>
    </div>
  )
}


