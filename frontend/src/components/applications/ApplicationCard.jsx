import { Link } from 'react-router-dom'
import ApplicationTimeline from './ApplicationTimeline'

function ApplicationCard({ application, opportunity, onEdit, onRemove, onStatus }) {
  const path = opportunity.path === '#' ? '#' : opportunity.path
  return <article className="application-card"><div className="application-card-top"><span className="demo-badge">Demo application</span><span className={`status-badge status-${application.status.toLowerCase().replaceAll(' ', '-')}`}>{application.status}</span></div><p className="application-type">{application.opportunityType}</p><h3>{opportunity.name}</h3><p className="application-provider">{opportunity.provider}</p><div className="application-card-details"><span>Application date<strong>{application.applicationDate || 'Not added'}</strong></span><span>Deadline<strong>{opportunity.deadline || 'Demo deadline'}</strong></span><span>Last updated<strong>{application.updatedAt || 'Demo update'}</strong></span></div><ApplicationTimeline status={application.status} />{application.notes && <p className="application-notes">Note: {application.notes}</p>}<div className="application-card-actions"><Link to={path}>View Details</Link><button type="button" onClick={() => onStatus(application)}>Update Status</button><button type="button" onClick={() => onEdit(application)}>Edit</button><button className="danger-action" type="button" onClick={() => onRemove(application)}>Remove</button></div></article>
}
export default ApplicationCard
