const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'cook_with_bin'
});

// Export the promise version so 'await' works in your main file
module.exports = pool.promise();