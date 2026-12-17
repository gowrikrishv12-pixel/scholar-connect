import { suggestedQuestions } from '../../data/scholarBotDemoData'

function SuggestedQuestions({ onSelectQuestion }) {
  return (
    <div className="suggested-questions">
      <p className="suggested-label">Try asking:</p>
      <div className="suggested-buttons">
        {suggestedQuestions.map((question, idx) => (
          <button
            key={idx}
            type="button"
            className="suggested-btn"
            onClick={() => onSelectQuestion(question)}
            aria-label={`Ask: ${question}`}
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SuggestedQuestions
