import { db } from '../models/db.js';

// Add product (admin only)
export const addProduct = async (req, res) => {
  const { name, price, category, quantity } = req.body;
  try {
    await db.query('INSERT INTO products (name, price, category, quantity) VALUES (?, ?, ?, ?)', [name, price, category, quantity]);
    res.status(201).json({ message: 'Product added' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Search products
export const searchProducts = async (req, res) => {
  const { minPrice, maxPrice, category, minQuantity } = req.query;

  let sql = 'SELECT * FROM products WHERE 1=1';
  const params = [];

  if (minPrice) {
    sql += ' AND price >= ?';
    params.push(minPrice);
  }
  if (maxPrice) {
    sql += ' AND price <= ?';
    params.push(maxPrice);
  }
  if (category) {
    sql += ' AND category = ?';
    params.push(category);
  }
  if (minQuantity) {
    sql += ' AND quantity >= ?';
    params.push(minQuantity);
  }

  try {
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
