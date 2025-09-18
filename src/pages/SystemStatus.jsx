import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, AlertCircle, XCircle, Clock, Activity, Wifi, Server, Database, FileText, RefreshCw, ExternalLink, TrendingUp, TrendingDown } from 'lucide-react'

export default function SystemStatus() {
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Mock data - in a real app, this would come from an API
  const services = [
    {
      id: 'file-conversion',
      name: 'File Conversion Service',
      status: 'operational',
      uptime: '99.98%',
      responseTime: '245ms',
      icon: FileText,
      description: 'Core file conversion functionality'
    },
    {
      id: 'user-authentication',
      name: 'User Authentication',
      status: 'operational',
      uptime: '99.99%',
      responseTime: '89ms',
      icon: Server,
      description: 'User login, registration, and account management'
    },
    {
      id: 'file-storage',
      name: 'File Storage & Processing',
      status: 'operational',
      uptime: '99.95%',
      responseTime: '156ms',
      icon: Database,
      description: 'File upload, storage, and processing systems'
    },
    {
      id: 'api-gateway',
      name: 'API Gateway',
      status: 'operational',
      uptime: '99.97%',
      responseTime: '67ms',
      icon: Wifi,
      description: 'API endpoints and rate limiting'
    }
  ]

  const incidents = [
    {
      id: 1,
      title: 'Scheduled Maintenance - File Conversion Service',
      status: 'resolved',
      severity: 'maintenance',
      startTime: '2024-01-15T02:00:00Z',
      endTime: '2024-01-15T04:00:00Z',
      description: 'Routine maintenance to improve performance and security. All services were restored by 4:00 AM UTC.',
      affectedServices: ['file-conversion'],
      updates: [
        {
          time: '2024-01-15T02:00:00Z',
          message: 'Maintenance started - File conversion service temporarily unavailable'
        },
        {
          time: '2024-01-15T03:30:00Z',
          message: 'Maintenance in progress - Testing systems'
        },
        {
          time: '2024-01-15T04:00:00Z',
          message: 'Maintenance completed - All services operational'
        }
      ]
    },
    {
      id: 2,
      title: 'Increased Response Times - File Storage',
      status: 'resolved',
      severity: 'minor',
      startTime: '2024-01-10T14:30:00Z',
      endTime: '2024-01-10T16:45:00Z',
      description: 'Users experienced slower file uploads and processing times. Issue was resolved by optimizing database queries.',
      affectedServices: ['file-storage'],
      updates: [
        {
          time: '2024-01-10T14:30:00Z',
          message: 'Investigating increased response times for file storage service'
        },
        {
          time: '2024-01-10T15:15:00Z',
          message: 'Identified database performance issue - implementing fix'
        },
        {
          time: '2024-01-10T16:45:00Z',
          message: 'Issue resolved - Response times back to normal'
        }
      ]
    },
    {
      id: 3,
      title: 'API Rate Limiting Issues',
      status: 'resolved',
      severity: 'minor',
      startTime: '2024-01-05T09:00:00Z',
      endTime: '2024-01-05T10:30:00Z',
      description: 'Some users experienced unexpected rate limiting on API endpoints. Configuration was corrected.',
      affectedServices: ['api-gateway'],
      updates: [
        {
          time: '2024-01-05T09:00:00Z',
          message: 'Investigating API rate limiting issues'
        },
        {
          time: '2024-01-05T10:00:00Z',
          message: 'Identified configuration issue - applying fix'
        },
        {
          time: '2024-01-05T10:30:00Z',
          message: 'Issue resolved - API rate limiting working correctly'
        }
      ]
    }
  ]

  const performanceMetrics = [
    {
      name: 'Overall Uptime',
      value: '99.97%',
      trend: 'up',
      change: '+0.02%',
      period: 'Last 30 days'
    },
    {
      name: 'Average Response Time',
      value: '189ms',
      trend: 'down',
      change: '-12ms',
      period: 'Last 30 days'
    },
    {
      name: 'Error Rate',
      value: '0.03%',
      trend: 'down',
      change: '-0.01%',
      period: 'Last 30 days'
    },
    {
      name: 'Active Users',
      value: '2,847',
      trend: 'up',
      change: '+156',
      period: 'Last 24 hours'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'degraded':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'outage':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'maintenance':
        return <Clock className="h-5 w-5 text-blue-500" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational':
        return 'bg-green-100 text-green-800'
      case 'degraded':
        return 'bg-yellow-100 text-yellow-800'
      case 'outage':
        return 'bg-red-100 text-red-800'
      case 'maintenance':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800'
      case 'major':
        return 'bg-orange-100 text-orange-800'
      case 'minor':
        return 'bg-yellow-100 text-yellow-800'
      case 'maintenance':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    })
  }

  const refreshStatus = () => {
    setIsRefreshing(true)
    setTimeout(() => {
      setLastUpdated(new Date())
      setIsRefreshing(false)
    }, 1000)
  }

  const overallStatus = services.every(service => service.status === 'operational') 
    ? 'operational' 
    : services.some(service => service.status === 'outage') 
    ? 'outage' 
    : 'degraded'

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">
                System Status
              </h1>
              <p className="text-xl text-slate-600">
                Real-time status of our services and infrastructure
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-slate-500">Last updated</p>
                <p className="text-sm font-medium text-slate-900">
                  {lastUpdated.toLocaleTimeString()}
                </p>
              </div>
              <button
                onClick={refreshStatus}
                disabled={isRefreshing}
                className="p-2 rounded-lg border border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-colors duration-200 disabled:opacity-50"
              >
                <RefreshCw className={`h-5 w-5 text-slate-600 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overall Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <div className="flex items-center gap-4 mb-4">
            {getStatusIcon(overallStatus)}
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                All Systems {overallStatus === 'operational' ? 'Operational' : overallStatus === 'outage' ? 'Experiencing Issues' : 'Partially Degraded'}
              </h2>
              <p className="text-slate-600">
                {overallStatus === 'operational' 
                  ? 'All services are running normally with no reported issues.'
                  : overallStatus === 'outage'
                  ? 'Some services are experiencing outages. We are actively working to resolve these issues.'
                  : 'Some services are experiencing degraded performance. We are monitoring the situation.'
                }
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {performanceMetrics.map((metric) => (
              <div key={metric.name} className="text-center">
                <p className="text-sm text-slate-500 mb-1">{metric.name}</p>
                <p className="text-2xl font-bold text-slate-900 mb-1">{metric.value}</p>
                <div className="flex items-center justify-center gap-1">
                  {metric.trend === 'up' ? (
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.change}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{metric.period}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Service Status</h2>
          <div className="space-y-4">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <div key={service.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Icon className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{service.name}</h3>
                      <p className="text-sm text-slate-600">{service.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Uptime</p>
                      <p className="font-medium text-slate-900">{service.uptime}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-500">Response</p>
                      <p className="font-medium text-slate-900">{service.responseTime}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(service.status)}
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(service.status)}`}>
                        {service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Recent Incidents */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Recent Incidents</h2>
          <div className="space-y-6">
            {incidents.map((incident) => (
              <div key={incident.id} className="border border-slate-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900">{incident.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(incident.severity)}`}>
                        {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        incident.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-slate-600 mb-3">{incident.description}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span>Started: {formatDate(incident.startTime)}</span>
                      {incident.endTime && <span>Resolved: {formatDate(incident.endTime)}</span>}
                    </div>
                  </div>
                </div>
                
                {/* Incident Updates */}
                <div className="border-t border-slate-200 pt-4">
                  <h4 className="font-medium text-slate-900 mb-3">Updates</h4>
                  <div className="space-y-3">
                    {incident.updates.map((update, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-slate-600">{update.message}</p>
                          <p className="text-sm text-slate-400">{formatDate(update.time)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Resources */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">
              Stay Updated
            </h2>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Get real-time updates on system status, incidents, and maintenance schedules.
              We're committed to transparency and keeping you informed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/help"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                <Activity className="h-4 w-4" />
                Help Center
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors duration-200 font-medium"
              >
                <ExternalLink className="h-4 w-4" />
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
