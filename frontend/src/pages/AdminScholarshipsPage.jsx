import { useState } from 'react'
import AdminDashboardLayout from '../layouts/AdminDashboardLayout'
import AdminOpportunityTable from '../components/admin/AdminOpportunityTable'
import { adminOpportunities } from '../utils/adminData'
import { Link } from 'react-router-dom'

function AdminScholarshipsPage() {
  const [scholarships, setScholarships] = useState(() => adminOpportunities.filterByType('Scholarship'))

  const handleDelete = (id) => {
    adminOpportunities.delete(id)
    setScholarships(adminOpportunities.filterByType('Scholarship'))
  }

  const handlePublish = (id) => {
    adminOpportunities.publish(id)
    setScholarships(adminOpportunities.filterByType('Scholarship'))
  }

  const handleUnpublish = (id) => {
    adminOpportunities.unpublish(id)
    setScholarships(adminOpportunities.filterByType('Scholarship'))
  }

  const handleVerify = (id) => {
    adminOpportunities.verify(id)
    setScholarships(adminOpportunities.filterByType('Scholarship'))
  }

  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <div>
            <h1>Scholarship Management</h1>
            <p className="admin-page-subtitle">Manage scholarships from various providers.</p>
          </div>
          <Link to="/admin/opportunities/new?type=Scholarship" className="admin-btn admin-btn-primary">
            + Add Scholarship
          </Link>
        </div>

        <AdminOpportunityTable
          opportunities={scholarships}
          onDelete={handleDelete}
          onPublish={handlePublish}
          onUnpublish={handleUnpublish}
          onVerify={handleVerify}
          type="Scholarship"
        />
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminScholarshipsPage
