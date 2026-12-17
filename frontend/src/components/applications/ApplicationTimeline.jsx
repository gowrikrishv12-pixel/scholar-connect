const stages = ['Interested', 'Application Started', 'Submitted', 'Under Review', 'Approved']
function ApplicationTimeline({ status }) {
  const current = stages.indexOf(status); const isRejected = status === 'Rejected'
  return <div className="application-timeline" aria-label={`Current application status: ${status}`}>{stages.map((stage, index) => <div className={index < current || index === current ? 'complete' : ''} key={stage}><span>{isRejected && index === current ? '!' : index < current || index === current ? '✓' : '○'}</span><small>{stage}</small></div>)}</div>
}
export default ApplicationTimeline
