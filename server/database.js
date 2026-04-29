const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'food-wheel.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS dishes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    taste TEXT NOT NULL,
    window TEXT NOT NULL,
    distance INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    dish_id INTEGER NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dish_id) REFERENCES dishes(id)
  )
`);

const initialDishes = [
  { name: '重庆小面', price: 12, taste: '麻辣', window: '一食堂一楼', distance: 5 },
  { name: '兰州拉面', price: 15, taste: '清淡', window: '一食堂二楼', distance: 5 },
  { name: '黄焖鸡米饭', price: 18, taste: '微辣', window: '一食堂三楼', distance: 5 },
  { name: '麻辣香锅', price: 25, taste: '麻辣', window: '二食堂一楼', distance: 8 },
  { name: '蛋炒饭', price: 10, taste: '清淡', window: '二食堂二楼', distance: 8 },
  { name: '炸鸡汉堡', price: 20, taste: '香辣', window: '二食堂三楼', distance: 8 },
  { name: '木桶饭', price: 16, taste: '微辣', window: '三食堂一楼', distance: 10 },
  { name: '馄饨水饺', price: 12, taste: '清淡', window: '三食堂二楼', distance: 10 },
  { name: '麻辣烫', price: 18, taste: '麻辣', window: '三食堂三楼', distance: 10 },
  { name: '石锅拌饭', price: 15, taste: '微辣', window: '四食堂一楼', distance: 3 },
  { name: '盖浇饭', price: 14, taste: '清淡', window: '四食堂二楼', distance: 3 },
  { name: '烧烤炒饭', price: 13, taste: '香辣', window: '四食堂三楼', distance: 3 },
  { name: '螺蛳粉', price: 14, taste: '酸辣', window: '五食堂一楼', distance: 15 },
  { name: '桂林米粉', price: 12, taste: '清淡', window: '五食堂二楼', distance: 15 },
  { name: '铁板烧', price: 22, taste: '香辣', window: '五食堂三楼', distance: 15 },
  { name: '冒菜', price: 16, taste: '麻辣', window: '六食堂一楼', distance: 12 },
  { name: '手擀面', price: 11, taste: '清淡', window: '六食堂二楼', distance: 12 },
  { name: '肉夹馍', price: 8, taste: '微辣', window: '六食堂三楼', distance: 12 },
  { name: '酸菜鱼', price: 28, taste: '酸辣', window: '七食堂一楼', distance: 20 },
  { name: '炒饭炒面', price: 10, taste: '清淡', window: '七食堂二楼', distance: 20 },
  { name: '韩式料理', price: 25, taste: '微辣', window: '七食堂三楼', distance: 20 },
  { name: '煎饼果子', price: 7, taste: '香辣', window: '八食堂一楼', distance: 6 },
  { name: '热干面', price: 9, taste: '微辣', window: '八食堂二楼', distance: 6 },
  { name: '火锅', price: 35, taste: '麻辣', window: '八食堂三楼', distance: 6 }
];

const countDish = db.prepare('SELECT COUNT(*) as count FROM dishes').get();
if (countDish.count === 0) {
  const insertDish = db.prepare(`
    INSERT INTO dishes (name, price, taste, window, distance)
    VALUES (@name, @price, @taste, @window, @distance)
  `);
  
  const insertMany = db.transaction((dishes) => {
    for (const dish of dishes) {
      insertDish.run(dish);
    }
  });
  
  insertMany(initialDishes);
  console.log(`初始化了 ${initialDishes.length} 条菜品数据`);
}

module.exports = db;
