import { useState, useRef } from 'react'

function ChatInput({ onSend, isLoading, disabled = false }) {
  const [message, setMessage] = useState('')
  const textareaRef = useRef(null)

  const handleSend = () => {
    const trimmed = message.trim()
    if (trimmed && !isLoading) {
      onSend(trimmed)
      setMessage('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    } else if (e.key === 'Enter' && e.shiftKey) {
      // Allow Shift+Enter for new line
      e.preventDefault()
      setMessage(message + '\n')
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.style.height = 'auto'
          textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
        }
      }, 0)
    }
  }

  const handleInputChange = (e) => {
    setMessage(e.target.value)
    // Auto-grow textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px'
    }
  }

  const isEmpty = message.trim().length === 0

  return (
    <div className="chat-input-container">
      <div className="chat-input-wrapper">
        <textarea
          ref={textareaRef}
          className="chat-input"
          placeholder="Ask ScholarBot about scholarships..."
          value={message}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={isLoading || disabled}
          rows="1"
          aria-label="Message input"
          maxLength="2000"
        />
        <button
          type="button"
          className={`chat-send-btn ${isEmpty ? 'disabled' : ''}`}
          onClick={handleSend}
          disabled={isEmpty || isLoading || disabled}
          aria-label="Send message"
          title={isEmpty ? 'Enter a message to send' : 'Send'}
        >
          {isLoading ? (
            <span className="loading-spinner" aria-live="polite">⟳</span>
          ) : (
            <span>↑</span>
          )}
        </button>
      </div>
      {message.length > 1900 && (
        <div className="char-count warning">
          {message.length} / 2000
        </div>
      )}
    </div>
  )
}

export default ChatInput
