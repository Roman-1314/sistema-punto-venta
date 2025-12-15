const mysql = require('mysql');

var con = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: 'tiendadpt',
  port: process.env.DB_PORT
});

con.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    process.exit(1); // Finalizar el proceso con código de error 1
  }
  console.log('Connected!');
});

module.exports=con;

