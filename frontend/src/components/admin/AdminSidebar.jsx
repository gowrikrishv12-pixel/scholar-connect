import { Link, useLocation } from 'react-router-dom'

function AdminSidebar({ open, onClose }) {
  const location = useLocation()

  const isActive = (path) => location.pathname.startsWith(path)

  const menuItems = [
    { path: '/admin/dashboard', icon: '⌂', label: 'Dashboard' },
    { path: '/admin/scholarships', icon: '⌕', label: 'Scholarships' },
    { path: '/admin/schemes', icon: '◈', label: 'Government Schemes' },
    { path: '/admin/college-scholarships', icon: '⌁', label: 'College Scholarships' },
    { path: '/admin/opportunities/new', icon: '+', label: 'Add Opportunity' },
    { path: '/admin/colleges', icon: '◆', label: 'Colleges' },
    { path: '/admin/applications', icon: '✓', label: 'Applications' },
    { path: '/admin/settings', icon: '⚙', label: 'Settings' },
  ]

  return (
    <>
      {open && <div className="admin-sidebar-overlay" onClick={onClose} aria-hidden="true" />}

      <aside className={`admin-sidebar ${open ? 'open' : ''}`}>
        <nav className="admin-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`admin-nav-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={onClose}
              aria-current={isActive(item.path) ? 'page' : undefined}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              <span className="admin-nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default AdminSidebar
