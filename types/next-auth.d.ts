import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  /**
   * Расширяем интерфейс Session
   */
  interface Session {
    user: {
      id: string
      role: string
    } & DefaultSession["user"]
  }

  /**
   * Расширяем интерфейс User
   */
  interface User {
    id: string
    email: string
    role: string
  }
}

declare module "next-auth/jwt" {
  /**
   * Расширяем интерфейс JWT
   */
  interface JWT {
    role: string
  }
}