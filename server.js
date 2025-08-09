const mysql = require('mysql2');
const express = require('express');
const app = express();

// MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'test'
});

// Test connection
connection.connect(err => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

app.use(express.json());

app.get('/', (req, res) => {
  res.send('SQL Server Running');
});

app.listen(3001, () => {
  console.log('MySQL server running on port 3001');
});
