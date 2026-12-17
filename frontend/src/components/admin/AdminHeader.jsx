import { useNavigate } from 'react-router-dom'
import { adminAuth } from '../../utils/adminData'

function AdminHeader({ onMenuClick }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    adminAuth.simulateLogout()
    navigate('/login')
  }

  return (
    <header className="admin-header">
      <div className="admin-header-content">
        <button
          type="button"
          className="admin-menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle sidebar menu"
          title="Menu"
        >
          ☰
        </button>

        <div className="admin-header-center">
          <h1 className="admin-title">ScholarConnect Admin</h1>
        </div>

        <div className="admin-header-right">
          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleLogout}
            aria-label="Logout"
            title="Logout"
          >
            ↪ Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader
