const categories = ['All', 'Education', 'Agriculture', 'Health', 'Housing', 'Women & Students', 'Employment', 'Skill Development', 'Financial Assistance', 'Disability Support', 'Business & Entrepreneurship', 'Social Welfare & Empowerment', 'Sports & Culture', 'Transport & Infrastructure', 'Utility & Sanitation', 'Other']
function SchemeCategoryChips({ selected, onSelect }) {
  return <div className="category-chips scheme-category-chips" aria-label="Government scheme categories">{categories.map((category) => <button className={selected === category ? 'selected' : ''} type="button" key={category} onClick={() => onSelect(category)}>{category}</button>)}</div>
}
export default SchemeCategoryChips
