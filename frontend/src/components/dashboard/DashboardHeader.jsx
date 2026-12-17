function DashboardHeader({ onMenuOpen }) {
  return <header className="dashboard-header"><button className="dashboard-menu" type="button" aria-label="Open navigation menu" onClick={onMenuOpen}>☰</button><div><p className="dashboard-kicker">Student workspace</p><h1>Student Dashboard</h1></div><div className="dashboard-user"><button className="notification-button" type="button" aria-label="View demo notifications">♧<span /></button><button className="profile-button" type="button" aria-label="Open Demo Student menu"><span className="avatar">DS</span><span className="profile-copy"><strong>Demo Student</strong><small>Demo account</small></span><span aria-hidden="true">⌄</span></button></div></header>
}

export default DashboardHeader
