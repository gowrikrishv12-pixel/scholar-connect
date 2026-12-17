function ReminderFilters({ active, onChange }) {
  return <div className="reminder-tabs" role="tablist" aria-label="Reminder types">{[['all', 'All'], ['scholarships', 'Scholarships'], ['college', 'College Scholarships'], ['schemes', 'Government Schemes']].map(([key, label]) => <button className={active === key ? 'active' : ''} role="tab" aria-selected={active === key} type="button" onClick={() => onChange(key)} key={key}>{label}</button>)}</div>
}
export default ReminderFilters
