function ReminderModal({ scholarship, selected, onSelect, onClose, onSave }) {
  if (!scholarship) return null
  const saveReminder = () => { const current = JSON.parse(localStorage.getItem('scholarconnect-demo-reminders') || '{}'); localStorage.setItem('scholarconnect-demo-reminders', JSON.stringify({ ...current, [scholarship.id]: selected })); onSave() }
  return <div className="reminder-layer" role="presentation"><div className="reminder-backdrop" onClick={onClose} /><section className="reminder-modal" role="dialog" aria-modal="true" aria-labelledby="reminder-title"><button className="modal-close" type="button" aria-label="Close reminder dialog" onClick={onClose}>×</button><p className="dashboard-kicker">Demo reminder</p><h2 id="reminder-title">Set deadline reminder</h2><p>{scholarship.name}</p><div className="reminder-options">{['30 days before', '15 days before', '7 days before', '3 days before', '1 day before'].map((option) => <label key={option}><input type="radio" name="reminder" checked={selected === option} onChange={() => onSelect(option)} /> {option}</label>)}</div><button className="dashboard-primary" type="button" onClick={saveReminder}>Save reminder</button><small>No email, SMS or push notification is sent in this demo.</small></section></div>
}

export default ReminderModal
