import { NavLink } from 'react-router-dom'

const navigation = [
  ['⌂', 'Dashboard', '/student/dashboard'],
  ['○', 'My Profile', '/student/profile'],
  ['⌕', 'Find Scholarships', '/scholarships'],
  ['◈', 'Government Schemes', '/schemes'],
  ['⌁', 'College Scholarships', '/college-scholarships'],
  ['♡', 'Saved Scholarships', '/student/saved'],
  ['◷', 'Reminders', '/student/reminders'],
  ['✓', 'Application Tracker', '/student/applications'],
  ['✧', 'ScholarBot', '/student/scholarbot'],
]

function StudentSidebar({ open, onClose }) {
  const implemented = ['Dashboard', 'My Profile', 'Find Scholarships', 'Government Schemes', 'College Scholarships', 'Saved Scholarships', 'Reminders', 'Application Tracker', 'ScholarBot']
  return <>{open && <button className="sidebar-backdrop" type="button" aria-label="Close navigation menu" onClick={onClose} />}<aside className={`student-sidebar ${open ? 'is-open' : ''}`} aria-label="Student navigation"><div className="sidebar-brand"><span className="brand-mark">SC</span><span>Scholar<span>Connect</span></span><button className="sidebar-close" type="button" aria-label="Close navigation menu" onClick={onClose}>×</button></div><nav className="student-nav">{navigation.map(([icon, label, to]) => <NavLink className={({ isActive }) => isActive && implemented.includes(label) ? 'active' : ''} to={to} key={label} onClick={onClose}><span aria-hidden="true">{icon}</span>{label}{!implemented.includes(label) && <small>Soon</small>}</NavLink>)}</nav><div className="sidebar-bottom"><NavLink to="/student/dashboard" onClick={onClose}><span aria-hidden="true">⚙</span>Settings</NavLink><NavLink to="/" onClick={onClose}><span aria-hidden="true">↪</span>Logout</NavLink></div></aside></>
}
export default StudentSidebar
