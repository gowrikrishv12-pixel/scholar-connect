import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormField from './FormField'
import PasswordInput from './PasswordInput'
import { adminAuth } from '../../utils/adminData'

function LoginForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value })
  const validate = () => {
    const nextErrors = {}
    if (!form.email) nextErrors.email = 'Email address is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (!form.password) nextErrors.password = 'Password is required.'
    else if (form.password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    return nextErrors
  }
  const submit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setStatus('loading')
    window.setTimeout(() => setStatus('success'), 650)
  }
  const demoLogin = () => { setErrors({}); setStatus('loading'); window.setTimeout(() => setStatus('success'), 650) }
  const adminLogin = () => { 
    adminAuth.simulateLogin()
    navigate('/admin/dashboard')
  }

  if (status === 'success') return <div className="success-state" role="status"><span className="success-icon">✓</span><h3>Welcome to the demo.</h3><p>Your sign-in was simulated successfully. Real authentication will be connected in a later phase.</p><button className="outline-button dark-outline" type="button" onClick={() => setStatus('idle')}>Back to sign in</button></div>

  return <form className="auth-form" onSubmit={submit} noValidate><FormField label="Email Address" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={updateField} required error={errors.email} /><FormField label="Password" name="password" required error={errors.password}><PasswordInput id="password" name="password" value={form.password} onChange={updateField} error={errors.password} /></FormField><div className="form-options"><label className="check-label"><input type="checkbox" name="remember" checked={form.remember} onChange={updateField} /> <span>Remember me</span></label><Link to="/forgot-password">Forgot password?</Link></div><button className="form-submit" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Signing in...' : 'Login'} <span aria-hidden="true">↗</span></button><div className="form-divider"><span>or</span></div><button className="demo-button" type="button" onClick={demoLogin} disabled={status === 'loading'}>Continue as Demo Student</button><button className="demo-button" type="button" onClick={adminLogin} style={{marginTop: '0.5rem'}}>Continue as Demo Admin</button><p className="auth-switch">Don't have an account? <Link to="/register">Create an account</Link></p></form>
}

export default LoginForm
