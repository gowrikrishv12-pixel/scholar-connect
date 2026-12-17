import { useState } from 'react'
import AdminDashboardLayout from '../layouts/AdminDashboardLayout'
import AdminOpportunityTable from '../components/admin/AdminOpportunityTable'
import { adminOpportunities } from '../utils/adminData'
import { Link } from 'react-router-dom'

function AdminSchemesPage() {
  const [schemes, setSchemes] = useState(() => adminOpportunities.filterByType('Government Scheme'))

  const handleDelete = (id) => {
    adminOpportunities.delete(id)
    setSchemes(adminOpportunities.filterByType('Government Scheme'))
  }

  const handlePublish = (id) => {
    adminOpportunities.publish(id)
    setSchemes(adminOpportunities.filterByType('Government Scheme'))
  }

  const handleUnpublish = (id) => {
    adminOpportunities.unpublish(id)
    setSchemes(adminOpportunities.filterByType('Government Scheme'))
  }

  const handleVerify = (id) => {
    adminOpportunities.verify(id)
    setSchemes(adminOpportunities.filterByType('Government Scheme'))
  }

  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <div>
            <h1>Government Scheme Management</h1>
            <p className="admin-page-subtitle">Manage government schemes and programs.</p>
          </div>
          <Link to="/admin/opportunities/new?type=Government Scheme" className="admin-btn admin-btn-primary">
            + Add Scheme
          </Link>
        </div>

        <AdminOpportunityTable
          opportunities={schemes}
          onDelete={handleDelete}
          onPublish={handlePublish}
          onUnpublish={handleUnpublish}
          onVerify={handleVerify}
          type="Government Scheme"
        />
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminSchemesPage
