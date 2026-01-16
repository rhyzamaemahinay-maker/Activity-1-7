const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const inventoryRoutes = require('./routes/inventoryRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection (db-info)
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '0908', 
  database: 'db_info'
});

// Connect to DB
db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to db-info database');
});

// Make db accessible in routes
app.locals.db = db;

// Routes
app.use('/inventory', inventoryRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
