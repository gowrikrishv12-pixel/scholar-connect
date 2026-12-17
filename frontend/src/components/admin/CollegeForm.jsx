import { useState } from 'react'

function CollegeForm({ college, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    college || {
      name: '',
      state: '',
      city: '',
      type: 'Government',
      website: '',
      active: true,
    },
  )

  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const validateUrl = (url) => {
    if (!url) return true
    try {
      const urlObj = new URL(url)
      return urlObj.protocol === 'http:' || urlObj.protocol === 'https:'
    } catch {
      return false
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!formData.name.trim()) {
      setError('College name is required')
      return
    }

    if (!formData.state.trim()) {
      setError('State is required')
      return
    }

    if (formData.website && !validateUrl(formData.website)) {
      setError('Website must be a valid http/https URL')
      return
    }

    onSubmit(formData)
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      {error && <div className="admin-form-error">{error}</div>}

      <div className="admin-form-group">
        <label htmlFor="name">
          College Name <span className="admin-required">*</span>
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Demo Engineering College"
          className="admin-form-input"
        />
      </div>

      <div className="admin-form-group">
        <label htmlFor="state">
          State <span className="admin-required">*</span>
        </label>
        <input
          id="state"
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          placeholder="e.g., Tamil Nadu"
          className="admin-form-input"
        />
      </div>

      <div className="admin-form-group">
        <label htmlFor="city">City</label>
        <input
          id="city"
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="e.g., Chennai"
          className="admin-form-input"
        />
      </div>

      <div className="admin-form-group">
        <label htmlFor="type">College Type</label>
        <select name="type" value={formData.type} onChange={handleChange} className="admin-form-input">
          <option value="Government">Government</option>
          <option value="Private">Private</option>
          <option value="Autonomous">Autonomous</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="admin-form-group">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="url"
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder="https://example.edu"
          className="admin-form-input"
        />
        <small>Optional. Must be a valid http/https URL.</small>
      </div>

      <div className="admin-form-group">
        <label className="admin-form-checkbox">
          <input
            type="checkbox"
            name="active"
            checked={formData.active}
            onChange={handleChange}
          />
          <span>Active</span>
        </label>
      </div>

      <div className="admin-form-actions">
        <button type="button" className="admin-btn admin-btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="admin-btn admin-btn-primary">
          {college ? 'Update College' : 'Add College'}
        </button>
      </div>
    </form>
  )
}

export default CollegeForm
