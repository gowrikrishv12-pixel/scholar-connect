import { useState } from 'react'
import OpportunityStatusBadge from './OpportunityStatusBadge'
import { Link } from 'react-router-dom'

function AdminOpportunityTable({ opportunities, onDelete, onPublish, onUnpublish, onVerify }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterVerification, setFilterVerification] = useState('')
  const [filterPublished, setFilterPublished] = useState('')

  const filtered = opportunities.filter((opp) => {
    const matchSearch =
      opp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opp.provider.toLowerCase().includes(searchTerm.toLowerCase())

    const matchVerification = !filterVerification || opp.verificationStatus === filterVerification
    const matchPublished = !filterPublished || opp.published === filterPublished

    return matchSearch && matchVerification && matchPublished
  })

  const handleDelete = (id, name) => {
    if (confirm(`Delete "${name}"? This action cannot be undone.`)) {
      onDelete(id)
    }
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString()
  }

  return (
    <div className="admin-table-container">
      <div className="admin-table-filters">
        <input
          type="text"
          placeholder="Search by name or provider..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="admin-search-input"
        />

        <select value={filterVerification} onChange={(e) => setFilterVerification(e.target.value)} className="admin-filter-select">
          <option value="">All Verification Status</option>
          <option value="Pending Review">Pending Review</option>
          <option value="Verified">Verified</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select value={filterPublished} onChange={(e) => setFilterPublished(e.target.value)} className="admin-filter-select">
          <option value="">All Status</option>
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
          <option value="Unpublished">Unpublished</option>
        </select>

        {(searchTerm || filterVerification || filterPublished) && (
          <button
            type="button"
            className="admin-clear-btn"
            onClick={() => {
              setSearchTerm('')
              setFilterVerification('')
              setFilterPublished('')
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="admin-empty-state">
          <p>No opportunities found</p>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Provider</th>
                <th>Deadline</th>
                <th>Verification</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((opp) => (
                <tr key={opp.id} className="admin-table-row">
                  <td className="admin-table-name">{opp.name}</td>
                  <td>{opp.provider || 'N/A'}</td>
                  <td>{formatDate(opp.deadline)}</td>
                  <td>
                    <OpportunityStatusBadge status={opp.verificationStatus} type="verification" />
                  </td>
                  <td>
                    <OpportunityStatusBadge status={opp.published} type="published" />
                  </td>
                  <td className="admin-table-actions">
                    <Link to={`/admin/opportunities/${opp.id}/edit`} className="admin-action-link" title="Edit">
                      Edit
                    </Link>

                    {opp.published === 'Draft' && (
                      <button
                        type="button"
                        className="admin-action-link"
                        onClick={() => onPublish(opp.id)}
                        title="Publish"
                      >
                        Publish
                      </button>
                    )}

                    {opp.published === 'Published' && (
                      <button
                        type="button"
                        className="admin-action-link"
                        onClick={() => onUnpublish(opp.id)}
                        title="Unpublish"
                      >
                        Unpublish
                      </button>
                    )}

                    {opp.verificationStatus === 'Pending Review' && (
                      <button
                        type="button"
                        className="admin-action-link"
                        onClick={() => onVerify(opp.id)}
                        title="Verify"
                      >
                        Verify
                      </button>
                    )}

                    <button
                      type="button"
                      className="admin-action-link admin-delete-link"
                      onClick={() => handleDelete(opp.id, opp.name)}
                      title="Delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminOpportunityTable
