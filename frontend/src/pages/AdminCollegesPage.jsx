import { useState } from 'react'
import AdminDashboardLayout from '../layouts/AdminDashboardLayout'
import CollegeForm from '../components/admin/CollegeForm'
import { adminColleges } from '../utils/adminData'

function AdminCollegesPage() {
  const [colleges, setColleges] = useState(() => adminColleges.getAll())
  const [searchTerm, setSearchTerm] = useState('')
  const [filterState, setFilterState] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editingCollege, setEditingCollege] = useState(null)

  const loadColleges = () => {
    setColleges(adminColleges.getAll())
  }

  const handleAddCollege = (formData) => {
    adminColleges.create(formData)
    loadColleges()
    setShowForm(false)
  }

  const handleUpdateCollege = (formData) => {
    adminColleges.update(editingId, formData)
    loadColleges()
    setEditingId(null)
    setEditingCollege(null)
  }

  const handleDeleteCollege = (id, name) => {
    if (confirm(`Delete "${name}"? This action cannot be undone.`)) {
      adminColleges.delete(id)
      loadColleges()
    }
  }

  const handleEditCollege = (college) => {
    setEditingId(college.id)
    setEditingCollege(college)
    setShowForm(false)
  }

  const filtered = colleges.filter((college) => {
    const matchSearch =
      college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      college.city.toLowerCase().includes(searchTerm.toLowerCase())

    const matchState = !filterState || college.state === filterState

    return matchSearch && matchState
  })

  const states = [...new Set(colleges.map((c) => c.state))]

  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <div>
            <h1>College Directory</h1>
            <p className="admin-page-subtitle">Manage colleges and educational institutions.</p>
          </div>
          <button
            type="button"
            className="admin-btn admin-btn-primary"
            onClick={() => {
              setShowForm(true)
              setEditingId(null)
              setEditingCollege(null)
            }}
          >
            + Add College
          </button>
        </div>

        {showForm || editingId ? (
          <div className="admin-form-section">
            <h2>{editingId ? 'Edit College' : 'Add New College'}</h2>
            <CollegeForm
              college={editingCollege}
              onSubmit={editingId ? handleUpdateCollege : handleAddCollege}
              onCancel={() => {
                setShowForm(false)
                setEditingId(null)
                setEditingCollege(null)
              }}
            />
          </div>
        ) : (
          <>
            <div className="admin-table-filters">
              <input
                type="text"
                placeholder="Search by name or city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="admin-search-input"
              />

              <select value={filterState} onChange={(e) => setFilterState(e.target.value)} className="admin-filter-select">
                <option value="">All States</option>
                {states.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>

              {(searchTerm || filterState) && (
                <button
                  type="button"
                  className="admin-clear-btn"
                  onClick={() => {
                    setSearchTerm('')
                    setFilterState('')
                  }}
                >
                  Clear Filters
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="admin-empty-state">
                <p>No colleges found</p>
              </div>
            ) : (
              <div className="admin-college-grid">
                {filtered.map((college) => (
                  <div key={college.id} className="admin-college-card">
                    <div className="admin-college-header">
                      <h3>{college.name}</h3>
                      {!college.active && <span className="admin-college-inactive">Inactive</span>}
                    </div>

                    <div className="admin-college-details">
                      <p>
                        <strong>State:</strong> {college.state}
                      </p>
                      {college.city && (
                        <p>
                          <strong>City:</strong> {college.city}
                        </p>
                      )}
                      <p>
                        <strong>Type:</strong> {college.type}
                      </p>
                      {college.website && (
                        <p>
                          <strong>Website:</strong>{' '}
                          <a href={college.website} target="_blank" rel="noopener noreferrer">
                            Visit
                          </a>
                        </p>
                      )}
                    </div>

                    <div className="admin-college-actions">
                      <button
                        type="button"
                        className="admin-action-link"
                        onClick={() => handleEditCollege(college)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="admin-action-link admin-delete-link"
                        onClick={() => handleDeleteCollege(college.id, college.name)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminCollegesPage
