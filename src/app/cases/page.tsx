'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface Case {
  id: number
  title: string
  description: string
  initial_health: number
  author_name: string
}

export default function CasesPage() {
  const [cases, setCases] = useState<Case[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetchCases()
  }, [])

  const fetchCases = async () => {
    try {
      const response = await fetch('/api/cases')
      if (!response.ok) {
        throw new Error('Ошибка при загрузке кейсов')
      }
      const data = await response.json()
      setCases(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка')
    } finally {
      setLoading(false)
    }
  }

  const handleCaseClick = (caseId: number) => {
    router.push(`/cases/${caseId}`)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Загрузка кейсов...</h1>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-red-600">Ошибка</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={fetchCases}>Попробовать снова</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Клинические кейсы</h1>
        <p className="text-gray-600">
          Выберите кейс для прохождения. Каждый кейс представляет собой интерактивный сценарий 
          с принятием решений, которые влияют на здоровье пациента.
        </p>
      </div>

      {cases.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">Кейсы не найдены</h2>
          <p className="text-gray-600">Пока нет доступных кейсов для прохождения.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((caseItem) => (
            <Card 
              key={caseItem.id} 
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => handleCaseClick(caseItem.id)}
            >
              <CardHeader>
                <CardTitle className="text-lg">{caseItem.title}</CardTitle>
                <CardDescription>
                  Автор: {caseItem.author_name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{caseItem.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    Начальное здоровье: {caseItem.initial_health} HP
                  </span>
                  <Button size="sm">
                    Начать кейс
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}