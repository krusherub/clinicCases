import RegisterForm from "@/components/auth/RegisterForm"
import Link from "next/link"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-6">
        {/* Заголовок */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Создать аккаунт
          </h1>
          <p className="text-gray-600 mt-2">
            Присоединяйтесь к платформе клинических кейсов
          </p>
        </div>

        {/* Форма регистрации */}
        <RegisterForm />

        {/* Ссылка на вход */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Уже есть аккаунт?{" "}
            <Link 
              href="/auth/signin" 
              className="text-blue-600 hover:text-blue-500 font-medium"
            >
              Войти
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}