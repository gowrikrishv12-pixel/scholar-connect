import { dashboardScholarships, dashboardStats, upcomingDeadlines } from '../../data/demoData'

export function StatCard({ stat }) {
  const [icon, label, value, note, tone] = stat
  return <article className={`dashboard-stat ${tone}`}><span className="stat-icon" aria-hidden="true">{icon}</span><div><p>{label}</p><strong>{value}</strong><small>{note}</small></div></article>
}

export function StatsGrid() { return <div className="dashboard-stats">{dashboardStats.map((stat) => <StatCard key={stat[1]} stat={stat} />)}</div> }

export function ScholarshipCard({ scholarship }) {
  const [name, provider, match, deadline, benefit, type] = scholarship
  return <article className="dashboard-scholarship"><div className="scholarship-card-head"><span className="demo-badge">Demo opportunity</span><button type="button" aria-label={`Save ${name}`}>♡</button></div><p className="scholarship-type">{type}</p><h3>{name}</h3><p className="provider">{provider}</p><div className="match-row"><span><b>{match}</b> profile match</span><span className="match-bar"><i style={{ width: match }} /></span></div><dl><div><dt>Deadline</dt><dd>{deadline}</dd></div><div><dt>Benefit</dt><dd>{benefit}</dd></div></dl><a className="card-action" href="#demo-details">View details <span aria-hidden="true">↗</span></a></article>
}

export function ScholarshipGrid() { return <div className="dashboard-scholarship-grid">{dashboardScholarships.map((scholarship) => <ScholarshipCard key={scholarship[0]} scholarship={scholarship} />)}</div> }

export function DeadlinePanel() { return <section className="dashboard-panel deadline-panel"><div className="panel-title"><div><p className="dashboard-kicker">Keep an eye on</p><h2>Upcoming Deadlines</h2></div><span className="panel-symbol">◷</span></div>{upcomingDeadlines.map(([name, deadline, days]) => <div className="deadline-row" key={name}><span className="deadline-dot" /><div><strong>{name}</strong><small>{deadline}</small></div><span className="deadline-days">{days}</span><button type="button" aria-label={`Set reminder for ${name}`}>♧</button></div>)}<a className="panel-link" href="/student/reminders">View all reminders <span aria-hidden="true">↗</span></a></section>}
