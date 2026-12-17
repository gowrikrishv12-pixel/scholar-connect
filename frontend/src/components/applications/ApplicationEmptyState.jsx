import { Link } from 'react-router-dom'
function ApplicationEmptyState({ filtered = false }) {
  if (filtered) return <div className="saved-empty"><span>⌕</span><h3>No applications found</h3><p>Try changing your search or filters.</p></div>
  return <div className="saved-empty"><span>✓</span><h3>No applications tracked yet</h3><p>Start tracking scholarships and schemes to keep your application progress organized.</p><div className="empty-links"><Link className="dashboard-primary" to="/scholarships">Find Scholarships</Link><Link className="dashboard-secondary" to="/schemes">Explore Government Schemes</Link><Link className="dashboard-secondary" to="/college-scholarships">Explore College Scholarships</Link></div></div>
}
export default ApplicationEmptyState
