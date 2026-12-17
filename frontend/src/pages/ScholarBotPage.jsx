import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import StudentDashboardLayout from '../layouts/StudentDashboardLayout'
import ChatWindow from '../components/scholarbot/ChatWindow'
import ConversationHistory from '../components/scholarbot/ConversationHistory'
import ProfileContext from '../components/scholarbot/ProfileContext'
import '../scholarBot.css'
import { demoScholarships, demoSchemes, demoCollegeScholarships } from '../data/demoData'

function ScholarBotPage() {
  const [searchParams] = useSearchParams()
  const [conversations, setConversations] = useState(() => {
    const raw = localStorage.getItem('scholarconnect_scholarbot_conversations')
    if (raw) {
      try {
        const data = JSON.parse(raw)
        return Array.isArray(data) ? data : []
      } catch (e) {
        console.error('Failed to load conversations', e)
        return []
      }
    }
    return []
  })
  const [currentConversationId, setCurrentConversationId] = useState(() => {
    const raw = localStorage.getItem('scholarconnect_scholarbot_conversations')
    if (raw) {
      try {
        const data = JSON.parse(raw)
        if (Array.isArray(data) && data.length > 0) {
          return data[0].id
        }
      } catch (e) {
        console.error('Failed to load current conversation', e)
      }
    }
    return null
  })
  const [profileContextEnabled, setProfileContextEnabled] = useState(() => {
    const raw = localStorage.getItem('scholarconnect_scholarbot_profile_context')
    if (raw) {
      try {
        return JSON.parse(raw)
      } catch {
        return true
      }
    }
    return true
  })
  const [opportunityContext, setOpportunityContext] = useState(null)
  const [showHistory, setShowHistory] = useState(false)

  // Get opportunity context from URL if provided
  useEffect(() => {
    const type = searchParams.get('type')
    const id = searchParams.get('id')

    if (type && id) {
      let opportunity = null
      if (type === 'scholarship') {
        opportunity = demoScholarships.find((s) => s.id === id)
      } else if (type === 'scheme') {
        opportunity = demoSchemes.find((s) => s.id === id)
      } else if (type === 'college-scholarship') {
        opportunity = demoCollegeScholarships.find((s) => s.id === id)
      }

      if (opportunity) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setOpportunityContext({
          type,
          id,
          name: opportunity.title || opportunity.name || 'Opportunity',
        })
      }
    }
  }, [searchParams])

  const createNewConversation = () => {
    const newConv = {
      id: `conversation-${Date.now()}`,
      title: 'New Conversation',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const updated = [newConv, ...conversations]
    setConversations(updated)
    localStorage.setItem('scholarconnect_scholarbot_conversations', JSON.stringify(updated))
    setCurrentConversationId(newConv.id)
  }

  const handleDeleteConversation = (id) => {
    const updated = conversations.filter((c) => c.id !== id)
    setConversations(updated)
    localStorage.setItem('scholarconnect_scholarbot_conversations', JSON.stringify(updated))
    if (currentConversationId === id) {
      setCurrentConversationId(updated[0]?.id || null)
    }
  }

  const handleProfileContextToggle = (enabled) => {
    setProfileContextEnabled(enabled)
    localStorage.setItem('scholarconnect_scholarbot_profile_context', JSON.stringify(enabled))
  }

  // Create initial conversation if none exists
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (conversations.length === 0 && !currentConversationId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      createNewConversation()
    }
  }, [])

  const studentProfile = {
    course: 'B.Tech',
    branch: 'AI & Data Science',
    year: '3rd Year',
    college: 'Demo Engineering College',
    state: 'Demo State',
  }

  return (
    <StudentDashboardLayout>
      <div className="scholarbot-page">
        <div className="scholarbot-header">
          <div className="header-content">
            <div>
              <span className="ai-badge">AI Assistant</span>
              <h1>ScholarBot</h1>
              <p className="header-subtitle">Your AI assistant for scholarships, government schemes, and college opportunities.</p>
            </div>
            <button
              type="button"
              className="history-toggle"
              onClick={() => setShowHistory(!showHistory)}
              aria-label="Toggle conversation history"
              aria-expanded={showHistory}
            >
              {showHistory ? '✕' : '☰'}
            </button>
          </div>
          <div className="demo-notice">
            <span className="notice-icon">ℹ</span>
            ScholarBot is currently running in demo mode. AI/RAG integration will be connected later.
          </div>
        </div>

        <div className={`scholarbot-container ${showHistory ? 'show-history' : ''}`}>
          <aside className={`scholarship-sidebar ${showHistory ? 'visible' : ''}`}>
            <ConversationHistory
              conversations={conversations}
              currentConversationId={currentConversationId}
              onSelectConversation={setCurrentConversationId}
              onNewChat={createNewConversation}
              onDeleteConversation={handleDeleteConversation}
            />
          </aside>

          <div className="scholarbot-main">
            <div className="chat-container">
              {currentConversationId && (
                <ChatWindow
                  key={currentConversationId}
                  conversationId={currentConversationId}
                  opportunityContext={opportunityContext}
                  profileContextEnabled={profileContextEnabled}
                />
              )}
            </div>

            <div className="chat-sidebar">
              <ProfileContext
                enabled={profileContextEnabled}
                onToggle={handleProfileContextToggle}
                studentProfile={studentProfile}
              />
            </div>
          </div>
        </div>
      </div>
    </StudentDashboardLayout>
  )
}

export default ScholarBotPage
