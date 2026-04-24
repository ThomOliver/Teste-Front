import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'

import { useAuth } from '../../providers/AuthProvider'
import { loginSchema, type LoginFormData } from '../../schemas/login'

export default function LoginPage() {
  const navigate = useNavigate()
  const { signIn } = useAuth()

  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginFormData) {
    try {
      setLoading(true)
      setErrorMessage('')

      await signIn(data.username, data.password)
      navigate('/home')
    } catch {
      setErrorMessage('Usuário ou senha inválidos')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm"
      >
        <h1 className="text-2xl font-bold mb-6">Login</h1>

        {errorMessage && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {errorMessage}
          </p>
        )}

        <div className="mb-4">
          <input
            placeholder="Usuário"
            autoComplete="username"
            {...register('username')}
            className="w-full border p-3 rounded-lg mb-1 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.username && (
            <p className="text-red-500 text-sm">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="mb-6">
          <input
            type="password"
            placeholder="Senha"
            autoComplete="current-password"
            {...register('password')}
            className="w-full border p-3 rounded-lg mb-1 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            bg-blue-600
            text-white
            p-3
            rounded-lg
            font-medium
            hover:bg-blue-700
            transition-colors
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}