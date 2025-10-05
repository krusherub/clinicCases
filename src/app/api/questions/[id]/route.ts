import { NextRequest, NextResponse } from 'next/server'
import { getQuestionById } from '@/lib/cases'

// GET /api/questions/[id] - получить вопрос с ответами
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const question = await getQuestionById(params.id)
    
    if (!question) {
      return NextResponse.json(
        { error: 'Вопрос не найден' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(question)
  } catch (error) {
    console.error('Ошибка при получении вопроса:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении вопроса' },
      { status: 500 }
    )
  }
}