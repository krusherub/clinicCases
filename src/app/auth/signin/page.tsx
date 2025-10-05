import LoginForm from "@/components/auth/LoginForm"
import Link from "next/link"

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-6">
        {/* Заголовок */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Клинические кейсы
          </h1>
          <p className="text-gray-600 mt-2">
            Платформа для изучения медицинских случаев
          </p>
        </div>

        {/* Форма входа */}
        <LoginForm />

        {/* Ссылка на регистрацию */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Нет аккаунта?{" "}
            <Link 
              href="/auth/signup" 
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              Зарегистрироваться
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}