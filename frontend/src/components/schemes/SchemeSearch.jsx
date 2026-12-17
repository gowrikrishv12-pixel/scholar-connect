function SchemeSearch({ value, onChange, onSearch, onClear }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onSearch?.()
  }

  return (
    <form className="scholarship-search scheme-search" onSubmit={handleSubmit}>
      <label htmlFor="scheme-search-input">Search schemes</label>
      <div>
        <span aria-hidden="true">⌕</span>
        <input
          id="scheme-search-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search schemes by name, department or keyword"
        />
        <button type="button" onClick={onClear} disabled={!value} aria-label="Clear scheme search">Clear</button>
        <button className="search-submit" type="submit">Search</button>
      </div>
    </form>
  )
}

export default SchemeSearch
