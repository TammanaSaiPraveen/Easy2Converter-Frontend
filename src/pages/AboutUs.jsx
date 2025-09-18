import { 
  FileText, 
  Shield, 
  Zap, 
  Users, 
  Award, 
  Globe, 
  Target, 
  Heart,
  CheckCircle,
  Star,
  TrendingUp,
  Clock
} from 'lucide-react'

export default function AboutUs() {
  const stats = [
    { icon: FileText, value: '10M+', label: 'Files Converted', color: 'text-blue-400' },
    { icon: Users, value: '500K+', label: 'Happy Users', color: 'text-green-400' },
    { icon: Globe, value: '150+', label: 'Countries Served', color: 'text-purple-400' },
    { icon: Clock, value: '99.9%', label: 'Uptime', color: 'text-orange-400' },
  ]

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'Your files are encrypted and automatically deleted after processing.',
      color: 'text-blue-500'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Our optimized algorithms ensure your files are converted in seconds.',
      color: 'text-yellow-500'
    },
    {
      icon: Heart,
      title: 'User-Centric',
      description: 'Every feature is designed with our users in mind.',
      color: 'text-red-500'
    },
    {
      icon: Target,
      title: 'Quality Assured',
      description: 'We maintain the highest quality standards for your converted files.',
      color: 'text-green-500'
    }
  ]

  // Team section removed per request

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-white to-sky-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              About{' '}
              <span className="bg-gradient-to-r from-sky-600 to-sky-400 bg-clip-text text-transparent">
                Easy2Convert
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600 sm:text-xl max-w-3xl mx-auto">
              We're on a mission to make file conversion simple, secure, and accessible to everyone. 
              From students to professionals, we help millions convert their documents every day.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-3xl font-bold ${stat.color} mb-2`}>
                  <stat.icon className="h-8 w-8 mx-auto mb-2" />
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  Easy2Convert was born from a simple frustration: the need for a reliable, 
                  user-friendly file conversion tool that actually works. In 2021, our founder 
                  was working on a project that required converting hundreds of 
                  PDFs to Word documents.
                </p>
                <p>
                  After trying countless online tools that were either too slow, too expensive, 
                  or too complicated, he decided to build something better. What started as a 
                  personal project quickly grew into a tool that thousands of people rely on daily.
                </p>
                <p>
                  Today, we're proud to serve users from over 150 countries, processing millions 
                  of files while maintaining the highest standards of security and quality.
                </p>
              </div>
            </div>
              <div className="relative">
               <div className="aspect-square bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl p-8 text-white">
                <div className="h-full flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-lg leading-relaxed">
                    "To democratize file conversion by providing professional-grade tools 
                    that are accessible, secure, and easy to use for everyone."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
              Our Values
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              These core principles guide everything we do and every decision we make.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                <div className={`${value.color} mb-4`}>
                  <value.icon className="h-12 w-12 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section removed */}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-sky-600 via-sky-500 to-sky-600">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl text-sky-100 mb-8">
            Join millions of users who trust Easy2Convert for their file conversion needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-lg font-semibold text-sky-600 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              Start Converting Now
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-4 text-lg font-semibold text-white hover:bg-white hover:text-sky-600 transition-all duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
