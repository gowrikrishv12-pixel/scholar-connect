function SavedTabs({ active, counts, onChange }) {
  return <div className="saved-tabs" role="tablist" aria-label="Saved opportunity types">{[['scholarships', 'Scholarships'], ['schemes', 'Government Schemes'], ['college', 'College Scholarships']].map(([key, label]) => <button role="tab" aria-selected={active === key} className={active === key ? 'active' : ''} type="button" onClick={() => onChange(key)} key={key}>{label} <span>({counts[key]})</span></button>)}</div>
}
export default SavedTabs
