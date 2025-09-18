import { useState, useEffect } from 'react'
import { buildApiUrl } from '../config/api.js'

export default function TestConnection() {
  const [testResults, setTestResults] = useState([])
  const [isTesting, setIsTesting] = useState(false)

  const addResult = (test, status, message) => {
    setTestResults(prev => [...prev, { test, status, message, timestamp: new Date().toISOString() }])
  }

  const runTests = async () => {
    setIsTesting(true)
    setTestResults([])

    // Test 1: Basic connectivity
    try {
      addResult('Basic Connectivity', 'testing', 'Testing connection to backend...')
      const response = await fetch(buildApiUrl('/health'), {
        method: 'GET',
        signal: AbortSignal.timeout(5000)
      })
      
      if (response.ok) {
        const data = await response.json()
        addResult('Basic Connectivity', 'success', `Backend is running. Uptime: ${Math.round(data.uptime)}s`)
      } else {
        addResult('Basic Connectivity', 'error', `HTTP ${response.status}: ${response.statusText}`)
      }
    } catch (error) {
      addResult('Basic Connectivity', 'error', `Failed to connect: ${error.message}`)
    }

    // Test 2: Tools endpoint
    try {
      addResult('Tools Endpoint', 'testing', 'Testing tools endpoint...')
      const response = await fetch(buildApiUrl('/api/convert/tools'), {
        method: 'GET',
        signal: AbortSignal.timeout(5000)
      })
      
      if (response.ok) {
        const data = await response.json()
        addResult('Tools Endpoint', 'success', `Found ${data.count} conversion tools`)
      } else {
        addResult('Tools Endpoint', 'error', `HTTP ${response.status}: ${response.statusText}`)
      }
    } catch (error) {
      addResult('Tools Endpoint', 'error', `Failed to fetch tools: ${error.message}`)
    }

    // Test 3: CORS test
    try {
      addResult('CORS Test', 'testing', 'Testing CORS configuration...')
      const response = await fetch(buildApiUrl('/health'), {
        method: 'OPTIONS',
        signal: AbortSignal.timeout(5000)
      })
      
      if (response.ok) {
        addResult('CORS Test', 'success', 'CORS is properly configured')
      } else {
        addResult('CORS Test', 'error', `CORS test failed: ${response.status}`)
      }
    } catch (error) {
      addResult('CORS Test', 'error', `CORS test error: ${error.message}`)
    }

    setIsTesting(false)
  }

  useEffect(() => {
    runTests()
  }, [])

  return (
    <div className="mx-auto max-w-4xl px-5 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Backend Connection Test</h1>
      
      <div className="mb-6">
        <button 
          onClick={runTests}
          disabled={isTesting}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isTesting ? 'Running Tests...' : 'Run Tests Again'}
        </button>
      </div>

      <div className="space-y-4">
        {testResults.map((result, index) => (
          <div 
            key={index}
            className={`p-4 rounded-lg border ${
              result.status === 'success' ? 'bg-green-50 border-green-200' :
              result.status === 'error' ? 'bg-red-50 border-red-200' :
              'bg-yellow-50 border-yellow-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">{result.test}</h3>
                <p className="text-sm text-slate-600">{result.message}</p>
              </div>
              <div className={`px-2 py-1 rounded text-xs font-medium ${
                result.status === 'success' ? 'bg-green-100 text-green-800' :
                result.status === 'error' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {result.status.toUpperCase()}
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2">{result.timestamp}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-slate-50 rounded-lg">
        <h3 className="font-semibold text-slate-900 mb-2">Troubleshooting Tips:</h3>
        <ul className="text-sm text-slate-600 space-y-1">
          <li>• Ensure the backend is running on port 5000</li>
          <li>• Check that the frontend is running on port 5173</li>
          <li>• Verify no firewall is blocking the connection</li>
          <li>• Check browser console for additional error details</li>
          <li>• Try refreshing the page if tests fail</li>
        </ul>
      </div>
    </div>
  )
} 