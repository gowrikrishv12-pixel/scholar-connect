import { Link } from 'react-router-dom'

function AdminQuickActions() {
  const actions = [
    { icon: '+', label: 'Add Scholarship', path: '/admin/opportunities/new?type=Scholarship' },
    { icon: '+', label: 'Add Government Scheme', path: '/admin/opportunities/new?type=Government Scheme' },
    { icon: '+', label: 'Add College Scholarship', path: '/admin/opportunities/new?type=College Scholarship' },
    { icon: '◆', label: 'Manage Colleges', path: '/admin/colleges' },
    { icon: '⚡', label: 'Review Pending', path: '/admin/scholarships?verification=Pending Review' },
  ]

  return (
    <div className="admin-quick-actions">
      <h2>Quick Actions</h2>
      <div className="admin-actions-grid">
        {actions.map((action, idx) => (
          <Link
            key={idx}
            to={action.path}
            className="admin-action-btn"
            title={action.label}
          >
            <span className="admin-action-icon">{action.icon}</span>
            <span className="admin-action-label">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default AdminQuickActions
