const colors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#85C1E9', '#F8C471', '#82E0AA',
  '#F1948A', '#85C1E9', '#D2B4DE', '#AED6F1',
  '#F9E79F', '#D5DBDB', '#FAD7A0', '#ABEBC6',
  '#F5B7B1', '#A9CCE3', '#D7BDE2', '#AED6F1',
  '#FCF3CF', '#D5DBDB', '#F9E79F', '#A3E4D7'
]

function Wheel({ dishes, rotation, isSpinning }) {
  const getSegmentColor = (index) => {
    return colors[index % colors.length]
  }

  const getContrastColor = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    const brightness = (r * 299 + g * 587 + b * 114) / 1000
    return brightness > 128 ? '#333' : '#fff'
  }

  if (dishes.length === 0) {
    return (
      <div className="wheel-container" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'rgba(255,255,255,0.1)',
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

  return (
    <div className="wheel-container">
      <div className="wheel-pointer">
        <div className="pointer-triangle"></div>
      </div>
      
      <div 
        className={`wheel ${isSpinning ? 'spinning' : ''}`}
        style={{
          transform: `rotate(${rotation}deg)`,
          background: `conic-gradient(${dishes.map((dish, i) => 
            `${getSegmentColor(i)} ${i * segmentAngle}deg ${(i + 1) * segmentAngle}deg`
          ).join(', ')})`
        }}
      >
        {dishes.map((dish, index) => {
          const angle = index * segmentAngle + segmentAngle / 2
          const color = getSegmentColor(index)
          
          return (
            <div 
              key={dish.id}
              className="wheel-segment"
              style={{
                transform: `rotate(${index * segmentAngle}deg) skewY(${90 - segmentAngle}deg)`,
                background: color
              }}
            >
              <div
                style={{
                  transform: `skewY(${-(90 - segmentAngle)}deg) rotate(${segmentAngle / 2}deg)`,
                  position: 'absolute',
                  left: '20%',
                  top: '30%',
                  width: '60%',
                  textAlign: 'center',
                  fontSize: dishes.length > 12 ? '0.55rem' : '0.7rem',
                  color: getContrastColor(color),
                  fontWeight: 'bold',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                  wordBreak: 'break-word'
                }}
              >
                {dish.name}
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="wheel-center">
        <span style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold', 
          color: 'white',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          ?
        </span>
      </div>
    </div>
  )
}

export default Wheel
