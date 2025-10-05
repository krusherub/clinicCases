"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  // Если не авторизован - перенаправляем на вход
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
    }
  }, [status, router])

  // Показываем загрузку
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Загрузка...</div>
      </div>
    )
  }

  // Если не авторизован
  if (!session) {
    return null
  }

  const handleLogout = async () => {
    await signOut({ redirect: false })
    router.push("/auth/signin")
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Шапка */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Дашборд
            </h1>
            <p className="text-gray-600">
              Добро пожаловать в платформу клинических кейсов
            </p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Выйти
          </Button>
        </div>

        {/* Информация о пользователе */}
        <Card>
          <CardHeader>
            <CardTitle>Информация о пользователе</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p><strong>Email:</strong> {session.user.email}</p>
              <p><strong>ID:</strong> {session.user.id}</p>
              <p><strong>Роль:</strong> {session.user.role}</p>
            </div>
          </CardContent>
        </Card>

        {/* Заглушки для будущего функционала */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Мои кейсы</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Здесь будут отображаться ваши клинические кейсы
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Статистика</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Статистика изучения кейсов
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Уведомления</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Новые кейсы и обновления
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}