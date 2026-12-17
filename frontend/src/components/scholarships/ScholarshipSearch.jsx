function ScholarshipSearch({ value, onChange, onSearch, onClear }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch?.()
  }

  return (
    <form className="scholarship-search" onSubmit={handleSubmit}>
      <label htmlFor="scholarship-search-input">Search scholarships</label>
      <div>
        <span aria-hidden="true">⌕</span>
        <input
          id="scholarship-search-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search scholarships by name, provider or keyword"
        />
        <button type="button" onClick={onClear} disabled={!value} aria-label="Clear scholarship search">Clear</button>
        <button className="search-submit" type="submit">Search</button>
      </div>
    </form>
  )
}

export default ScholarshipSearch
