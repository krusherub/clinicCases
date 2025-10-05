import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getCases, createCase } from '@/lib/cases'

// GET /api/cases - получить все кейсы
export async function GET() {
  try {
    const cases = await getCases()
    return NextResponse.json(cases)
  } catch (error) {
    console.error('Ошибка при получении кейсов:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении кейсов' },
      { status: 500 }
    )
  }
}

// POST /api/cases - создать новый кейс (только для авторизованных пользователей)
export async function POST(request: NextRequest) {
  try {
    // Проверяем авторизацию
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Необходима авторизация' },
        { status: 401 }
      )
    }

    const { title, description, initial_health } = await request.json()
    
    if (!title || !description || initial_health === undefined) {
      return NextResponse.json(
        { error: 'Необходимы все поля: title, description, initial_health' },
        { status: 400 }
      )
    }

    const newCase = await createCase(title, description, initial_health, parseInt(session.user.id))
    
    return NextResponse.json(newCase, { status: 201 })
  } catch (error) {
    console.error('Ошибка при создании кейса:', error)
    return NextResponse.json(
      { error: 'Ошибка при создании кейса' },
      { status: 500 }
    )
  }
}