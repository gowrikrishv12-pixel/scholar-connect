import { Link } from 'react-router-dom'
function SavedEmptyState({ kind }) {
  const content = { scholarships: ['No saved scholarships yet', 'Save scholarships you are interested in and they will appear here.', 'Find Scholarships', '/scholarships'], schemes: ['No saved government schemes yet', 'Save schemes you want to explore later and they will appear here.', 'Explore Government Schemes', '/schemes'], college: ['No saved college scholarships yet', 'Save college opportunities you want to revisit and they will appear here.', 'Explore College Scholarships', '/college-scholarships'] }[kind]
  return <div className="saved-empty"><span>♡</span><h3>{content[0]}</h3><p>{content[1]}</p><Link className="dashboard-primary" to={content[3]}>{content[2]} <span aria-hidden="true">↗</span></Link></div>
}
export default SavedEmptyState
