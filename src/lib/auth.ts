import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import pool from "./db"

export const authOptions: NextAuthOptions = {
  // Провайдеры аутентификации
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Проверяем, что данные переданы
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          // Ищем пользователя в базе данных
          const result = await pool.query(`
            SELECT u.id, u.email, u.password, r.name as role_name 
            FROM "User" u 
            JOIN "Role" r ON u."roleid" = r.id 
            WHERE u.email = $1
          `, [credentials.email])

          const user = result.rows[0]

          // Если пользователь не найден
          if (!user) {
            return null
          }

          // Проверяем пароль
          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          )

          if (!isPasswordValid) {
            return null
          }

          // Возвращаем данные пользователя
          return {
            id: user.id.toString(),
            email: user.email,
            role: user.role_name,
          }
        } catch (error) {
          console.error('Auth error:', error)
          return null
        }
      }
    })
  ],

  // Настройки сессии
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 часа в секундах
  },

  // Колбэки для обработки токенов и сессий
  callbacks: {
    async jwt({ token, user }) {
      // Добавляем роль в JWT токен
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      // Добавляем данные из токена в сессию
      if (token) {
        session.user.id = token.sub as string
        session.user.role = token.role as string
      }
      return session
    }
  },

  // Кастомные страницы
  pages: {
    signIn: "/auth/signin",
  }
}