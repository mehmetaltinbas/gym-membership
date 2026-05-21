import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import { AuthLayout } from './AuthLayout.js'
import { TextField } from '../../../shared/components/TextField.js'
import { Button } from '../../../shared/components/Button.js'
import { useAuth } from '../hooks/use-auth.hook.js'
import { validateEmail } from '../utils/validate-email.util.js'

const POINTS = [
  'A single workspace for the front desk',
  'Register members in seconds',
  'Built-in class and booking management',
]

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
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
    if (!form.name.trim()) next.name = 'Full name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!validateEmail(form.email)) next.email = 'Enter a valid email address.'
    if (!form.password) next.password = 'Password is required.'
    else if (form.password.length < 6) next.password = 'Use at least 6 characters.'
    if (form.confirm !== form.password) next.confirm = 'Passwords do not match.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const result = await register(form)
    if (!result.ok) {
      setFormError(result.error)
      return
    }
    navigate('/dashboard')
  }

  return (
    <AuthLayout quote="Join the team behind a" highlight="stronger community." points={POINTS}>
      <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
      <p className="mt-1 text-sm text-muted">Register as a staff member.</p>

      {formError && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-claret-soft px-3 py-2.5 text-sm font-medium text-claret">
          <AlertCircle size={16} />
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <TextField
          label="Full name" name="name" placeholder="Jamie Rivera"
          value={form.name} onChange={update('name')} error={errors.name}
        />
        <TextField
          label="Email address" type="email" name="email" placeholder="you@gym.com"
          value={form.email} onChange={update('email')} error={errors.email}
        />
        <div className="grid grid-cols-2 gap-3">
          <TextField
            label="Password" type="password" name="password" placeholder="••••••••"
            value={form.password} onChange={update('password')} error={errors.password}
          />
          <TextField
            label="Confirm" type="password" name="confirm" placeholder="••••••••"
            value={form.confirm} onChange={update('confirm')} error={errors.confirm}
          />
        </div>
        <Button type="submit" size="lg" className="w-full">Create account</Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-claret">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
