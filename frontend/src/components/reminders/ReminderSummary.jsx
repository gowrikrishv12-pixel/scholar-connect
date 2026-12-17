function ReminderSummary({ counts }) {
  return <div className="reminder-summary">{[['upcoming', 'Upcoming', '◷'], ['soon', 'Due Soon', '!'], ['passed', 'Passed', '✓']].map(([key, label, icon]) => <div key={key}><span>{icon}</span><div><strong>{counts[key]}</strong><small>{label}</small></div></div>)}</div>
}
export default ReminderSummary
