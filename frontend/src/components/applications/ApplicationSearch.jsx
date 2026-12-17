function ApplicationSearch({ value, onChange, onClear }) {
  return <label className="saved-search application-search">Search your applications<input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search your applications" /><button type="button" onClick={onClear} disabled={!value} aria-label="Clear application search">Clear</button></label>
}
export default ApplicationSearch
