
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// for creating a table in postgres
const initializeDatabase = async () => {
  try {

    const client = await pool.connect();
    console.log(" Database connected successfully" )

    await client.query(`
      CREATE TABLE IF NOT EXISTS students (
        student_id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        age INTEGER,
        mark INTEGER
      )
    `)

    console.log( "Database tables created/verified successfully" )
    client.release()

  } 
  catch (err) {
    console.err( "Database initialization error:', error.message ")
  }
}


// Test connection and initialize tables
pool.query('SELECT NOW()', async (err, res) => {

  if (err) {
    console.log( "Database connection failed:" , err.message)
  } 
  else {
    console.log( "Database connected successfully" )
    await initializeDatabase()
    
  }
})

module.exports = pool;