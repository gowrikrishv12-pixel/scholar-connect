import { applicationProgress } from '../../data/demoData'

function ApplicationProgress() {
  return <section className="dashboard-panel applications-panel"><div className="panel-title"><div><p className="dashboard-kicker">Your journey so far</p><h2>Application Progress</h2></div><span className="panel-symbol">✓</span></div><div className="application-list">{applicationProgress.map(([name, status, updated], index) => <div className="application-row" key={name}><span className={`application-marker marker-${index}`} /> <div><strong>{name}</strong><span>{status}</span><small>{updated}</small></div></div>)}</div><a className="panel-link" href="#applications">View applications <span aria-hidden="true">↗</span></a></section>
}

export default ApplicationProgress
