function SchemeSort({ value, onChange }) {
  return <label className="sort-control">Sort By<select value={value} onChange={(event) => onChange(event.target.value)}><option>Relevance</option><option>Recently Added</option><option>Alphabetical</option></select></label>
}
export default SchemeSort
