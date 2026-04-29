function ResultModal({ dish, onRetry, onClose }) {
  const getRandomEmoji = () => {
    const emojis = ['🎉', '🎊', '🎁', '✨', '🌟', '💫', '🎯', '🏆']
    return emojis[Math.floor(Math.random() * emojis.length)]
  }

  return (
    <div className="result-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="result-card">
        <div className="result-icon">{getRandomEmoji()}</div>
        <h2 className="result-title">🎯 抽中啦！</h2>
        <div className="result-dish">{dish.name}</div>
        
        <div className="result-info">
          <p><strong>💰 价格：</strong>¥{dish.price}</p>
          <p><strong>🍽️ 口味：</strong>{dish.taste}</p>
          <p><strong>🏪 窗口：</strong>{dish.window}</p>
          <p><strong>🚶 距离：</strong>{dish.distance} 分钟</p>
        </div>
        
        <div className="result-actions">
          <button className="result-btn retry-btn" onClick={onRetry}>
            🔄 再抽一次
          </button>
          <button className="result-btn close-btn" onClick={onClose}>
            ✅ 就决定是它了
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResultModal
