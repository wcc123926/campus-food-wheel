import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import Wheel from './components/Wheel'
import Filters from './components/Filters'
import DishList from './components/DishList'
import ResultModal from './components/ResultModal'
import HistoryList from './components/HistoryList'

function App() {
  const [dishes, setDishes] = useState([])
  const [history, setHistory] = useState([])
  const [filterOptions, setFilterOptions] = useState({
    tastes: [],
    windows: [],
    maxPrice: 50,
    maxDistance: 30
  })
  const [filters, setFilters] = useState({
    taste: '',
    maxPrice: null,
    window: '',
    maxDistance: null
  })
  const [selectedDish, setSelectedDish] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [isSpinning, setIsSpinning] = useState(false)
  const [activeTab, setActiveTab] = useState('dishes')
  const [loading, setLoading] = useState(true)
  const [spinRotation, setSpinRotation] = useState(0)

  const API_BASE = ''

  const fetchFilterOptions = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/filters/options`)
      setFilterOptions(res.data)
    } catch (error) {
      console.error('获取筛选选项失败:', error)
    }
  }, [API_BASE])

  const fetchDishes = useCallback(async () => {
    try {
      const params = {}
      if (filters.taste) params.taste = filters.taste
      if (filters.maxPrice) params.maxPrice = filters.maxPrice
      if (filters.window) params.window = filters.window
      if (filters.maxDistance) params.maxDistance = filters.maxDistance

      const res = await axios.get(`${API_BASE}/api/dishes`, { params })
      setDishes(res.data)
    } catch (error) {
      console.error('获取菜品失败:', error)
    }
  }, [filters, API_BASE])

  const fetchHistory = useCallback(async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/history`)
      setHistory(res.data)
    } catch (error) {
      console.error('获取历史记录失败:', error)
    }
  }, [API_BASE])

  useEffect(() => {
    const initData = async () => {
      setLoading(true)
      await fetchFilterOptions()
      await fetchDishes()
      await fetchHistory()
      setLoading(false)
    }
    initData()
  }, [fetchFilterOptions, fetchDishes, fetchHistory])

  useEffect(() => {
    fetchDishes()
  }, [filters, fetchDishes])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleResetFilters = () => {
    setFilters({
      taste: '',
      maxPrice: null,
      window: '',
      maxDistance: null
    })
  }

  const handleAddDish = async (dish) => {
    try {
      await axios.post(`${API_BASE}/api/dishes`, dish)
      await fetchDishes()
      await fetchFilterOptions()
    } catch (error) {
      alert('添加失败: ' + (error.response?.data?.error || error.message))
    }
  }

  const handleDeleteDish = async (id) => {
    if (!window.confirm('确定要删除这个菜品吗？')) return
    try {
      await axios.delete(`${API_BASE}/api/dishes/${id}`)
      await fetchDishes()
      await fetchFilterOptions()
    } catch (error) {
      alert('删除失败: ' + (error.response?.data?.error || error.message))
    }
  }

  const handleSpin = async () => {
    if (dishes.length === 0) {
      alert('没有符合条件的菜品，请调整筛选条件！')
      return
    }
    if (isSpinning) return

    setIsSpinning(true)
    
    const extraRotation = 1800 + Math.random() * 360
    const newRotation = spinRotation + extraRotation
    setSpinRotation(newRotation)

    try {
      const res = await axios.post(`${API_BASE}/api/spin`, filters)
      const result = res.data
      
      const dishIndex = dishes.findIndex(d => d.id === result.id)
      const targetAngle = dishIndex !== -1 
        ? (360 / dishes.length) * dishIndex + (360 / dishes.length / 2)
        : Math.random() * 360
      
      const finalRotation = newRotation + (360 - targetAngle) % 360
      setSpinRotation(finalRotation)

      setTimeout(() => {
        setSelectedDish(result)
        setShowResult(true)
        setIsSpinning(false)
        fetchHistory()
      }, 4000)
    } catch (error) {
      setIsSpinning(false)
      alert('抽取失败: ' + (error.response?.data?.error || error.message))
    }
  }

  const handleRetry = () => {
    setShowResult(false)
    setSelectedDish(null)
    setTimeout(() => handleSpin(), 100)
  }

  const handleCloseResult = () => {
    setShowResult(false)
    setSelectedDish(null)
  }

  const handleClearHistory = async () => {
    if (!window.confirm('确定要清空历史记录吗？')) return
    try {
      await axios.delete(`${API_BASE}/api/history`)
      fetchHistory()
    } catch (error) {
      alert('清空失败: ' + (error.response?.data?.error || error.message))
    }
  }

  if (loading) {
    return (
      <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>🍽️ 加载中...</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎯 大学生美食大转盘</h1>
        <p>还在纠结今天吃什么？让转盘来帮你决定！</p>
      </header>

      <div className="main-content">
        <div className="card wheel-section">
          <h2 className="card-title">🎰 转盘抽取</h2>
          {dishes.length === 0 && (
            <div className="no-dishes-warning">
              ⚠️ 当前筛选条件下没有可用菜品，请调整筛选条件或添加新菜品
            </div>
          )}
          <Wheel 
            dishes={dishes} 
            rotation={spinRotation} 
            isSpinning={isSpinning} 
          />
          <button 
            className="spin-btn" 
            onClick={handleSpin}
            disabled={isSpinning || dishes.length === 0}
          >
            {isSpinning ? '🎡 转盘中...' : '🎲 开始抽取'}
          </button>
        </div>

        <div className="card">
          <Filters 
            filters={filters}
            filterOptions={filterOptions}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: '30px' }}>
        <div className="tab-buttons">
          <button 
            className={`tab-btn ${activeTab === 'dishes' ? 'active' : ''}`}
            onClick={() => setActiveTab('dishes')}
          >
            🍛 菜品池管理 ({dishes.length})
          </button>
          <button 
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📋 历史记录 ({history.length})
          </button>
        </div>

        {activeTab === 'dishes' && (
          <DishList 
            dishes={dishes}
            filterOptions={filterOptions}
            onAddDish={handleAddDish}
            onDeleteDish={handleDeleteDish}
          />
        )}

        {activeTab === 'history' && (
          <HistoryList 
            history={history}
            onClearHistory={handleClearHistory}
          />
        )}
      </div>

      {showResult && selectedDish && (
        <ResultModal 
          dish={selectedDish}
          onRetry={handleRetry}
          onClose={handleCloseResult}
        />
      )}
    </div>
  )
}

export default App
