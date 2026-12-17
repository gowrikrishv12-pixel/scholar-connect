import { useState } from 'react'
import { demoSchemes } from '../data/demoData'
import { officialSchemeDirectory } from '../data/officialSchemeDirectory'
import SchemeCard from '../components/schemes/SchemeCard'
import SchemeCategoryChips from '../components/schemes/SchemeCategoryChips'
import SchemeFilters from '../components/schemes/SchemeFilters'
import SchemeSearch from '../components/schemes/SchemeSearch'
import SchemeSort from '../components/schemes/SchemeSort'
import { adminOpportunities } from '../utils/adminData'

const emptyFilters = { state: '', category: '', targetGroup: '', ageGroup: '', educationLevel: '', schemeType: '', applicationMode: '' }
function SchemesPage() {
  const [search, setSearch] = useState(''); const [searchInput, setSearchInput] = useState(''); const [category, setCategory] = useState('All'); const [filters, setFilters] = useState(emptyFilters); const [sort, setSort] = useState('Relevance'); const [mobileFilters, setMobileFilters] = useState(false); const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('scholarconnect_saved_schemes') || '[]')); const [feedback, setFeedback] = useState('')
  const updateFilter = (name, value) => setFilters({ ...filters, [name]: value }); const clearFilters = () => { setFilters(emptyFilters); setCategory('All'); setSearch(''); setSearchInput('') }; const toggleSave = (id) => { const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id]; setSaved(next); localStorage.setItem('scholarconnect_saved_schemes', JSON.stringify(next)); setFeedback(saved.includes(id) ? 'Removed from saved' : 'Scheme saved') }
  
  // Merge admin government schemes with demo data
  const adminSchemes = adminOpportunities.filterByType('Government Scheme').filter(opp => opp.published === 'Published' && opp.verificationStatus === 'Verified').map(opp => ({
    id: opp.id,
    name: opp.name,
    department: opp.provider || 'Government Department',
    category: opp.category || 'Education',
    description: opp.description || '',
    states: [opp.collegeState || 'All States'],
    targetGroup: 'General',
    ageGroup: 'All ages',
    educationLevel: 'All levels',
    schemeType: 'Opportunity',
    applicationMode: opp.applicationMode || 'Online',
    deadline: opp.deadline || 'Contact department',
    benefits: opp.benefits || 'See details',
    eligibility: opp.eligibility || 'Check official source',
    keywords: (opp.keywords || '').split(',').map(k => k.trim()).filter(Boolean),
    recentlyAdded: true,
    isDemo: false,
    isAdminAdded: true,
  }))
  
  let results = [...demoSchemes, ...officialSchemeDirectory, ...adminSchemes].filter((scheme) => { const haystack = [scheme.name, scheme.department, scheme.description, scheme.category, ...scheme.keywords].join(' ').toLowerCase(); const matchesSearch = !search || haystack.includes(search.toLowerCase()); const matchesCategory = category === 'All' || scheme.category === category; const matchesFilters = Object.entries(filters).every(([key, value]) => { if (!value) return true; if (key === 'state') return scheme.states.includes(value); if (key === 'schemeType') { const typeCategories = { Training: ['Skill Development'], Assistance: ['Financial Assistance', 'Health', 'Housing', 'Disability Support'], Opportunity: ['Employment', 'Youth', 'Agriculture'] }; return typeCategories[value] ? typeCategories[value].includes(scheme.category) : ['Education', 'Women & Students', 'Other'].includes(scheme.category) } return scheme[key] === value }); return matchesSearch && matchesCategory && matchesFilters }); results = [...results].sort((a, b) => sort === 'Alphabetical' ? a.name.localeCompare(b.name) : sort === 'Recently Added' ? Number(b.recentlyAdded) - Number(a.recentlyAdded) : 0)
  return <div className="finder-page schemes-page dashboard-content"><div className="finder-header"><div><p className="dashboard-kicker">Support beyond scholarships</p><h2>Government Scheme Finder</h2><p>Explore government schemes and support programs that may be relevant to your needs.</p></div><div className="finder-notice"><span>OFFICIAL SOURCE DIRECTORY</span> Tamil Nadu A–Z listings and National Scholarship Portal AY 2026–27 listings are indexed here. Scheme-specific eligibility, benefits and application dates must be confirmed on the linked official portal. <p><a href="https://www.tn.gov.in/scheme_wise.php" target="_blank" rel="noreferrer">Tamil Nadu full A–Z directory ↗</a> · <a href="https://www.myscheme.gov.in/" target="_blank" rel="noreferrer">myScheme Central + State finder ↗</a> · <a href="https://scholarships.gov.in/All-Scholarships" target="_blank" rel="noreferrer">National Scholarship Portal ↗</a></p></div></div><SchemeSearch value={searchInput} onChange={(value) => { setSearchInput(value); setSearch(value.trim()) }} onSearch={() => setSearch(searchInput.trim())} onClear={() => { setSearch(''); setSearchInput('') }} /><SchemeCategoryChips selected={category} onSelect={setCategory} /><div className="finder-layout"><SchemeFilters filters={filters} onChange={updateFilter} onClear={clearFilters} mobileOpen={mobileFilters} onClose={() => setMobileFilters(false)} /><main className="finder-results"><div className="results-toolbar"><div><h2>{results.length} schemes found</h2><p>Indexed listings: Tamil Nadu and Central Government official sources</p></div><div className="toolbar-actions"><button className="mobile-filter-button" type="button" onClick={() => setMobileFilters(true)}>☷ Filters</button><SchemeSort value={sort} onChange={setSort} /></div></div>{feedback && <p className="finder-feedback" role="status">✓ {feedback}</p>}{results.length ? <div className="finder-grid scheme-finder-grid">{results.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} saved={saved.includes(scheme.id)} onSave={toggleSave} />)}</div> : <div className="finder-empty"><span>⌕</span><h3>No government schemes found</h3><p>Try changing your search or filters.</p><button className="dashboard-primary" type="button" onClick={clearFilters}>Clear Filters</button></div>}<p className="finder-trust">ScholarConnect helps users discover schemes and understand general guidance. Always verify the latest details through the official government source before applying.</p></main></div></div>
}
export default SchemesPage
