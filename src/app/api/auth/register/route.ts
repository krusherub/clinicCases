import { NextRequest, NextResponse } from "next/server"
import { createUser } from "@/lib/user"  // ← импортируем функцию

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email и пароль обязательны" },
        { status: 400 }
      )
    }

    // Используем функцию из lib/user.ts
    const user = await createUser(email, password)

    return NextResponse.json({
      message: "Пользователь успешно создан",
      user: {
        id: user.id,
        email: user.email
      }
    }, { status: 201 })

  } catch (error: any) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: error.message || "Ошибка при создании пользователя" },
      { status: 500 }
    )
  }
}