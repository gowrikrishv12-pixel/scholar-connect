import { useState } from 'react'
import AdminDashboardLayout from '../layouts/AdminDashboardLayout'

function AdminApplicationsPage() {
  const loadApplications = () => {
    try {
      const raw = localStorage.getItem('scholarconnect_applications')
      if (raw) {
        const data = JSON.parse(raw)
        return Array.isArray(data) ? data : []
      }
    } catch (e) {
      console.error('Failed to load applications', e)
    }
    return []
  }

  const [applications, setApplications] = useState(() => loadApplications())
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('')
  const [filterStatus, setFilterStatus] = useState('')

  const handleStatusChange = (id, newStatus) => {
    const updated = applications.map((app) => (app.id === id ? { ...app, status: newStatus } : app))

    setApplications(updated)
    localStorage.setItem('scholarconnect_applications', JSON.stringify(updated))
  }

  const filtered = applications.filter((app) => {
    const matchSearch =
      app.opportunityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchType = !filterType || app.type === filterType
    const matchStatus = !filterStatus || app.status === filterStatus

    return matchSearch && matchType && matchStatus
  })

  const formatDate = (date) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString()
  }

  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <div>
            <h1>Application Management</h1>
            <p className="admin-page-subtitle">View and manage student applications.</p>
          </div>
        </div>

        <div className="admin-table-filters">
          <input
            type="text"
            placeholder="Search by opportunity, provider, or reference ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="admin-search-input"
          />

          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="admin-filter-select">
            <option value="">All Types</option>
            <option value="Scholarship">Scholarship</option>
            <option value="Government Scheme">Government Scheme</option>
            <option value="College Scholarship">College Scholarship</option>
          </select>

          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="admin-filter-select">
            <option value="">All Statuses</option>
            <option value="Interested">Interested</option>
            <option value="Started">Started</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Review">Under Review</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          {(searchTerm || filterType || filterStatus) && (
            <button
              type="button"
              className="admin-clear-btn"
              onClick={() => {
                setSearchTerm('')
                setFilterType('')
                setFilterStatus('')
              }}
            >
              Clear Filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="admin-empty-state">
            <p>No applications found</p>
          </div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Reference ID</th>
                  <th>Opportunity</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Application Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((app) => (
                  <tr key={app.id}>
                    <td className="admin-table-mono">{app.id.substring(0, 12)}...</td>
                    <td>{app.opportunityName}</td>
                    <td>{app.type}</td>
                    <td>
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        className="admin-status-select"
                      >
                        <option value="Interested">Interested</option>
                        <option value="Started">Started</option>
                        <option value="Submitted">Submitted</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td>{formatDate(app.applicationDate)}</td>
                    <td>
                      <a href={`/student/applications/${app.id}`} className="admin-action-link">
                        View
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="admin-notice">
          <strong>Note:</strong> Only non-sensitive fields are displayed. Personal information like passwords, Aadhaar, and
          financial details are never stored or displayed.
        </div>
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminApplicationsPage
