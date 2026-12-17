import { useState } from 'react'
import AdminDashboardLayout from '../layouts/AdminDashboardLayout'
import AdminOpportunityTable from '../components/admin/AdminOpportunityTable'
import { adminOpportunities } from '../utils/adminData'
import { Link } from 'react-router-dom'

function AdminCollegeScholarshipsPage() {
  const [collegeScholarships, setCollegeScholarships] = useState(() => adminOpportunities.filterByType('College Scholarship'))

  const handleDelete = (id) => {
    adminOpportunities.delete(id)
    setCollegeScholarships(adminOpportunities.filterByType('College Scholarship'))
  }

  const handlePublish = (id) => {
    adminOpportunities.publish(id)
    setCollegeScholarships(adminOpportunities.filterByType('College Scholarship'))
  }

  const handleUnpublish = (id) => {
    adminOpportunities.unpublish(id)
    setCollegeScholarships(adminOpportunities.filterByType('College Scholarship'))
  }

  const handleVerify = (id) => {
    adminOpportunities.verify(id)
    setCollegeScholarships(adminOpportunities.filterByType('College Scholarship'))
  }

  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <div>
            <h1>College Scholarship Management</h1>
            <p className="admin-page-subtitle">Manage college-specific scholarship opportunities.</p>
          </div>
          <Link to="/admin/opportunities/new?type=College Scholarship" className="admin-btn admin-btn-primary">
            + Add College Scholarship
          </Link>
        </div>

        <AdminOpportunityTable
          opportunities={collegeScholarships}
          onDelete={handleDelete}
          onPublish={handlePublish}
          onUnpublish={handleUnpublish}
          onVerify={handleVerify}
          type="College Scholarship"
        />
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminCollegeScholarshipsPage
