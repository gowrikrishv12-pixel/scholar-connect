import { Link } from 'react-router-dom'

function ScholarshipCard({ scholarship, saved, onSave, onReminder }) {
  return <article className="finder-card"><div className="finder-card-top"><span className="demo-badge">
  {scholarship.isBackend ? 'Database Sample' : 'Demo opportunity'}
</span><button className={saved ? 'save-button saved' : 'save-button'} type="button" onClick={() => onSave(scholarship.id)} aria-label={saved ? `Remove ${scholarship.name} from saved scholarships` : `Save ${scholarship.name}`}>{saved ? 'Saved' : 'Save'} <span aria-hidden="true">{saved ? '✓' : '♡'}</span></button></div><p className="scholarship-type">{scholarship.type} · {scholarship.category}</p><h3>{scholarship.name}</h3><p className="provider">{scholarship.provider}</p><div className="finder-match"><strong>{scholarship.matchPercentage}%</strong><span>
  {scholarship.isBackend ? 'Match not calculated' : 'Demo profile match'}
</span><i><b style={{ width: `${scholarship.matchPercentage}%` }} /></i></div><div className="finder-details"><div><span>Deadline</span><strong>{scholarship.deadline}</strong></div><div><span>Benefits</span><strong>{scholarship.benefits}</strong></div></div><p className="eligibility-summary"><strong>Check eligibility</strong> {scholarship.eligibilitySummary}</p><div className="finder-card-actions"><Link className="card-action" to={`/scholarships/${scholarship.id}`}>View details <span aria-hidden="true">↗</span></Link><button type="button" onClick={() => onReminder(scholarship)}>Set Reminder <span aria-hidden="true">◷</span></button></div></article>
}

export default ScholarshipCard
