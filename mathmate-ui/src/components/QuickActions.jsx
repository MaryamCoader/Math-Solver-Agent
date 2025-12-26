import { Calculator, FunctionSquare, PieChart, TrendingUp, BookOpen, Shapes } from 'lucide-react'

const quickActions = [
  {
    label: 'Solve Equation',
    example: 'Solve 3x² - 12x = 0',
    icon: Calculator,
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-500/10 to-cyan-500/10',
  },
  {
    label: 'Simplify',
    example: 'Simplify (x² - 9)/(x - 3)',
    icon: FunctionSquare,
    gradient: 'from-purple-500 to-pink-500',
    bgGradient: 'from-purple-500/10 to-pink-500/10',
  },
  {
    label: 'Derivative',
    example: 'Find the derivative of f(x) = x³ + 2x² - 5x + 1',
    icon: TrendingUp,
    gradient: 'from-orange-500 to-red-500',
    bgGradient: 'from-orange-500/10 to-red-500/10',
  },
  {
    label: 'Integral',
    example: 'Calculate the integral of sin(x)cos(x) dx',
    icon: PieChart,
    gradient: 'from-green-500 to-emerald-500',
    bgGradient: 'from-green-500/10 to-emerald-500/10',
  },
  {
    label: 'Word Problem',
    example: 'A train travels 120 km in 2 hours. What is its average speed in m/s?',
    icon: BookOpen,
    gradient: 'from-indigo-500 to-violet-500',
    bgGradient: 'from-indigo-500/10 to-violet-500/10',
  },
  {
    label: 'Geometry',
    example: 'Find the area of a circle with radius 7 cm',
    icon: Shapes,
    gradient: 'from-pink-500 to-rose-500',
    bgGradient: 'from-pink-500/10 to-rose-500/10',
  },
]

function QuickActions({ onSelectAction }) {
  return (
    <div className="w-full max-w-3xl fade-in">
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center font-medium">
        Quick Start - Click any example
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              onClick={() => onSelectAction(action.example)}
              className={`group relative flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-br ${action.bgGradient} dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50 hover:border-transparent transition-all duration-300 text-left card-hover overflow-hidden`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

              {/* Icon */}
              <div className={`relative flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-5 h-5 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 relative">
                <p className={`font-semibold text-gray-800 dark:text-gray-200 group-hover:bg-gradient-to-r group-hover:${action.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300`}>
                  {action.label}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                  {action.example}
                </p>
              </div>

              {/* Arrow indicator */}
              <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2 transition-all duration-300">
                <svg className={`w-5 h-5 bg-gradient-to-r ${action.gradient} bg-clip-text text-transparent`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default QuickActions
