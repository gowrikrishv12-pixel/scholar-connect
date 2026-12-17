import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import FormField from '../components/auth/FormField'

function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')
  const submit = (event) => { event.preventDefault(); if (!email) { setError('Email address is required.'); return } if (!/^\S+@\S+\.\S+$/.test(email)) { setError('Enter a valid email address.'); return } setError(''); setStatus('loading'); window.setTimeout(() => setStatus('success'), 650) }
  return <AuthLayout eyebrow="Account help" title="Reset Your Password" description="Enter your email and we will show you how this flow will work in the finished product.">{status === 'success' ? <div className="success-state" role="status"><span className="success-icon">✓</span><h3>Reset link simulated.</h3><p>No email was sent. Actual password reset will be connected to the backend later.</p><Link className="outline-button dark-outline" to="/login">Back to login</Link></div> : <form className="auth-form" onSubmit={submit} noValidate><FormField label="Email Address" name="reset-email" type="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required error={error} /><button className="form-submit" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Preparing...' : 'Send Reset Link'} <span aria-hidden="true">↗</span></button><p className="auth-switch"><Link to="/login">Back to login</Link></p></form>}</AuthLayout>
}

export default ForgotPasswordPage
