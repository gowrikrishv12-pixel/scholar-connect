import { Link } from 'react-router-dom'
function ReminderCard({ reminder, onEdit, onRemove }) {
  return <article className="reminder-card"><div className="reminder-card-top"><span className="demo-badge">Demo reminder</span><span className={`reminder-status ${reminder.status.toLowerCase().replace(' ', '-')}`}>{reminder.status}</span></div><p>{reminder.type}</p><h3>{reminder.name}</h3><div className="reminder-meta"><span>Deadline<strong>{reminder.deadline}</strong></span><span>Reminder<strong>{reminder.interval}</strong></span></div><small>{reminder.reminderDate}</small><div className="reminder-actions"><Link to={reminder.path}>View details</Link><button type="button" onClick={() => onEdit(reminder)}>Edit Reminder</button><button type="button" onClick={() => onRemove(reminder)}>Remove Reminder</button></div></article>
}
export default ReminderCard
