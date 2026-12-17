import { useState } from 'react'

function ConversationHistory({ conversations, currentConversationId, onSelectConversation, onNewChat, onDeleteConversation }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)

  const handleDelete = (id) => {
    onDeleteConversation?.(id)
    setShowDeleteConfirm(null)
  }

  const formatTime = (date) => {
    const d = new Date(date)
    const now = new Date()
    const diff = now - d

    if (diff < 60000) return 'Just now'
    if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago'
    if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago'
    return d.toLocaleDateString()
  }

  return (
    <div className="conversation-history">
      <div className="history-header">
        <h3>Recent Chats</h3>
        <button
          type="button"
          className="new-chat-btn"
          onClick={onNewChat}
          aria-label="Start new chat"
          title="New Chat"
        >
          + New
        </button>
      </div>

      <div className="conversations-list">
        {conversations.length === 0 ? (
          <div className="empty-history">
            <p>No conversations yet</p>
            <p className="empty-hint">Start a new chat to begin</p>
          </div>
        ) : (
          conversations.map((conv) => (
            <div key={conv.id} className={`conversation-item ${currentConversationId === conv.id ? 'active' : ''}`}>
              <button
                type="button"
                className="conversation-btn"
                onClick={() => onSelectConversation(conv.id)}
                aria-label={`Open: ${conv.title}`}
              >
                <span className="conversation-title">{conv.title}</span>
                <span className="conversation-time">{formatTime(conv.updatedAt)}</span>
              </button>
              <button
                type="button"
                className="conversation-delete"
                onClick={() => setShowDeleteConfirm(conv.id)}
                aria-label={`Delete: ${conv.title}`}
                title="Delete conversation"
              >
                ✕
              </button>
              {showDeleteConfirm === conv.id && (
                <div className="delete-confirm">
                  <p>Delete this conversation?</p>
                  <div className="confirm-actions">
                    <button
                      type="button"
                      className="confirm-cancel"
                      onClick={() => setShowDeleteConfirm(null)}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="confirm-delete"
                      onClick={() => handleDelete(conv.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ConversationHistory
