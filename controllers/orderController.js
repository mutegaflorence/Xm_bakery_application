import { db } from '../models/db.js';

export const placeOrder = async (req, res) => {
  const userId = req.user.id;
  const { items } = req.body; // [{ product_id, quantity }]

  if (!items || !items.length) return res.status(400).json({ message: 'No items in order' });

  try {
    // Calculate total price and check inventory
    let totalPrice = 0;

    for (const item of items) {
      const [productRows] = await db.query('SELECT price, quantity FROM products WHERE id = ?', [item.product_id]);
      if (productRows.length === 0) return res.status(400).json({ message: 'Product not found' });

      const product = productRows[0];

      if (product.quantity < item.quantity) return res.status(400).json({ message: `Not enough stock for product ID ${item.product_id}` });

      totalPrice += product.price * item.quantity;
    }

    // Insert order
    const [orderResult] = await db.query('INSERT INTO orders (user_id, total_price) VALUES (?, ?)', [userId, totalPrice]);

    // Insert order items & update inventory
    for (const item of items) {
      const [productRows] = await db.query('SELECT price FROM products WHERE id = ?', [item.product_id]);
      const price = productRows[0].price;

      await db.query('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)', [orderResult.insertId, item.product_id, item.quantity, price]);
      await db.query('UPDATE products SET quantity = quantity - ? WHERE id = ?', [item.quantity, item.product_id]);
    }

    res.status(201).json({ message: 'Order placed', orderId: orderResult.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};


