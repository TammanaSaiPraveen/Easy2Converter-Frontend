import { Link } from 'react-router-dom'
import { cn } from '../lib/cn'

export default function ToolCard({ to = '#', title, description, Icon, accentClasses = 'bg-blue-100 text-blue-600', popular }) {
  return (
    <Link
      to={to}
              className="group relative block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:ring-offset-2 overflow-hidden hover-lift"
    >
      {/* Popular badge */}
      {popular && (
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-sm">
            Popular
          </span>
        </div>
      )}
      
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50/0 to-sky-50/0 group-hover:from-sky-50/50 group-hover:to-sky-100/50 transition-all duration-500 rounded-2xl"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        <div className={cn(
          'mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-md group-hover:rotate-3',
          accentClasses
        )}>
          {Icon ? <Icon className="h-8 w-8" /> : null}
        </div>
        
        <h3 className="mb-3 text-center text-lg font-bold text-slate-900 group-hover:text-slate-700 transition-colors duration-200">
          {title}
        </h3>
        
        <p className="text-center text-sm leading-6 text-slate-600 group-hover:text-slate-700 transition-colors duration-200 min-h-[48px]">
          {description}
        </p>
        
        <div className="mt-4 flex-1" />

        {/* Enhanced hover indicator */}
        <div className="flex justify-center">
          <div className="h-1 w-0 bg-gradient-to-r from-sky-500 to-sky-400 rounded-full transition-all duration-300 group-hover:w-12 group-hover:shadow-sm"></div>
        </div>
        
        {/* Arrow indicator */}
        <div className="mt-3 flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="text-sky-500 group-hover:translate-x-1 transition-transform duration-300">
            →
          </div>
        </div>
      </div>
    </Link>
  )
}


