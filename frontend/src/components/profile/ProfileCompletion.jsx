function ProfileCompletion({ percentage, incomplete, onComplete }) {
  return <aside className="profile-progress-card"><div className="profile-progress-heading"><div><p className="dashboard-kicker">Your profile</p><h2>Profile Completion</h2></div><strong>{percentage}%</strong></div><div className="profile-progress large"><span style={{ width: `${percentage}%` }} /></div><div className="completion-list"><p>Completed</p><span>✓ Personal information</span><span>✓ College</span><span>✓ Course</span><span>✓ State</span><p>Incomplete</p>{incomplete.map((item) => <span className="incomplete" key={item}>○ {item}</span>)}</div><button className="subtle-button profile-complete-button" type="button" onClick={onComplete}>Complete Missing Information <span aria-hidden="true">↗</span></button></aside>
}

export default ProfileCompletion
