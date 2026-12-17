import { useState } from 'react'
import AdminDashboardLayout from '../layouts/AdminDashboardLayout'

function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    platformName: 'ScholarConnect',
    platformDescription: 'A scholarship and government scheme finder platform',
    adminEmail: 'admin@scholarconnect.demo',
    notifyNewApplication: true,
    notifyNewOpportunity: true,
    notifyPendingVerification: true,
  })

  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSave = (e) => {
    e.preventDefault()
    localStorage.setItem('scholarconnect_admin_settings', JSON.stringify(settings))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <AdminDashboardLayout>
      <div className="admin-page-content">
        <div className="admin-page-header">
          <h1>Admin Settings</h1>
        </div>

        <form className="admin-form" onSubmit={handleSave}>
          {saved && <div className="admin-form-success">Settings saved successfully!</div>}

          <div className="admin-form-section">
            <h2>Platform Information</h2>

            <div className="admin-form-group">
              <label htmlFor="platformName">Platform Name</label>
              <input
                id="platformName"
                type="text"
                name="platformName"
                value={settings.platformName}
                onChange={handleChange}
                className="admin-form-input"
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="platformDescription">Platform Description</label>
              <textarea
                id="platformDescription"
                name="platformDescription"
                value={settings.platformDescription}
                onChange={handleChange}
                rows="3"
                className="admin-form-input"
              />
            </div>
          </div>

          <div className="admin-form-section">
            <h2>Admin Preferences</h2>

            <div className="admin-form-group">
              <label htmlFor="adminEmail">Admin Email (Demo)</label>
              <input
                id="adminEmail"
                type="email"
                name="adminEmail"
                value={settings.adminEmail}
                onChange={handleChange}
                className="admin-form-input"
              />
              <small>Demo value only. Real authentication will be implemented during backend integration.</small>
            </div>
          </div>

          <div className="admin-form-section">
            <h2>Notification Preferences</h2>

            <div className="admin-form-group">
              <label className="admin-form-checkbox">
                <input type="checkbox" name="notifyNewApplication" checked={settings.notifyNewApplication} onChange={handleChange} />
                <span>Notify on new student applications</span>
              </label>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-checkbox">
                <input type="checkbox" name="notifyNewOpportunity" checked={settings.notifyNewOpportunity} onChange={handleChange} />
                <span>Notify on new opportunities added</span>
              </label>
            </div>

            <div className="admin-form-group">
              <label className="admin-form-checkbox">
                <input
                  type="checkbox"
                  name="notifyPendingVerification"
                  checked={settings.notifyPendingVerification}
                  onChange={handleChange}
                />
                <span>Notify when opportunities are pending verification</span>
              </label>
            </div>
          </div>

          <div className="admin-form-section">
            <h2>Demo Mode</h2>

            <div className="admin-info-box">
              <strong>Status:</strong> <span style={{ color: '#10b981' }}>Admin Demo Mode ON</span>
              <p>This is a frontend-only demonstration. Real authentication and server-side authorization will be implemented during backend integration.</p>
            </div>

            <div className="admin-info-box">
              <strong>Data Storage:</strong> All admin data is stored in browser localStorage and will be lost if the browser data is cleared.
            </div>
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="admin-btn admin-btn-primary">
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </AdminDashboardLayout>
  )
}

export default AdminSettingsPage
