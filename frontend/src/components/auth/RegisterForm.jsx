import { useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from './FormField'
import PasswordInput from './PasswordInput'

const initialForm = { fullName: '', email: '', phone: '', password: '', confirmPassword: '', college: '', state: '', course: '', branch: '', year: '', cgpa: '', income: '', terms: false }

function RegisterForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value })
  const validate = () => {
    const nextErrors = {}
    const required = ['fullName', 'email', 'phone', 'password', 'confirmPassword', 'college', 'state', 'course', 'branch', 'year']
    required.forEach((field) => { if (!form[field]) nextErrors[field] = 'This field is required.' })
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (form.phone && !/^\+?[0-9 ()-]{8,15}$/.test(form.phone)) nextErrors.phone = 'Enter a valid phone number.'
    if (form.password && form.password.length < 8) nextErrors.password = 'Use at least 8 characters.'
    if (form.confirmPassword && form.password !== form.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match.'
    if (!form.terms) nextErrors.terms = 'Please accept the terms to continue.'
    return nextErrors
  }
  const submit = (event) => { event.preventDefault(); const nextErrors = validate(); setErrors(nextErrors); if (Object.keys(nextErrors).length) return; setStatus('loading'); window.setTimeout(() => setStatus('success'), 700) }
  if (status === 'success') return <div className="success-state" role="status"><span className="success-icon">✓</span><h3>Your demo profile is ready.</h3><p>Registration was simulated successfully. No account information was sent or stored.</p><button className="outline-button dark-outline" type="button" onClick={() => setStatus('idle')}>Create another demo profile</button></div>
  return <form className="auth-form register-form" onSubmit={submit} noValidate><fieldset><legend>Personal information</legend><div className="form-grid"><FormField label="Full Name" name="fullName" value={form.fullName} onChange={updateField} placeholder="Your full name" required error={errors.fullName} /><FormField label="Email Address" name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required error={errors.email} /><FormField label="Phone Number" name="phone" type="tel" value={form.phone} onChange={updateField} placeholder="+91 00000 00000" required error={errors.phone} /></div></fieldset><fieldset><legend>Account</legend><div className="form-grid"><FormField label="Password" name="password" required error={errors.password}><PasswordInput id="register-password" name="password" value={form.password} onChange={updateField} error={errors.password} /></FormField><FormField label="Confirm Password" name="confirmPassword" required error={errors.confirmPassword}><PasswordInput id="confirmPassword" name="confirmPassword" value={form.confirmPassword} onChange={updateField} error={errors.confirmPassword} /></FormField></div></fieldset><fieldset><legend>Academic information</legend><div className="form-grid"><FormField label="College" name="college" value={form.college} onChange={updateField} placeholder="Select or enter your college" required error={errors.college} /><FormField label="State" name="state" value={form.state} onChange={updateField} placeholder="Select your state" required error={errors.state} /><FormField label="Course" name="course" value={form.course} onChange={updateField} placeholder="e.g. B.Tech" required error={errors.course} /><FormField label="Branch" name="branch" value={form.branch} onChange={updateField} placeholder="e.g. Computer Science" required error={errors.branch} /><FormField label="Year of Study" name="year" value={form.year} onChange={updateField} placeholder="Select year" required error={errors.year} /><FormField label="CGPA / Percentage" name="cgpa" value={form.cgpa} onChange={updateField} placeholder="Optional" /><FormField label="Annual Family Income Range" name="income" value={form.income} onChange={updateField} placeholder="Optional" /></div></fieldset><label className={`terms-label ${errors.terms ? 'has-error' : ''}`}><input type="checkbox" name="terms" checked={form.terms} onChange={updateField} /> <span>I agree to the demo Terms and Conditions.</span></label>{errors.terms && <small className="field-error" role="alert">{errors.terms}</small>}<button className="form-submit" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Creating account...' : 'Create Account'} <span aria-hidden="true">↗</span></button><p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p></form>
}

export default RegisterForm
