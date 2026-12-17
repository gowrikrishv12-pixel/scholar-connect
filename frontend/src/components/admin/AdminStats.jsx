import { adminStats } from '../../utils/adminData'

function AdminStats() {
  const stats = [
    { icon: '⌕', label: 'Total Scholarships', value: adminStats.getTotalScholarships(), demo: true },
    { icon: '◈', label: 'Government Schemes', value: adminStats.getTotalSchemes(), demo: true },
    { icon: '⌁', label: 'College Scholarships', value: adminStats.getTotalCollegeScholarships(), demo: true },
    { icon: '⚡', label: 'Pending Verification', value: adminStats.getPendingVerification(), demo: true },
    { icon: '✓', label: 'Published Opportunities', value: adminStats.getPublishedCount(), demo: true },
    { icon: '◆', label: 'Colleges', value: adminStats.getTotalColleges(), demo: true },
  ]

  return (
    <div className="admin-stats">
      {stats.map((stat, idx) => (
        <div key={idx} className="admin-stat-card">
          <div className="admin-stat-icon">{stat.icon}</div>
          <div className="admin-stat-content">
            <div className="admin-stat-label">{stat.label}</div>
            <div className="admin-stat-value">{stat.value}</div>
            {stat.demo && <div className="admin-stat-demo">Demo data</div>}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AdminStats
