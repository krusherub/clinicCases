import { NextRequest, NextResponse } from 'next/server'
import { getCaseById } from '@/lib/cases'

// GET /api/cases/[id] - получить конкретный кейс с первым вопросом
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const caseData = await getCaseById(params.id)
    
    if (!caseData) {
      return NextResponse.json(
        { error: 'Кейс не найден' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(caseData)
  } catch (error) {
    console.error('Ошибка при получении кейса:', error)
    return NextResponse.json(
      { error: 'Ошибка при получении кейса' },
      { status: 500 }
    )
  }
}