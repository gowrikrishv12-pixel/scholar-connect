import { useState, useMemo } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import AdminDashboardLayout from '../layouts/AdminDashboardLayout'
import { adminOpportunities } from '../utils/adminData'

function AdminOpportunityFormPage() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const isEdit = !!id
  const typeParam = searchParams.get('type')

  // Use useMemo to get existing opportunity data if editing
  const existingOpp = useMemo(() => {
    if (isEdit) {
      const opp = adminOpportunities.getById(id)
      return opp
    }
    return null
  }, [id, isEdit])

  const [formData, setFormData] = useState({
    type: existingOpp?.type || typeParam || 'Scholarship',
    name: existingOpp?.name || '',
    provider: existingOpp?.provider || '',
    description: existingOpp?.description || '',
    category: existingOpp?.category || '',
    eligibility: existingOpp?.eligibility || '',
    benefits: existingOpp?.benefits || '',
    documents: existingOpp?.documents || '',
    applicationStartDate: existingOpp?.applicationStartDate || '',
    deadline: existingOpp?.deadline || '',
    applicationMode: existingOpp?.applicationMode || 'Online',
    applicationUrl: existingOpp?.applicationUrl || '',
    officialSourceUrl: existingOpp?.officialSourceUrl || '',
    verificationStatus: existingOpp?.verificationStatus || 'Pending Review',
    published: existingOpp?.published || 'Draft',
    keywords: existingOpp?.keywords || '',
    collegeId: existingOpp?.collegeId || '',
    collegeName: existingOpp?.collegeName || '',
    collegeState: existingOpp?.collegeState || '',
    course: existingOpp?.course || '',
    branch: existingOpp?.branch || '',
    year: existingOpp?.year || '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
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

  const validateForm = () => {
    setError('')

    if (!formData.name.trim()) {
      setError('Opportunity name is required')
      return false
    }

    if (!formData.provider.trim()) {
      setError('Provider is required')
      return false
    }

    if (formData.applicationUrl && !validateUrl(formData.applicationUrl)) {
      setError('Application URL must be a valid http/https URL')
      return false
    }

    if (formData.officialSourceUrl && !validateUrl(formData.officialSourceUrl)) {
      setError('Official Source URL must be a valid http/https URL')
      return false
    }

    if (formData.applicationStartDate && formData.deadline) {
      const start = new Date(formData.applicationStartDate)
      const end = new Date(formData.deadline)
      if (start > end) {
        setError('Application start date cannot be after deadline')
        return false
      }
    }

    if (formData.type === 'College Scholarship') {
      if (!formData.collegeName.trim()) {
        setError('College name is required for college scholarships')
        return false
      }
      if (!formData.collegeState.trim()) {
        setError('College state is required for college scholarships')
        return false
      }
    }

    return true
  }

  const handleSubmit = (e, action) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    const submitData = {
      ...formData,
      published: action === 'publish' ? 'Published' : formData.published,
    }

    try {
      if (isEdit) {
        adminOpportunities.update(id, submitData)
        setSuccess('Opportunity updated successfully!')
      } else {
        // Check for duplicates
        const duplicate = adminOpportunities.checkDuplicate(
          formData.type,
          formData.name,
          formData.provider,
          formData.collegeId || null,
        )

        if (duplicate) {
          if (
            !confirm(
              'An opportunity with similar details already exists. Do you want to continue anyway?',
            )
          ) {
            return
          }
        }

        adminOpportunities.create(submitData)
        setSuccess('Opportunity created successfully!')
      }

      setTimeout(() => {
        if (formData.type === 'Scholarship') {
          navigate('/admin/scholarships')
        } else if (formData.type === 'Government Scheme') {
          navigate('/admin/schemes')
        } else {
          navigate('/admin/college-scholarships')
        }
      }, 500)
    } catch (err) {
      setError('Error saving opportunity: ' + err.message)
    }
  }

  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <h1>{isEdit ? 'Edit' : 'Add'} Opportunity</h1>
        </div>

        <form className="admin-form">
          {error && <div className="admin-form-error">{error}</div>}
          {success && <div className="admin-form-success">{success}</div>}

          <div className="admin-form-section">
            <h2>Basic Information</h2>

            <div className="admin-form-group">
              <label htmlFor="type">Opportunity Type</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                disabled={isEdit}
                className="admin-form-input"
              >
                <option value="Scholarship">Scholarship</option>
                <option value="Government Scheme">Government Scheme</option>
                <option value="College Scholarship">College Scholarship</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label htmlFor="name">
                Opportunity Name <span className="admin-required">*</span>
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Merit Excellence Scholarship"
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="provider">
                Provider <span className="admin-required">*</span>
              </label>
              <input
                id="provider"
                type="text"
                name="provider"
                value={formData.provider}
                onChange={handleChange}
                placeholder="e.g., Government of India, XYZ Foundation"
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="category">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="admin-form-input">
                <option value="">Select Category</option>
                <option value="Merit Based">Merit Based</option>
                <option value="Financial Assistance">Financial Assistance</option>
                <option value="Government Scholarships">Government Scholarships</option>
                <option value="State Scholarships">State Scholarships</option>
                <option value="College Scholarships">College Scholarships</option>
                <option value="Women & Students">Women & Students</option>
                <option value="Disability Support">Disability Support</option>
                <option value="Other Opportunities">Other Opportunities</option>
              </select>
            </div>
          </div>

          {formData.type === 'College Scholarship' && (
            <div className="admin-form-section">
              <h2>College Information</h2>

              <div className="admin-form-group">
                <label htmlFor="collegeName">
                  College Name <span className="admin-required">*</span>
                </label>
                <input
                  id="collegeName"
                  type="text"
                  name="collegeName"
                  value={formData.collegeName}
                  onChange={handleChange}
                  placeholder="e.g., Demo Engineering College"
                  className="admin-form-input"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="collegeState">
                  State <span className="admin-required">*</span>
                </label>
                <input
                  id="collegeState"
                  type="text"
                  name="collegeState"
                  value={formData.collegeState}
                  onChange={handleChange}
                  placeholder="e.g., Tamil Nadu"
                  className="admin-form-input"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="course">Course</label>
                <input
                  id="course"
                  type="text"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  placeholder="e.g., B.Tech"
                  className="admin-form-input"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="branch">Branch</label>
                <input
                  id="branch"
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  placeholder="e.g., AI & Data Science"
                  className="admin-form-input"
                />
              </div>

              <div className="admin-form-group">
                <label htmlFor="year">Year</label>
                <select name="year" value={formData.year} onChange={handleChange} className="admin-form-input">
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>
            </div>
          )}

          <div className="admin-form-section">
            <h2>Details</h2>

            <div className="admin-form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide a detailed description of the opportunity"
                rows="4"
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="eligibility">Eligibility</label>
              <textarea
                id="eligibility"
                name="eligibility"
                value={formData.eligibility}
                onChange={handleChange}
                placeholder="Describe eligibility criteria"
                rows="3"
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="benefits">Benefits</label>
              <textarea
                id="benefits"
                name="benefits"
                value={formData.benefits}
                onChange={handleChange}
                placeholder="Describe the benefits/award amount"
                rows="3"
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="documents">Required Documents</label>
              <textarea
                id="documents"
                name="documents"
                value={formData.documents}
                onChange={handleChange}
                placeholder="List required documents (one per line)"
                rows="3"
                className="admin-form-input"
              />
            </div>
          </div>

          <div className="admin-form-section">
            <h2>Application Details</h2>

            <div className="admin-form-group">
              <label htmlFor="applicationStartDate">Application Start Date</label>
              <input
                id="applicationStartDate"
                type="date"
                name="applicationStartDate"
                value={formData.applicationStartDate}
                onChange={handleChange}
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="deadline">Application Deadline</label>
              <input
                id="deadline"
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="applicationMode">Application Mode</label>
              <select name="applicationMode" value={formData.applicationMode} onChange={handleChange} className="admin-form-input">
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Both">Both</option>
              </select>
            </div>

            <div className="admin-form-group">
              <label htmlFor="applicationUrl">Application URL</label>
              <input
                id="applicationUrl"
                type="url"
                name="applicationUrl"
                value={formData.applicationUrl}
                onChange={handleChange}
                placeholder="https://example.com/apply"
                className="admin-form-input"
              />
              <small>Use the official scholarship or institution application page.</small>
            </div>

            <div className="admin-form-group">
              <label htmlFor="officialSourceUrl">Official Source URL</label>
              <input
                id="officialSourceUrl"
                type="url"
                name="officialSourceUrl"
                value={formData.officialSourceUrl}
                onChange={handleChange}
                placeholder="https://example.com/details"
                className="admin-form-input"
              />
              <small>Provide the official source where students can verify this opportunity.</small>
            </div>
          </div>

          <div className="admin-form-section">
            <h2>Status</h2>

            <div className="admin-form-group">
              <label htmlFor="verificationStatus">Verification Status</label>
              <select
                id="verificationStatus"
                name="verificationStatus"
                value={formData.verificationStatus}
                onChange={handleChange}
                className="admin-form-input"
              >
                <option value="Pending Review">Pending Review</option>
                <option value="Verified">Verified</option>
                <option value="Rejected">Rejected</option>
              </select>
              {formData.verificationStatus === 'Verified' && (
                <small style={{ color: '#f59e0b', display: 'block', marginTop: '0.5rem' }}>
                  Only mark as verified after checking the official source.
                </small>
              )}
            </div>

            <div className="admin-form-group">
              <label htmlFor="published">Publication Status</label>
              <select name="published" value={formData.published} onChange={handleChange} className="admin-form-input">
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
                <option value="Unpublished">Unpublished</option>
              </select>
            </div>
          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="admin-btn admin-btn-secondary"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-btn admin-btn-primary"
              onClick={(e) => handleSubmit(e, 'save')}
            >
              {isEdit ? 'Update' : 'Save'} as {formData.published}
            </button>
            {formData.published !== 'Published' && (
              <button
                type="submit"
                className="admin-btn admin-btn-success"
                onClick={(e) => handleSubmit(e, 'publish')}
              >
                {isEdit ? 'Update & Publish' : 'Save & Publish'}
              </button>
            )}
          </div>
        </form>
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminOpportunityFormPage
