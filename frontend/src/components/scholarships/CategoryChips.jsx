const categories = ['All', 'Merit', 'Government', 'State', 'College', 'Financial Assistance', 'Women & Students', 'Disability Support']

function CategoryChips({ selected, onSelect }) {
  return <div className="category-chips" aria-label="Scholarship categories">{categories.map((category) => <button className={selected === category ? 'selected' : ''} type="button" key={category} onClick={() => onSelect(category)}>{category}</button>)}</div>
}

export default CategoryChips
