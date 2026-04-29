import { useState } from 'react'

function DishList({ dishes, filterOptions, onAddDish, onDeleteDish }) {
  const [newDish, setNewDish] = useState({
    name: '',
    price: '',
    taste: '麻辣',
    window: '一食堂一楼',
    distance: '5'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!newDish.name || !newDish.price || !newDish.distance) {
      alert('请填写完整信息')
      return
    }
    onAddDish({
      name: newDish.name,
      price: parseFloat(newDish.price),
      taste: newDish.taste,
      window: newDish.window,
      distance: parseInt(newDish.distance)
    })
    setNewDish({
      name: '',
      price: '',
      taste: '麻辣',
      window: '一食堂一楼',
      distance: '5'
    })
  }

  if (dishes.length === 0) {
    return (
      <div>
        <div className="empty-state">
          <div className="empty-state-icon">🍽️</div>
          <p>当前筛选条件下暂无菜品</p>
        </div>
        
        <div className="add-dish-form">
          <h4>➕ 添加新菜品</h4>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                type="text"
                placeholder="菜品名称"
                value={newDish.name}
                onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
              />
              <input
                type="number"
                placeholder="价格 (元)"
                min="0"
                step="0.5"
                value={newDish.price}
                onChange={(e) => setNewDish({ ...newDish, price: e.target.value })}
              />
            </div>
            <div className="form-row">
              <select
                value={newDish.taste}
                onChange={(e) => setNewDish({ ...newDish, taste: e.target.value })}
              >
                {filterOptions.tastes.map(taste => (
                  <option key={taste} value={taste}>{taste}</option>
                ))}
              </select>
              <select
                value={newDish.window}
                onChange={(e) => setNewDish({ ...newDish, window: e.target.value })}
              >
                {filterOptions.windows.map(window => (
                  <option key={window} value={window}>{window}</option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <input
                type="number"
                placeholder="距离 (分钟)"
                min="1"
                value={newDish.distance}
                onChange={(e) => setNewDish({ ...newDish, distance: e.target.value })}
              />
            </div>
            <button type="submit" className="add-btn">
              ➕ 添加菜品
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="dish-list">
        {dishes.map(dish => (
          <div key={dish.id} className="dish-item">
            <div className="dish-info">
              <h4>{dish.name}</h4>
              <p>
                💰 ¥{dish.price} | 🍽️ {dish.taste} | 🏪 {dish.window} | 🚶 {dish.distance}分钟
              </p>
            </div>
            <div className="dish-actions">
              <button onClick={() => onDeleteDish(dish.id)}>删除</button>
            </div>
          </div>
        ))}
      </div>

      <div className="add-dish-form">
        <h4>➕ 添加新菜品</h4>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              placeholder="菜品名称"
              value={newDish.name}
              onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
            />
            <input
              type="number"
              placeholder="价格 (元)"
              min="0"
              step="0.5"
              value={newDish.price}
              onChange={(e) => setNewDish({ ...newDish, price: e.target.value })}
            />
          </div>
          <div className="form-row">
            <select
              value={newDish.taste}
              onChange={(e) => setNewDish({ ...newDish, taste: e.target.value })}
            >
              {filterOptions.tastes.map(taste => (
                <option key={taste} value={taste}>{taste}</option>
              ))}
            </select>
            <select
              value={newDish.window}
              onChange={(e) => setNewDish({ ...newDish, window: e.target.value })}
            >
              {filterOptions.windows.map(window => (
                <option key={window} value={window}>{window}</option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <input
              type="number"
              placeholder="距离 (分钟)"
              min="1"
              value={newDish.distance}
              onChange={(e) => setNewDish({ ...newDish, distance: e.target.value })}
            />
          </div>
          <button type="submit" className="add-btn">
            ➕ 添加菜品
          </button>
        </form>
      </div>
    </div>
  )
}

export default DishList
