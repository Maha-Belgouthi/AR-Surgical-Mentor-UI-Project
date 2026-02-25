import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  ...props 
}) => {
  const baseClasses = "font-semibold rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed"
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 shadow-lg",
    secondary: "bg-white/10 hover:bg-white/20 text-white border border-white/30 focus:ring-white/50 shadow-lg",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-red-500 shadow-lg",
    success: "bg-green-600 hover:bg-green-700 text-white focus:ring-green-500 shadow-lg",
    warning: "bg-yellow-600 hover:bg-yellow-700 text-white focus:ring-yellow-500 shadow-lg",
    ghost: "bg-transparent hover:bg-white/10 text-white focus:ring-white/50"
  }
  
  const sizes = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-8 py-4 text-lg",
    xl: "px-10 py-5 text-xl"
  }

  const classes = `
    ${baseClasses}
    ${variants[variant]}
    ${sizes[size]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
    ${loading ? 'opacity-70 cursor-wait' : ''}
    ${className}
  `.trim()

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading ? (
        <div className="flex items-center justify-center space-x-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Chargement...</span>
        </div>
      ) : (
        children
      )}
    </button>
  )
}

export default Button