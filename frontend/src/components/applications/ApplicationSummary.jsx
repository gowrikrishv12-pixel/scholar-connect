function ApplicationSummary({ applications }) {
  const counts = [['Total Applications', applications.length, '✦'], ['In Progress', applications.filter((item) => ['Interested', 'Application Started'].includes(item.status)).length, '◷'], ['Submitted', applications.filter((item) => item.status === 'Submitted').length, '✓'], ['Under Review', applications.filter((item) => item.status === 'Under Review').length, '◎'], ['Approved', applications.filter((item) => item.status === 'Approved').length, '★']]
  return <div className="application-summary">{counts.map(([label, count, icon]) => <div key={label}><span>{icon}</span><strong>{count}</strong><small>{label}</small></div>)}</div>
}
export default ApplicationSummary
