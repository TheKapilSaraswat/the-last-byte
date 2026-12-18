import { useState, type FormEvent } from 'react'
import { ArrowRight, ArrowLeft, LockKeyhole } from 'lucide-react'
import { adminApi, adminApiConfigured, errorMessage } from '../api'
import type { AdminUser } from '../types'
import { Button, ErrorNote, Field } from './ui'

export function LoginScreen({ onSignedIn }: { onSignedIn: (admin: AdminUser) => void }) {
  const resetToken = new URLSearchParams(window.location.search).get('reset')
  const [mode, setMode] = useState<'login' | 'forgot' | 'reset'>(resetToken ? 'reset' : 'login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (loading) return
    setLoading(true)
    setError(null)
    setNotice(null)
    try {
      if (mode === 'forgot') {
        await adminApi.requestPasswordReset(email.trim())
        setNotice('If that account exists, a password reset email has been sent.')
      } else if (mode === 'reset' && resetToken) {
        await adminApi.resetPassword(password, newPassword)
        setMode('login')
        setPassword('')
        setNewPassword('')
        setNotice('Password reset successfully. You can now sign in.')
        window.history.replaceState({}, '', '/admin')
      } else {
        const { admin } = await adminApi.login(email.trim(), password)
        onSignedIn(admin)
      }
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="theme-dark relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian px-5 py-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 60% at 50% 0%, rgba(198,255,94,0.08) 0%, transparent 55%), var(--c-obsidian)',
          }}
        />
      </div>

      <div className="w-full max-w-md">
        <a href="/" className="mono mb-8 inline-flex text-2xs uppercase tracking-widest" style={{ color: 'var(--c-muted)' }}>
          ← Back to site
        </a>

        <div
          className="border p-7 sm:p-9"
          style={{
            borderColor: 'var(--c-line-strong)',
            background: 'var(--c-surface)',
            borderRadius: 'var(--radius-lg)',
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full"
              style={{ background: 'var(--c-lime-14)', color: 'var(--c-lime)' }}
            >
              <LockKeyhole size={16} aria-hidden="true" />
            </span>
            <p className="eyebrow" style={{ color: 'var(--c-lime)' }}>
              Admin access
            </p>
          </div>

          <h1 className="mt-5 text-3xl">{mode === 'login' ? 'Sign in.' : mode === 'forgot' ? 'Forgot password.' : 'Set a new password.'}</h1>
          <p className="mt-2 text-sm" style={{ color: 'var(--c-ink-2)' }}>
            {mode === 'login' ? 'The Last Byte control room. Authorised staff only.' : mode === 'forgot' ? 'Enter your admin email. A one-time code will be sent to the recovery email.' : 'Enter the one-time code and choose a new password.'}
          </p>

          {!adminApiConfigured() && (
            <div className="mt-6">
              <ErrorNote message="The admin API is not configured for this build. Set VITE_API_BASE_URL and redeploy." />
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
            {mode !== 'reset' && <Field label="Email">
              <input
                type="email"
                className="field-input"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@thelastbyte.in"
                required
              />
            </Field>}

            {mode !== 'reset' && <Field label="Password">
              <input
                type="password"
                className="field-input"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                required
              />
            </Field>}

            {mode === 'reset' && <>
            <Field label="One-time code">
              <input type="text" className="field-input" inputMode="numeric" autoComplete="one-time-code" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="6-digit code" required />
            </Field>
            <Field label="New password">
              <input type="password" className="field-input" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="At least 12 characters" required />
            </Field></>}

            {error && <ErrorNote message={error} />}
            {notice && <p className="border p-3 text-sm" style={{ borderColor: 'var(--c-lime-24)', color: 'var(--c-ink-2)' }}>{notice}</p>}

            <Button type="submit" loading={loading} disabled={!adminApiConfigured()} className="w-full">
              {mode === 'login' ? 'Sign in' : mode === 'forgot' ? 'Email reset link' : 'Reset password'}
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </form>

          <div className="mt-5 flex justify-center gap-4 text-xs" style={{ color: 'var(--c-muted)' }}>
            {mode === 'login' ? <button type="button" onClick={() => { setMode('forgot'); setError(null); setNotice(null) }}>Forgot password?</button> : <button type="button" onClick={() => { setMode('login'); setError(null); setNotice(null) }}><ArrowLeft size={13} className="mr-1 inline" /> Back to sign in</button>}
          </div>
        </div>

        <p className="mt-6 text-center text-xs" style={{ color: 'var(--c-muted)' }}>
          Sessions are protected by an HttpOnly cookie and a CSRF token. Sign-in attempts are rate limited.
        </p>
      </div>
    </div>
  )
}
