function RecommendedOpportunities({ opportunities = [] }) {
  if (!opportunities || opportunities.length === 0) {
    return null
  }

  return (
    <div className="recommended-opportunities">
      <div className="recommended-header">
        <span className="recommended-label">Recommended for you</span>
      </div>
      <div className="opportunities-grid">
        {opportunities.map((opp, idx) => (
          <div key={idx} className="opportunity-preview">
            <div className="preview-header">
              <span className="preview-type">{opp.type}</span>
              {opp.isDemo && <span className="demo-badge">Demo</span>}
            </div>
            <h4 className="preview-title">{opp.name}</h4>
            <p className="preview-provider">{opp.provider}</p>
            {opp.profileMatch && (
              <div className="preview-match">
                <span className="match-label">Match: {opp.profileMatch}%</span>
                <div className="match-bar">
                  <div className="match-fill" style={{ width: `${opp.profileMatch}%` }} />
                </div>
              </div>
            )}
            <button
              type="button"
              className="preview-explore"
              aria-label={`Explore ${opp.name}`}
            >
              Explore →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecommendedOpportunities
