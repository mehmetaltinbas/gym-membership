import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { AuthLayout } from './AuthLayout.js'
import { TextField } from '../../../shared/components/TextField.js'
import { Button } from '../../../shared/components/Button.js'
import { useAuth } from '../hooks/use-auth.hook.js'
import { validateEmail } from '../utils/validate-email.util.js'

const POINTS = [
  'Manage every membership in one place',
  'Track class schedules and bookings',
  'Monitor membership and attendance',
]

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  const update = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value })
    setErrors({ ...errors, [key]: undefined })
    setFormError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!validateEmail(form.email)) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = await login(form.email, form.password)
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    navigate('/dashboard')
  }

  return (
    <AuthLayout quote="Stronger every day starts with the" highlight="right system." points={POINTS}>
      <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
      <p className="mt-1 text-sm text-muted">Sign in to the management portal.</p>

      {formError && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-claret-soft px-3 py-2.5 text-sm font-medium text-claret">
          <AlertCircle size={16} />
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <TextField
          label="Email address" type="email" name="email" placeholder="you@gym.com"
          value={form.email} onChange={update('email')} error={errors.email}
        />
        <TextField
          label="Password" type="password" name="password" placeholder="••••••••"
          value={form.password} onChange={update('password')} error={errors.password}
        />
        <Button type="submit" size="lg" className="w-full">Sign in</Button>
      </form>

      <div className="mt-5 rounded-lg bg-claret-soft px-3.5 py-3 text-xs text-claret">
        <span className="font-bold">Demo account</span> — email{' '}
        <span className="font-semibold">admin@gym.com</span>, password{' '}
        <span className="font-semibold">admin123</span>
      </div>

      <p className="mt-5 text-center text-sm text-muted">
        New staff member?{' '}
        <Link to="/register" className="font-semibold text-claret">Create an account</Link>
      </p>
    </AuthLayout>
  )
}
