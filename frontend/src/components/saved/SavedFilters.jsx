function SavedFilters({ filters, onChange, onClear }) {
  return <div className="saved-filters"><label>Opportunity type<select value={filters.type} onChange={(event) => onChange('type', event.target.value)}><option value="">All types</option><option>Scholarship</option><option>Government Scheme</option><option>College Scholarship</option></select></label><label>Category<select value={filters.category} onChange={(event) => onChange('category', event.target.value)}><option value="">All categories</option><option>Merit</option><option>Education</option><option>Financial Assistance</option><option>Academic</option><option>College</option></select></label><button type="button" onClick={onClear}>Clear filters</button></div>
}
export default SavedFilters
