import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react'

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [backendStatus, setBackendStatus] = useState<'ready' | 'unconfigured' | 'offline'>('ready')
  const [error, setError] = useState('')

  useEffect(() => {
    document.title = 'Admin Sign In | CHAKRADHAR PATI'
    let meta = document.querySelector('meta[name="robots"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'robots')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'noindex, nofollow')

    // Verify existing server-side HttpOnly session cookie
    fetch('/api/admin/session', { credentials: 'include' })
      .then(async (res) => {
        if (res.ok) {
          const data = (await res.json()) as { authenticated?: boolean }
          if (data.authenticated) {
            navigate('/admin/dashboard', { replace: true })
            return
          }
          setBackendStatus('ready')
        } else if (res.status === 503) {
          setBackendStatus('unconfigured')
        } else if (res.status === 404) {
          setBackendStatus('offline')
        } else {
          setBackendStatus('ready')
        }
      })
      .catch(() => {
        setBackendStatus('offline')
      })
      .finally(() => setChecking(false))

    return () => {
      meta?.setAttribute('content', 'index, follow')
    }
  }, [navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!username.trim() || !password) {
      setError('Please enter both username and password.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username: username.trim(), password }),
      })
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
      }

      if (res.ok && data.ok) {
        navigate('/admin/dashboard', { replace: true })
        return
      }

      if (res.status === 404) {
        setBackendStatus('offline')
        setError(
          'Authentication API (/api/admin/login) is not running in this static preview. Deploy with the serverless API endpoints and server-side env vars to sign in.',
        )
        return
      }

      setError(data.error ?? 'Invalid username or password.')
    } catch {
      setError('Unable to reach authentication server. Please verify backend deployment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dark-surface relative flex min-h-screen items-center justify-center overflow-hidden bg-[#041024] px-5 py-16 text-white">
      <div className="bg-navy-grid pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#1a56db]/25 blur-[100px]"
      />

      <div className="relative z-10 w-full max-w-md rounded-[30px] border border-white/15 bg-[#071a38]/95 p-8 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.75)] backdrop-blur sm:p-10">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-600/20 text-blue-200">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-blue-300">
              Restricted Access
            </p>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white">
              Admin Console
            </h1>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          Sign in with your administrator credentials to manage portfolio content, awards, and Instagram Reels.
        </p>

        {(backendStatus === 'unconfigured' || backendStatus === 'offline') && (
          <div className="mt-5 rounded-2xl border border-amber-300/35 bg-amber-500/12 p-4 text-xs leading-relaxed text-amber-100">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <p className="font-semibold text-amber-200">
                  Server-side authentication not yet configured
                </p>
                <p className="mt-1 text-amber-100/90">
                  Credentials are never stored in browser code. Deploy the included{' '}
                  <code className="rounded bg-black/30 px-1 font-mono">/api/admin/*</code> endpoints
                  with <code className="rounded bg-black/30 px-1 font-mono">ADMIN_USERNAME</code>,{' '}
                  <code className="rounded bg-black/30 px-1 font-mono">ADMIN_PASSWORD_HASH</code>,
                  and <code className="rounded bg-black/30 px-1 font-mono">ADMIN_SESSION_SECRET</code>.
                </p>
              </div>
            </div>
          </div>
        )}

        {checking ? (
          <p className="mt-8 text-center font-mono text-xs uppercase tracking-[0.18em] text-blue-200">
            Verifying session...
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-username"
                className="block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-blue-200"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/35"
                placeholder="Enter admin username"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-blue-200"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.06] py-3 pl-4 pr-11 text-sm text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/35"
                  placeholder="Enter admin password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-300 transition hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-400/35 bg-red-500/15 p-3.5 text-xs text-red-100"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#071a38] transition hover:bg-blue-100 disabled:opacity-60"
            >
              <ShieldCheck className="h-4 w-4 text-[#1a56db]" />
              <span>{loading ? 'Authenticating...' : 'Sign In to Admin'}</span>
            </button>
          </form>
        )}

        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
          Protected by HttpOnly Session Auth &amp; Rate Limiting
        </p>
      </div>
    </div>
  )
}
