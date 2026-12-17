
export const sendMessageToScholarBot = async (message) => {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/scholarbot/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
      }),
    })

    if (!response.ok) {
      throw new Error('Backend request failed')
    }

    const data = await response.json()

    return {
      id: `response-${Date.now()}`,
      message,
      answer: data.answer,
      sources: data.sources || [],
      timestamp: new Date(),
      isDemo: data.isDemo ?? false,
    }
  } catch (error) {
    console.error('ScholarBot API Error:', error)

    return {
      id: `error-${Date.now()}`,
      message,
      answer: 'Sorry! Unable to connect to ScholarConnect server. Please check whether the backend is running.',
      sources: [],
      timestamp: new Date(),
      isDemo: false,
    }
  }
}

// Format response for display
export const formatResponseText = (text) => {
  return text.split('\n').map((line) => ({
    type: line.startsWith('•') ? 'bullet' :
      /^[1-8]\./.test(line) ? 'numbered' :
      line.trim() === '' ? 'empty' : 'text',
    content: line,
  }))
}

// Filter opportunities based on student profile
export const getRecommendedOpportunities = (studentProfile, opportunities, limit = 3) => {
  if (!studentProfile || opportunities.length === 0) return []

  return opportunities.slice(0, limit).map((opp) => ({
    ...opp,
    profileMatch: Math.floor(Math.random() * 40) + 60,
    isDemo: true,
  }))
}
