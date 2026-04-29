const defaultColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA'
]

function Wheel({ dishes, rotation, isSpinning }) {
  const getSegmentColor = (index) => {
    return defaultColors[index % defaultColors.length]
  }

  if (dishes.length === 0) {
    return (
      <div className="wheel-container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f5f5f5',
        borderRadius: '50%'
      }}>
        <div className="empty-state">
          <div className="empty-state-icon">🍽️</div>
          <p>暂无菜品</p>
        </div>
      </div>
    )
  }

  const segmentAngle = 360 / dishes.length

  const conicGradient = dishes.map((dish, i) => 
    `${getSegmentColor(i)} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
  ).join(', ')

  return (
    <div className="wheel-container">
      <div className="wheel-outer-ring"></div>
      
      <div className="wheel-pointer">
        <div className="pointer-triangle"></div>
      </div>
      
      <div 
        className="wheel"
        style={{
          transform: `rotate(${rotation}deg)`,
          background: `conic-gradient(${conicGradient})`
        }}
      >
        {dishes.map((dish, index) => {
          const startAngle = index * segmentAngle
          const midAngle = startAngle + segmentAngle / 2
          const color = getSegmentColor(index)
          
          const brightness = (
            parseInt(color.slice(1, 3), 16) * 299 +
            parseInt(color.slice(3, 5), 16) * 587 +
            parseInt(color.slice(5, 7), 16) * 114
          ) / 1000
          const textColor = brightness > 128 ? '#333' : '#fff'
          
          const labelRotation = midAngle - 90
          const fontSize = dishes.length > 12 ? '0.5rem' : '0.65rem'
          
          return (
            <div
              key={dish.id}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transformOrigin: 'center',
                transform: `translate(-50%, -50%) rotate(${labelRotation}deg)`,
                pointerEvents: 'none',
                width: '100%'
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '10px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontSize: fontSize,
                  fontWeight: '600',
                  color: textColor,
                  textShadow: '0 1px 3px rgba(0,0,0,0.5)',
                  maxWidth: '75px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  letterSpacing: '0.5px'
                }}
              >
                {dish.name}
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="wheel-center">
        <span>?</span>
      </div>
    </div>
  )
}

export default Wheel
