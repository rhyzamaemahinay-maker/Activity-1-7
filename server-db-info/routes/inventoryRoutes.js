const express = require('express');
const router = express.Router();

/* GET all inventory */
router.get('/', (req, res) => {
  const db = req.app.locals.db;
  db.query('SELECT * FROM inventory', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

/* GET inventory by ID */
router.get('/:inventory_id', (req, res) => {
  const db = req.app.locals.db;
  const { inventory_id } = req.params;

  db.query(
    'SELECT * FROM inventory WHERE inventory_id = ?',
    [inventory_id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      if (results.length === 0) {
        return res.status(404).json({ message: 'Item not found' });
      }
      res.json(results[0]);
    }
  );
});

/* POST new inventory */
router.post('/', (req, res) => {
  const db = req.app.locals.db;
  const { item_name, price, supplier_id } = req.body;

  if (!item_name || !price || !supplier_id) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  db.query(
    'INSERT INTO inventory (item_name, price, supplier_id) VALUES (?, ?, ?)',
    [item_name, price, supplier_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({
        message: 'Inventory item created',
        inventory_id: result.insertId
      });
    }
  );
});

/* PUT update inventory */
router.put('/:inventory_id', (req, res) => {
  const db = req.app.locals.db;
  const { inventory_id } = req.params;
  const { item_name, price, supplier_id } = req.body;

  if (!item_name || !price || !supplier_id) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  db.query(
    'UPDATE inventory SET item_name=?, price=?, supplier_id=? WHERE inventory_id=?',
    [item_name, price, supplier_id, inventory_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Item not found' });
      }
      res.json({ message: 'Inventory item updated' });
    }
  );
});

/* DELETE inventory */
router.delete('/:inventory_id', (req, res) => {
  const db = req.app.locals.db;
  const { inventory_id } = req.params;

  db.query(
    'DELETE FROM inventory WHERE inventory_id = ?',
    [inventory_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Item not found' });
      }
      res.json({ message: 'Inventory item deleted' });
    }
  );
});

module.exports = router;
