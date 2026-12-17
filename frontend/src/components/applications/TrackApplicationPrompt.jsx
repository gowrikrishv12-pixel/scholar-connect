import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import ApplicationForm from './ApplicationForm'
import { readApplications, resolveOpportunity } from '../../utils/applicationData'

function TrackApplicationPrompt() {
  const location = useLocation(); const match = location.pathname.match(/^\/(scholarships|schemes|college-scholarships)\/([^/]+)$/); const [formOpen, setFormOpen] = useState(false); const [message, setMessage] = useState('')
  if (!match) return null
  const type = match[1] === 'scholarships' ? 'Scholarship' : match[1] === 'schemes' ? 'Government Scheme' : 'College Scholarship'; const opportunity = resolveOpportunity(type, match[2]); const existing = readApplications().find((item) => item.opportunityId === match[2])
  const save = (record) => { const now = new Date().toISOString().slice(0, 10); const next = [...readApplications(), { ...record, id: `application-${Date.now()}`, opportunityId: match[2], opportunityType: type, opportunityName: opportunity.name, provider: opportunity.provider, category: opportunity.category, deadline: opportunity.deadline || 'Demo deadline', createdAt: now, updatedAt: now }]; localStorage.setItem('scholarconnect_applications', JSON.stringify(next)); setFormOpen(false); setMessage('Application added to your tracker.') }
  return <div className="track-prompt"><span>{existing ? 'Already tracked in your application tracker.' : 'Want to keep this opportunity organized?'}</span>{existing ? <a href="/student/applications">Update Application</a> : <button type="button" onClick={() => setFormOpen(true)}>Track Application</button>}{message && <small role="status">{message}</small>}{formOpen && <ApplicationForm initialOpportunity={opportunity} onSave={save} onClose={() => setFormOpen(false)} />}</div>
}
export default TrackApplicationPrompt
