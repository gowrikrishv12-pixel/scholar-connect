import AdminDashboardLayout from '../layouts/AdminDashboardLayout'
import AdminStats from '../components/admin/AdminStats'
import AdminQuickActions from '../components/admin/AdminQuickActions'
import RecentActivity from '../components/admin/RecentActivity'
import '../admin.css'

function AdminDashboardPage() {
  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="admin-page-subtitle">Manage scholarships, government schemes, and college opportunities.</p>
          </div>
          <div className="admin-demo-badge">
            <span className="admin-badge">Admin Demo Mode</span>
          </div>
        </div>

        <AdminStats />

        <div className="admin-dashboard-grid">
          <div className="admin-dashboard-col-full">
            <AdminQuickActions />
          </div>

          <div className="admin-dashboard-col-full">
            <RecentActivity />
          </div>
        </div>
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminDashboardPage
