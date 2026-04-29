function Filters({ filters, filterOptions, onFilterChange, onReset }) {
  const hasActiveFilters = filters.taste || filters.maxPrice || filters.window || filters.maxDistance

  return (
    <div className="filters-section">
      <h2 className="card-title">🎛️ 筛选条件</h2>
      
      <div className="filters-grid">
        <div className="filter-group">
          <label>🍽️ 口味选择</label>
          <select
            value={filters.taste}
            onChange={(e) => onFilterChange('taste', e.target.value)}
          >
            <option value="">全部口味</option>
            {filterOptions.tastes.map(taste => (
              <option key={taste} value={taste}>{taste}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>🏪 食堂窗口</label>
          <select
            value={filters.window}
            onChange={(e) => onFilterChange('window', e.target.value)}
          >
            <option value="">全部窗口</option>
            {filterOptions.windows.map(window => (
              <option key={window} value={window}>{window}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>💰 预算上限</label>
          <input
            type="range"
            min="0"
            max={filterOptions.maxPrice || 50}
            step="1"
            value={filters.maxPrice || filterOptions.maxPrice || 50}
            onChange={(e) => onFilterChange('maxPrice', e.target.value === String(filterOptions.maxPrice) ? null : parseInt(e.target.value))}
          />
          <div className="filter-value">
            {filters.maxPrice ? `¥${filters.maxPrice} 以下` : `不限制 (最高 ¥${filterOptions.maxPrice})`}
          </div>
        </div>

        <div className="filter-group">
          <label>🚶 距离上限</label>
          <input
            type="range"
            min="0"
            max={filterOptions.maxDistance || 30}
            step="1"
            value={filters.maxDistance || filterOptions.maxDistance || 30}
            onChange={(e) => onFilterChange('maxDistance', e.target.value === String(filterOptions.maxDistance) ? null : parseInt(e.target.value))}
          />
          <div className="filter-value">
            {filters.maxDistance ? `${filters.maxDistance} 分钟以内` : `不限制 (最远 ${filterOptions.maxDistance} 分钟)`}
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <button className="reset-filters-btn" onClick={onReset}>
          🔄 重置筛选条件
        </button>
      )}
    </div>
  )
}

export default Filters
