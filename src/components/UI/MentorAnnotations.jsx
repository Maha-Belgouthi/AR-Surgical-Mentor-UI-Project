import React from 'react'

const MentorAnnotations = ({ annotations }) => {
  const getAnnotationStyle = (type) => {
    const styles = {
      incision: 'border-green-400 bg-green-400/20 text-green-300',
      warning: 'border-red-400 bg-red-400/20 text-red-300',
      info: 'border-blue-400 bg-blue-400/20 text-blue-300',
      target: 'border-yellow-400 bg-yellow-400/20 text-yellow-300'
    }
    return styles[type] || styles.info
  }

  const getAnnotationIcon = (type) => {
    const icons = {
      incision: '➡️',
      warning: '⚠️',
      info: 'ℹ️',
      target: '🎯'
    }
    return icons[type] || '💡'
  }

  return (
    <>
      {annotations.map(annotation => (
        <div
          key={annotation.id}
          className={`annotation ${getAnnotationStyle(annotation.type)} animate-pulse-slow`}
          style={{
            top: `${annotation.position.y}%`,
            left: `${annotation.position.x}%`
          }}
        >
          <div className="flex items-center space-x-2">
            <span>{getAnnotationIcon(annotation.type)}</span>
            <span className="font-semibold">{annotation.text}</span>
          </div>
        </div>
      ))}
    </>
  )
}

export default MentorAnnotations