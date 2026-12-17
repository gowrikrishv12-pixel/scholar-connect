import { useEffect, useState } from 'react'
import { AcademicInfoSection, DocumentChecklist, EligibilitySection, PersonalInfoSection, ScholarshipPreferences } from '../components/profile/ProfileSections'
import ProfileCompletion from '../components/profile/ProfileCompletion'
import { demoProfile } from '../data/demoData'

const storageKey = 'scholarconnect-demo-profile'

function StudentProfilePage() {
  const [form, setForm] = useState(() => { try { return { ...demoProfile, ...JSON.parse(localStorage.getItem(storageKey)) } } catch { return demoProfile } })
  const [editing, setEditing] = useState(false)
  const [savedForm, setSavedForm] = useState(form)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  useEffect(() => { if (message) { const timer = window.setTimeout(() => setMessage(''), 3500); return () => window.clearTimeout(timer) } }, [message])
  const update = (event) => { setForm({ ...form, [event.target.name]: event.target.value }); setErrors({ ...errors, [event.target.name]: '' }) }
  const togglePreference = (option) => setForm({ ...form, preferences: form.preferences.includes(option) ? form.preferences.filter((item) => item !== option) : [...form.preferences, option] })
  const validate = () => { const next = {}; ['fullName', 'phone', 'college', 'state', 'course', 'branch', 'year'].forEach((field) => { if (!form[field]) next[field] = 'This field is required.' }); if (form.phone && !/^\+?[0-9 ()-]{8,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number.'; return next }
  const save = () => { const next = validate(); setErrors(next); if (Object.keys(next).length) return; localStorage.setItem(storageKey, JSON.stringify(form)); setSavedForm(form); setEditing(false); setMessage('Profile updated successfully.') }
  const cancel = () => { setForm(savedForm); setErrors({}); setEditing(false) }
  const percentage = Math.min(100, 45 + (form.income ? 10 : 0) + (form.cgpa ? 10 : 0) + (form.preferences.length ? 15 : 0))
  const incomplete = [!form.income && 'Income range', !form.cgpa && 'Academic performance', !form.preferences.length && 'Scholarship preferences'].filter(Boolean)

  return <div className="dashboard-content profile-page"><div className="profile-page-header"><div><p className="dashboard-kicker">Demo student account</p><h2>My Profile</h2><p>Keep your profile updated to discover opportunities that may match your information.</p></div><div className="profile-header-progress"><span>Profile Completion</span><strong>{percentage}%</strong><div><i style={{ width: `${percentage}%` }} /></div></div></div>{message && <div className="profile-toast" role="status">✓ {message}</div>}<div className="profile-layout"><div className="profile-main"><div className="profile-actions"><span>{editing ? 'Editing demo profile' : 'View mode'}</span>{editing ? <div><button className="profile-cancel" type="button" onClick={cancel}>Cancel</button><button className="dashboard-primary" type="button" onClick={save}>Save Changes <span aria-hidden="true">↗</span></button></div> : <button className="dashboard-primary" type="button" onClick={() => setEditing(true)}>Edit Profile <span aria-hidden="true">↗</span></button>}</div><PersonalInfoSection form={form} update={update} errors={errors} editing={editing} /><AcademicInfoSection form={form} update={update} errors={errors} editing={editing} /><EligibilitySection form={form} update={update} errors={errors} editing={editing} /><ScholarshipPreferences form={form} togglePreference={togglePreference} editing={editing} /><DocumentChecklist /></div><div className="profile-aside"><ProfileCompletion percentage={percentage} incomplete={incomplete} onComplete={() => setEditing(true)} /><aside className="profile-summary"><span className="profile-summary-avatar">DS</span><h3>Demo Student</h3><p>Student</p><dl><div><dt>College</dt><dd>{form.college}</dd></div><div><dt>Course</dt><dd>{form.course}</dd></div><div><dt>Year</dt><dd>{form.year}</dd></div></dl><span className="summary-label">Demo profile summary</span></aside></div></div></div>
}

export default StudentProfilePage
