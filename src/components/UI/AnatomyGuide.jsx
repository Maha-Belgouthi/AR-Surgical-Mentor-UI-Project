import React from 'react'

const AnatomyGuide = ({ model }) => {
  const getBorderColor = (color) => {
    const colors = {
      green: 'border-green-400 bg-green-400/10',
      blue: 'border-blue-400 bg-blue-400/10',
      red: 'border-red-400 bg-red-400/10',
      yellow: 'border-yellow-400 bg-yellow-400/10'
    }
    return colors[color] || colors.green
  }

  const getLabelColor = (color) => {
    const colors = {
      green: 'text-green-300',
      blue: 'text-blue-300', 
      red: 'text-red-300',
      yellow: 'text-yellow-300'
    }
    return colors[color] || colors.green
  }

  return (
    <div
      className={`absolute border-2 rounded-lg pointer-events-none z-10 animate-pulse ${getBorderColor(model.color)}`}
      style={{
        top: model.position.top,
        left: model.position.left,
        width: model.size.width,
        height: model.size.height
      }}
    >
      <div className={`absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 px-3 py-1 rounded text-sm font-semibold whitespace-nowrap border border-white/20 ${getLabelColor(model.color)}`}>
        {model.label}
      </div>
      
      {/* Point central pour mieux visualiser */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="w-2 h-2 bg-white rounded-full opacity-60"></div>
      </div>
    </div>
  )
}

export default AnatomyGuide