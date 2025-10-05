import bcrypt from "bcryptjs"
import pool from "./db"

export async function createUser(email: string, password: string, roleId: number = 2) {
  // Проверяем существование пользователя
  const existingUser = await pool.query(
    'SELECT id FROM "User" WHERE email = $1',
    [email]
  )

  if (existingUser.rows.length > 0) {
    throw new Error("Пользователь с таким email уже существует")
  }

  // Хешируем пароль
  const hashedPassword = await bcrypt.hash(password, 12)

  // Создаем пользователя
  const result = await pool.query(`
    INSERT INTO "User" (email, password, "roleid") 
    VALUES ($1, $2, $3) 
    RETURNING id, email
  `, [email, hashedPassword, roleId])

  return result.rows[0]
}

export async function getUserByEmail(email: string) {
  const result = await pool.query(`
    SELECT u.id, u.email, u.password, r.name as role_name 
    FROM "User" u 
    JOIN "Role" r ON u."roleid" = r.id 
    WHERE u.email = $1
  `, [email])

  return result.rows[0] || null
}