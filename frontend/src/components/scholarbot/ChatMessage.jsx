import { useEffect, useRef } from 'react'

function ChatMessage({ message, isUser, onCopy, onHelpful, onNotHelpful }) {
  const messageRef = useRef(null)

  useEffect(() => {
    if (messageRef.current) {
      messageRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <div ref={messageRef} className={`chat-message ${isUser ? 'user-message' : 'assistant-message'}`}>
      {!isUser && (
        <div className="message-avatar">
          <span className="avatar-icon">✧</span>
          <span className="avatar-label">ScholarBot</span>
        </div>
      )}
      <div className="message-content">
        <div className="message-text">
          {isUser ? (
            <p>{message.text}</p>
          ) : (
            <>
              {message.text.split('\n').map((line, idx) => {
                if (line.trim() === '') {
                  return <div key={idx} className="message-spacer" />
                }
                if (line.startsWith('•')) {
                  return <li key={idx} className="message-bullet">{line.substring(1).trim()}</li>
                }
                if (/^\d+\./.test(line)) {
                  return <li key={idx} className="message-numbered">{line}</li>
                }
                return <p key={idx}>{line}</p>
              })}
            </>
          )}
        </div>
        {!isUser && (
          <div className="message-actions">
            <button
              type="button"
              className="message-action-btn"
              aria-label="Copy message"
              onClick={() => onCopy?.(message.text)}
              title="Copy"
            >
              📋
            </button>
            <button
              type="button"
              className="message-action-btn"
              aria-label="Mark as helpful"
              onClick={() => onHelpful?.()}
              title="Helpful"
            >
              👍
            </button>
            <button
              type="button"
              className="message-action-btn"
              aria-label="Mark as not helpful"
              onClick={() => onNotHelpful?.()}
              title="Not helpful"
            >
              👎
            </button>
          </div>
        )}
      </div>
      <span className="message-time">{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
    </div>
  )
}

export default ChatMessage
