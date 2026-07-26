import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Wallet, UserPlus } from 'lucide-react'

import { registerUser } from '../api/client'

export function RegisterPage() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await registerUser({ email, username, password })
      navigate('/login')
    } catch {
      setError('Registration failed')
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

          <h2 className="text-3xl font-bold text-white">Create account</h2>

          <p className="mt-2 text-sm text-slate-400">
            Start tracking your finances with FinanceFlow
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-slate-400" htmlFor="register-username">
              Username
            </label>
            <input
              id="register-username"
              className="w-full rounded-xl border border-slate-700 bg-[#0B1120] p-4 text-base text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30"
              type="text"
              placeholder="johndoe"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-400" htmlFor="register-email">
              Email
            </label>
            <input
              id="register-email"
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
            <label className="mb-2 block text-sm text-slate-400" htmlFor="register-password">
              Password
            </label>
            <input
              id="register-password"
              className="w-full rounded-xl border border-slate-700 bg-[#0B1120] p-4 text-base text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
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
          <UserPlus size={20} />
          {loading ? 'Creating account...' : 'Register'}
        </button>

        <p className="mt-8 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-cyan-400 transition hover:text-cyan-300">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage