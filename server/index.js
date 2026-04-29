const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3002;

app.use(cors());
app.use(express.json());

app.get('/api/dishes', (req, res) => {
  try {
    const { taste, maxPrice, window, maxDistance } = req.query;
    
    let sql = 'SELECT * FROM dishes WHERE 1=1';
    const params = [];
    
    if (taste) {
      sql += ' AND taste = ?';
      params.push(taste);
    }
    if (maxPrice) {
      sql += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }
    if (window) {
      sql += ' AND window = ?';
      params.push(window);
    }
    if (maxDistance) {
      sql += ' AND distance <= ?';
      params.push(parseInt(maxDistance));
    }
    
    const dishes = db.prepare(sql).all(...params);
    res.json(dishes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/dishes/:id', (req, res) => {
  try {
    const dish = db.prepare('SELECT * FROM dishes WHERE id = ?').get(req.params.id);
    if (!dish) {
      return res.status(404).json({ error: '菜品不存在' });
    }
    res.json(dish);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/dishes', (req, res) => {
  try {
    const { name, price, taste, window, distance } = req.body;
    
    if (!name || !price || !taste || !window || distance === undefined) {
      return res.status(400).json({ error: '请填写完整信息' });
    }
    
    const result = db.prepare(`
      INSERT INTO dishes (name, price, taste, window, distance)
      VALUES (?, ?, ?, ?, ?)
    `).run(name, price, taste, window, distance);
    
    res.json({
      id: result.lastInsertRowid,
      name,
      price,
      taste,
      window,
      distance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/dishes/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM dishes WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({ error: '菜品不存在' });
    }
    res.json({ message: '删除成功' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/filters/options', (req, res) => {
  try {
    const tastes = db.prepare('SELECT DISTINCT taste FROM dishes').all().map(row => row.taste);
    const windows = db.prepare('SELECT DISTINCT window FROM dishes').all().map(row => row.window);
    const maxPrice = db.prepare('SELECT MAX(price) as max FROM dishes').get().max;
    const maxDistance = db.prepare('SELECT MAX(distance) as max FROM dishes').get().max;
    
    res.json({
      tastes,
      windows,
      maxPrice: Math.ceil(maxPrice),
      maxDistance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/spin', (req, res) => {
  try {
    const { taste, maxPrice, window, maxDistance } = req.body;
    
    let sql = 'SELECT * FROM dishes WHERE 1=1';
    const params = [];
    
    if (taste) {
      sql += ' AND taste = ?';
      params.push(taste);
    }
    if (maxPrice) {
      sql += ' AND price <= ?';
      params.push(parseFloat(maxPrice));
    }
    if (window) {
      sql += ' AND window = ?';
      params.push(window);
    }
    if (maxDistance) {
      sql += ' AND distance <= ?';
      params.push(parseInt(maxDistance));
    }
    
    const dishes = db.prepare(sql).all(...params);
    
    if (dishes.length === 0) {
      return res.status(404).json({ error: '没有符合条件的菜品' });
    }
    
    const randomIndex = Math.floor(Math.random() * dishes.length);
    const selectedDish = dishes[randomIndex];
    
    db.prepare('INSERT INTO history (dish_id) VALUES (?)').run(selectedDish.id);
    
    res.json(selectedDish);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/history', (req, res) => {
  try {
    const history = db.prepare(`
      SELECT h.id, h.timestamp, d.*
      FROM history h
      JOIN dishes d ON h.dish_id = d.id
      ORDER BY h.timestamp DESC
      LIMIT 20
    `).all();
    
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/history', (req, res) => {
  try {
    db.prepare('DELETE FROM history').run();
    res.json({ message: '历史记录已清空' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
