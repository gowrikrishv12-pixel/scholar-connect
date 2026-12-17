import { Link } from 'react-router-dom'

function ScholarBotEmptyState({ onStartChat }) {
  return (
    <div className="scholarbot-empty-state">
      <div className="empty-icon">✧</div>
      <h2>Welcome to ScholarBot</h2>
      <p>Your AI assistant for scholarships, government schemes, and college opportunities.</p>

      <button type="button" className="start-chat-btn" onClick={onStartChat}>
        Start Chatting
      </button>

      <div className="quick-actions-grid">
        <Link to="/scholarships" className="quick-action-card">
          <span className="action-icon">⌕</span>
          <span className="action-label">Find Scholarships</span>
        </Link>
        <Link to="/schemes" className="quick-action-card">
          <span className="action-icon">◈</span>
          <span className="action-label">Explore Schemes</span>
        </Link>
        <Link to="/college-scholarships" className="quick-action-card">
          <span className="action-icon">⌁</span>
          <span className="action-label">College Scholarships</span>
        </Link>
        <Link to="/student/applications" className="quick-action-card">
          <span className="action-icon">✓</span>
          <span className="action-label">Track Applications</span>
        </Link>
        <Link to="/student/saved" className="quick-action-card">
          <span className="action-icon">♡</span>
          <span className="action-label">Saved Opportunities</span>
        </Link>
      </div>
    </div>
  )
}

export default ScholarBotEmptyState
