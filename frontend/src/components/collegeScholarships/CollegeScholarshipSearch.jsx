function CollegeScholarshipSearch({ value, onChange, onSearch, onClear }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch?.()
  }

  return (
    <form className="scholarship-search" onSubmit={handleSubmit}>
      <label htmlFor="college-scholarship-search">Search college scholarships</label>
      <div>
        <span aria-hidden="true">⌕</span>
        <input
          id="college-scholarship-search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search college scholarships"
        />
        <button type="button" onClick={onClear} disabled={!value} aria-label="Clear college scholarship search">Clear</button>
        <button className="search-submit" type="submit">Search</button>
      </div>
    </form>
  )
}

export default CollegeScholarshipSearch
