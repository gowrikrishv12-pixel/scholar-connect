import { profileOptions } from '../../data/demoData'

const filterGroups = [
  ['state', 'State', profileOptions.states], ['course', 'Course', profileOptions.courses], ['branch', 'Branch', profileOptions.branches], ['year', 'Year of Study', profileOptions.years],
  ['type', 'Scholarship Type', ['Merit', 'Government', 'State', 'College', 'Financial Assistance', 'Other']], ['category', 'Category', ['Education', 'Financial Assistance', 'Women & Students', 'Disability Support', 'Merit', 'State', 'College']], ['incomeRange', 'Income Range', profileOptions.incomes], ['deadline', 'Deadline', ['Any demo date', 'Closing soon']],
]

function ScholarshipFilters({ filters, onChange, onApply, onClear, mobileOpen, onClose }) {
  return <><div className={`filter-drawer ${mobileOpen ? 'is-open' : ''}`}><div className="filter-heading"><div><p className="dashboard-kicker">Narrow your view</p><h2>Filters</h2></div><button className="filter-close" type="button" aria-label="Close filters" onClick={onClose}>×</button></div>{filterGroups.map(([name, label, options]) => <label className="filter-field" key={name}>{label}<select value={filters[name]} onChange={(event) => onChange(name, event.target.value)}><option value="">All</option>{options.map((option) => <option value={option} key={option}>{option}</option>)}</select></label>)}<label className="filter-check"><input type="checkbox" checked={filters.collegeSpecific} onChange={(event) => onChange('collegeSpecific', event.target.checked)} /> College-specific only</label><div className="filter-actions"><button className="apply-filter" type="button" onClick={onApply}>Apply Filters</button><button className="clear-filter" type="button" onClick={onClear}>Clear All</button></div></div>{mobileOpen && <button className="filter-backdrop" type="button" aria-label="Close filter drawer" onClick={onClose} />}</>
}

export default ScholarshipFilters
