import { Link } from 'react-router-dom'

function ScholarBotButton() {
  return (
    <Link to="/student/scholarbot" className="scholarbot-button" aria-label="Ask ScholarBot" title="Ask ScholarBot">
      <span className="button-icon">✧</span>
      <span className="button-label">Ask ScholarBot</span>
    </Link>
  )
}

export default ScholarBotButton
