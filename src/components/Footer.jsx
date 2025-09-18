import { Link } from 'react-router-dom'
import logo from '../assets/logo2.jpg'
import { 
  FileText, 
  Shield, 
  Zap, 
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'PDF to Word', href: '/t/pdf-to-word' },
    { name: 'Word to PDF', href: '/t/word-to-pdf' },
    { name: 'Merge PDF', href: '/t/merge-pdf' },
    { name: 'Compress PDF', href: '/t/compress-pdf' },
  ]

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: Github },
    { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  ]

  return (
    <footer className="bg-gradient-to-br from-sky-900 via-sky-800 to-sky-900 text-white">
             {/* Main Footer Content */}
       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Easy2Convert" className="h-10 w-auto object-contain" />
              <div>
                <h3 className="text-xl font-bold">Easy2Convert</h3>
                <p className="text-sm text-slate-300">Professional File Conversion</p>
              </div>
            </div>
             <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Transform your documents with our powerful online conversion tools. 
              Fast, secure, and reliable file conversion.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
                         <h4 className="text-base font-semibold mb-5 text-white">Quick Tools</h4>
             <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-slate-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
                         <h4 className="text-base font-semibold mb-5 text-white">Contact Us</h4>
            <div className="space-y-3">
             <div className="flex items-center gap-2 text-sm text-slate-300">
               <Mail className="h-4 w-4 text-sky-400" />
                <a href="mailto:support@easy2convert.com" className="hover:text-white transition-colors">
                  support@easy2convert.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
               <Phone className="h-4 w-4 text-sky-400" />
                <a href="tel:+91-7799559571" className="hover:text-white transition-colors">
                  +91 7799559571
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-300">
               <MapPin className="h-4 w-4 text-sky-400" />
                <span>Hyderabad, India</span>
              </div>
            </div>
          </div>
        </div>
      </div>

             {/* Bottom Footer */}
       <div className="border-t border-sky-700 bg-sky-900">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-slate-400">
              © {currentYear} Easy2Convert. All rights reserved.
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm">
              <Link to="/about" className="text-slate-400 hover:text-white transition-colors duration-200">
                About Us
              </Link>
              <Link to="/contact" className="text-slate-400 hover:text-white transition-colors duration-200">
                Contact
              </Link>
              <Link to="/privacy" className="text-slate-400 hover:text-white transition-colors duration-200">
                Privacy
              </Link>
              <Link to="/terms" className="text-slate-400 hover:text-white transition-colors duration-200">
                Terms
              </Link>
            </div>
        </div>
        </div>
      </div>
    </footer>
  )
}


