function SourceReferences({ sources = null }) {
  if (!sources || sources.length === 0) {
    return (
      <div className="source-references">
        <div className="source-placeholder">
          <span className="source-icon">📚</span>
          <p>Sources will appear here after verified RAG documents are connected.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="source-references">
      <div className="source-header">
        <span className="source-label">Sources</span>
      </div>
      <div className="sources-list">
        {sources.map((source, idx) => (
          <div key={idx} className="source-item">
            {source.url ? (
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="source-link">
                {source.title}
              </a>
            ) : (
              <span className="source-title">{source.title}</span>
            )}
            {source.type && <span className="source-type">{source.type}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default SourceReferences
