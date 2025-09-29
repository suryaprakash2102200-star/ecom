const { Pool } = require('pg');

// Parse the connection string to handle special characters
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error('❌ DATABASE_URL environment variable is not set');
  process.exit(1);
}

console.log('🔗 Connecting to database...');
console.log('📍 Host:', connectionString.split('@')[1]?.split(':')[0] || 'Unknown');

const pool = new Pool({
  connectionString: connectionString,
  ssl: { rejectUnauthorized: false }, // Required for Supabase
});

// Database connection test
pool.on('connect', () => {
  console.log('Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('Database connection error:', err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
