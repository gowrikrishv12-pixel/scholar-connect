function CollegeDirectory({ colleges, selected, onSelect }) {
  return <section className="college-directory"><div className="directory-heading"><div><p className="dashboard-kicker">Explore demo campuses</p><h2>College Directory</h2></div><span>Fictional colleges only</span></div><div className="directory-grid">{colleges.map((college) => <button className={selected === college.id ? 'selected' : ''} type="button" onClick={() => onSelect(college.id)} key={college.id}><strong>{college.name}</strong><small>{college.state} · {college.scholarshipCount} demo scholarships</small><b>View Scholarships ↗</b></button>)}</div></section>
}
export default CollegeDirectory
