import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wallet, LogIn } from 'lucide-react'

import { loginUser } from '../api/client'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const navigate = useNavigate()
  const { refreshUser } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await loginUser({ email, password })
      localStorage.setItem('token', response.access_token)
      await refreshUser()
      navigate('/')
    } catch {
      setError('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B1120] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-2xl border border-slate-800 bg-[#111827] p-12 shadow-lg"
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-5 rounded-xl bg-cyan-500/10 p-4">
            <Wallet size={36} className="text-cyan-400" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            FinanceFlow
          </h1>

          <p className="mt-1 text-base text-cyan-400">
            The perfect place to master your budget
          </p>

          <div className="mt-8 mb-3 h-px w-16 bg-slate-800" />

          <h2 className="text-3xl font-bold text-white">Welcome back</h2>

          <p className="mt-2 text-sm text-slate-400">
            Log in to your FinanceFlow account
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-slate-400" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              className="w-full rounded-xl border border-slate-700 bg-[#0B1120] p-4 text-base text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30"
              type="email"
              placeholder="john@email.com"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-400" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              className="w-full rounded-xl border border-slate-700 bg-[#0B1120] p-4 text-base text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-4 text-base font-semibold text-white transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:ring-offset-2 focus:ring-offset-[#111827] disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={loading}
        >
          <LogIn size={20} />
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="mt-8 text-center text-sm text-slate-400">
          Don't have an account?{' '}
          <Link to="/register" className="font-medium text-cyan-400 transition hover:text-cyan-300">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}

export default LoginPage