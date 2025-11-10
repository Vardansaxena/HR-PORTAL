import { drizzle } from 'drizzle-orm/node-postgres';
import pkg from 'pg';
const { Pool } = pkg;

let db;

export const connectDB = async () => {
  const uri = process.env.DATABASE_URL;
  if (!uri) throw new Error('DATABASE_URL not set');
  
  const pool = new Pool({
    connectionString: uri,
    ssl: { rejectUnauthorized: false }
  });
  
  db = drizzle(pool);
  
  // Test connection
  await pool.query('SELECT NOW()');
  console.log('PostgreSQL connected');
};

export const getDB = () => {
  if (!db) throw new Error('Database not initialized');
  return db;
};
