import { Pool } from 'pg'

// Создаем пул соединений с PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export default pool