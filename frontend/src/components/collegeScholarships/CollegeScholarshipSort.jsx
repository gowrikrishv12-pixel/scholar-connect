function CollegeScholarshipSort({ value, onChange }) {
  return <label className="sort-control">Sort By<select value={value} onChange={(event) => onChange(event.target.value)}><option>Best Match</option><option>Deadline</option><option>Recently Added</option><option>Alphabetical</option></select></label>
}
export default CollegeScholarshipSort
