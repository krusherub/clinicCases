'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

// Интерфейсы для типизации данных
interface Case {
  id: number
  title: string
  description: string
  initial_health: number
  author_name: string
  first_question: {
    id: number
    text: string
    image?: string
    is_end: boolean
  }
}

interface Answer {
  id: number
  text: string
  next_question_id: number | null
  health_change: number
  feedback: string
}

interface Question {
  id: number
  text: string
  image?: string
  is_end: boolean
  answers: Answer[]
}

export default function CasePage({ params }: { params: { caseId: string } }) {
  // Состояние компонента
  const [caseData, setCaseData] = useState<Case | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [currentHealth, setCurrentHealth] = useState<number>(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [gameEnded, setGameEnded] = useState(false)
  const router = useRouter()

  // Загружаем данные кейса при монтировании компонента
  useEffect(() => {
    fetchCase()
  }, [params.caseId])

  // Функция загрузки кейса
  const fetchCase = async () => {
    try {
      const response = await fetch(`/api/cases/${params.caseId}`)
      if (!response.ok) {
        throw new Error('Кейс не найден')
      }
      const data = await response.json()
      setCaseData(data)
      setCurrentHealth(data.initial_health)
      
      // Загружаем первый вопрос
      if (data.first_question) {
        await fetchQuestion(data.first_question.id)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка')
    } finally {
      setLoading(false)
    }
  }

  // Функция загрузки вопроса
  const fetchQuestion = async (questionId: number) => {
    try {
      const response = await fetch(`/api/questions/${questionId}`)
      if (!response.ok) {
        throw new Error('Вопрос не найден')
      }
      const data = await response.json()
      setCurrentQuestion(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка при загрузке вопроса')
    }
  }

  // Обработка выбора ответа
  const handleAnswer = async (answer: Answer) => {
    // Считаем новое здоровье на фронте
    const newHealth = Math.max(0, currentHealth + answer.health_change)
    setCurrentHealth(newHealth)
    
    // Показываем фидбек
    if (answer.feedback) {
      alert(answer.feedback)
    }
    
    // Если есть следующий вопрос - загружаем его
    if (answer.next_question_id) {
      await fetchQuestion(answer.next_question_id)
    } else {
      // Если нет следующего вопроса - кейс завершен
      setGameEnded(true)
    }
  }

  // Сброс кейса для повторного прохождения
  const resetCase = () => {
    if (caseData) {
      setCurrentHealth(caseData.initial_health)
      setGameEnded(false)
      fetchQuestion(caseData.first_question.id)
    }
  }

  // Состояние загрузки
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Загрузка кейса...</h1>
        </div>
      </div>
    )
  }

  // Состояние ошибки
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-red-600">Ошибка</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={() => router.push('/cases')}>
            Вернуться к списку кейсов
          </Button>
        </div>
      </div>
    )
  }

  // Кейс не найден
  if (!caseData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Кейс не найден</h1>
          <Button onClick={() => router.push('/cases')}>
            Вернуться к списку кейсов
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Навигация и информация о кейсе */}
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={() => router.push('/cases')}
          className="mb-4"
        >
          ← Назад к кейсам
        </Button>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{caseData.title}</h1>
            <p className="text-gray-600">{caseData.description}</p>
            <p className="text-sm text-gray-500 mt-2">
              Автор: {caseData.author_name}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-red-600">
              ❤️ {currentHealth} HP
            </div>
            <div className="text-sm text-gray-500">
              Здоровье пациента
            </div>
          </div>
        </div>
      </div>

      {/* Игровой процесс */}
      {gameEnded ? (
        // Экран завершения кейса
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              {currentHealth > 0 ? '🎉 Кейс завершен!' : '💀 Пациент погиб'}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-lg mb-6">
              {currentHealth > 0 
                ? 'Поздравляем! Вы успешно справились с кейсом.'
                : 'К сожалению, ваши решения привели к гибели пациента.'
              }
            </p>
            <p className="text-gray-600 mb-6">
              Финальное здоровье: {currentHealth} HP
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={resetCase}>
                Пройти заново
              </Button>
              <Button 
                variant="outline" 
                onClick={() => router.push('/cases')}
              >
                Выбрать другой кейс
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : currentQuestion ? (
        // Отображение текущего вопроса
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-xl">
              Вопрос {currentQuestion.id}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <p className="text-lg leading-relaxed">
                {currentQuestion.text}
              </p>
              
              {currentQuestion.image && (
                <div className="mt-4">
                  <img 
                    src={currentQuestion.image} 
                    alt="Изображение к вопросу"
                    className="max-w-full h-auto rounded-lg shadow-md"
                  />
                </div>
              )}
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold mb-4">
                Выберите ваш ответ:
              </h3>
              
              {currentQuestion.answers.map((answer) => (
                <Button
                  key={answer.id}
                  variant="outline"
                  className="w-full justify-start text-left h-auto p-4"
                  onClick={() => handleAnswer(answer)}
                >
                  <div>
                    <div className="font-medium">{answer.text}</div>
                    {answer.health_change !== 0 && (
                      <div className="text-sm text-gray-500 mt-1">
                        Здоровье: {answer.health_change > 0 ? '+' : ''}{answer.health_change} HP
                      </div>
                    )}
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        // Состояние загрузки вопроса
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">Загрузка вопроса...</h2>
        </div>
      )}
    </div>
  )
}