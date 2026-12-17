import { useState, useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import SuggestedQuestions from './SuggestedQuestions'
import { sendMessageToScholarBot } from '../../services/scholarBotService'

function ChatWindow({ opportunityContext = null, profileContextEnabled = true }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      text: `Hi! I'm ScholarBot 👋\n\nI can help you explore scholarships, government schemes, and college-specific opportunities.\n\nTry asking me something like:\n• Which scholarships match my profile?\n• What documents do I need?\n• How do I apply for a scholarship?\n• What government schemes are available?\n• Show me college-specific scholarships.`,
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [showFeedback, setShowFeedback] = useState(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (messageText) => {
    // Add user message
    const userMessage = {
      id: `user-${Date.now()}`,
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    // Get AI response
    const response = await sendMessageToScholarBot(messageText, {
      opportunityContext,
      profileContextEnabled,
    })

    // Add assistant message
    const assistantMessage = {
      id: response.id,
      text: response.answer,
      isUser: false,
      timestamp: response.timestamp,
      isDemo: response.isDemo,
      sources: response.sources,
    }
    setMessages((prev) => [...prev, assistantMessage])
    setIsLoading(false)
  }

  const handleSelectSuggestedQuestion = (question) => {
    handleSendMessage(question)
  }

  const handleCopyMessage = (text) => {
    navigator.clipboard.writeText(text)
    setShowFeedback('Copied to clipboard!')
    setTimeout(() => setShowFeedback(null), 2000)
  }

  const handleHelpful = () => {
    setShowFeedback('Thank you! Your feedback helps improve ScholarBot.')
    setTimeout(() => setShowFeedback(null), 3000)
  }

  const handleNotHelpful = () => {
    setShowFeedback('We appreciate your feedback. We\'ll work on improving responses.')
    setTimeout(() => setShowFeedback(null), 3000)
  }

  return (
    <div className="chat-window">
      {opportunityContext && (
        <div className="chat-context-chip">
          <span className="context-icon">🔗</span>
          <span className="context-text">Discussing: {opportunityContext.name}</span>
          <button
            type="button"
            className="context-remove"
            aria-label="Remove context"
            title="Remove context"
          >
            ✕
          </button>
        </div>
      )}

      <div className="chat-messages">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            isUser={message.isUser}
            onCopy={handleCopyMessage}
            onHelpful={handleHelpful}
            onNotHelpful={handleNotHelpful}
          />
        ))}

        {isLoading && (
          <div className="chat-message assistant-message loading">
            <div className="message-avatar">
              <span className="avatar-icon">✧</span>
            </div>
            <div className="message-content">
              <div className="loading-indicator">
                <span className="loading-dot" />
                <span className="loading-dot" />
                <span className="loading-dot" />
                ScholarBot is thinking...
              </div>
            </div>
          </div>
        )}

        {messages.length === 1 && !isLoading && (
          <SuggestedQuestions onSelectQuestion={handleSelectSuggestedQuestion} />
        )}

        <div ref={messagesEndRef} />
      </div>

      {showFeedback && (
        <div className="chat-feedback" role="status" aria-live="polite">
          {showFeedback}
        </div>
      )}

      <ChatInput onSend={handleSendMessage} isLoading={isLoading} />

      <div className="chat-notice">
        <strong>Important:</strong> ScholarBot provides guidance and may generate AI-assisted responses. Always verify eligibility, deadlines, application instructions, and official links with the relevant scholarship provider or government source before applying.
      </div>
    </div>
  )
}

export default ChatWindow
