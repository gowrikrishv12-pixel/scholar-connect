import { useState } from 'react'

function ProfileContext({ enabled, onToggle, studentProfile = {} }) {
  const [collapsed, setCollapsed] = useState(false)

  const profile = {
    course: studentProfile.course || 'B.Tech',
    branch: studentProfile.branch || 'AI & Data Science',
    year: studentProfile.year || '3rd Year',
    college: studentProfile.college || 'Demo Engineering College',
    state: studentProfile.state || 'Demo State',
  }

  return (
    <div className={`profile-context ${collapsed ? 'collapsed' : ''}`}>
      <div className="context-header">
        <button
          type="button"
          className="context-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand profile context' : 'Collapse profile context'}
          aria-expanded={!collapsed}
        >
          <span className="toggle-icon">{collapsed ? '▶' : '▼'}</span>
          <span className="context-title">Using your profile</span>
        </button>
        <label className="context-switch">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => onToggle(e.target.checked)}
            aria-label="Toggle profile context usage"
          />
          <span className="switch-slider" />
        </label>
      </div>

      {!collapsed && (
        <div className="context-content">
          <div className="context-fields">
            {Object.entries(profile).map(([key, value]) => (
              <div key={key} className="context-field">
                <span className="field-label">{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                <span className="field-value">{value}</span>
              </div>
            ))}
          </div>
          <p className="context-help">
            Profile context helps ScholarBot provide more relevant guidance.
          </p>
        </div>
      )}
    </div>
  )
}

export default ProfileContext
