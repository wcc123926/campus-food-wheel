function HistoryList({ history, onClearHistory }) {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (history.length === 0) {
    return (
      <div className="history-section">
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <p>暂无抽取记录</p>
          <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>点击开始抽取来留下你的美食选择</p>
        </div>
      </div>
    )
  }

  return (
    <div className="history-section">
      <div className="history-list">
        {history.map((item, index) => (
          <div key={item.id} className="history-item" style={{ 
            opacity: index === 0 ? 1 : 0.8 - index * 0.05,
            background: index === 0 ? '#fff3e0' : '#f8f9fa'
          }}>
            <div className="history-item-left">
              <h5>
                {index === 0 && '🎯 最新: '}
                {item.name}
              </h5>
              <p>
                💰 ¥{item.price} | 🍽️ {item.taste} | 🏪 {item.window}
              </p>
              <p style={{ fontSize: '0.75rem', color: '#aaa' }}>
                ⏰ {formatTime(item.timestamp)}
              </p>
            </div>
            <div className="history-item-right">
              #{history.length - index}
            </div>
          </div>
        ))}
      </div>
      
      {history.length > 0 && (
        <button className="clear-history-btn" onClick={onClearHistory}>
          🗑️ 清空历史记录
        </button>
      )}
    </div>
  )
}

export default HistoryList
