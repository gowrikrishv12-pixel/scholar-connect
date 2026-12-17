import { useState } from 'react'
import { demoColleges, demoCollegeScholarships, demoProfile } from '../data/demoData'
import ReminderModal from '../components/scholarships/ReminderModal'
import CollegeDirectory from '../components/collegeScholarships/CollegeDirectory'
import CollegeScholarshipCard from '../components/collegeScholarships/CollegeScholarshipCard'
import CollegeScholarshipFilters from '../components/collegeScholarships/CollegeScholarshipFilters'
import CollegeScholarshipSearch from '../components/collegeScholarships/CollegeScholarshipSearch'
import CollegeScholarshipSort from '../components/collegeScholarships/CollegeScholarshipSort'
import CollegeSelector from '../components/collegeScholarships/CollegeSelector'
import { adminOpportunities, adminColleges } from '../utils/adminData'

const emptyFilters = { college: '', state: '', course: '', branch: '', year: '', type: '', category: '', deadline: '', benefit: '' }
function CollegeScholarshipsPage() {
  const [search, setSearch] = useState(''); const [searchInput, setSearchInput] = useState(''); const [selector, setSelector] = useState({ collegeSearch: '', college: '', state: '', course: '', branch: '', year: '', colleges: demoColleges }); const [filters, setFilters] = useState(emptyFilters); const [sort, setSort] = useState('Best Match'); const [mobileFilters, setMobileFilters] = useState(false); const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('scholarconnect_saved_college_scholarships') || '[]')); const [reminder, setReminder] = useState(null); const [feedback, setFeedback] = useState('')
  const updateSelector = (event) => { const next = { ...selector, [event.target.name]: event.target.value }; setSelector(next); if (event.target.name !== 'collegeSearch') setFilters({ ...filters, [event.target.name]: event.target.value }) }; const updateFilter = (name, value) => setFilters({ ...filters, [name]: value }); const clearFilters = () => { setFilters(emptyFilters); setSearch(''); setSearchInput(''); setSelector({ ...selector, collegeSearch: '', college: '', state: '', course: '', branch: '', year: '' }) }; const toggleSave = (id) => { const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id]; setSaved(next); localStorage.setItem('scholarconnect_saved_college_scholarships', JSON.stringify(next)); setFeedback(saved.includes(id) ? 'Removed from saved' : 'Scholarship saved') }; 
  
  // Merge admin colleges with demo colleges
  const allColleges = [...demoColleges, ...adminColleges.getAll().map(c => ({ id: c.id, name: c.name, state: c.state, city: c.city }))];
  const collegeList = selector.collegeSearch ? allColleges.filter((college) => college.name.toLowerCase().includes(selector.collegeSearch.toLowerCase())) : allColleges
  
  // Merge admin college scholarships with demo data
  const adminCollegeScholarships = adminOpportunities.filterByType('College Scholarship').filter(opp => opp.published === 'Published' && opp.verificationStatus === 'Verified').map(opp => ({
    id: opp.id,
    name: opp.name,
    collegeId: opp.collegeId || `admin-college-${opp.collegeName}`,
    collegeName: opp.collegeName,
    state: opp.collegeState || 'Tamil Nadu',
    type: opp.scholarshipType || 'Merit',
    category: opp.category || 'College',
    description: opp.description || '',
    eligibility: opp.eligibility || 'See details',
    benefits: opp.benefits ? [opp.benefits] : [],
    documents: opp.documents ? opp.documents.split('\n').filter(d => d.trim()) : [],
    applicationSteps: [],
    applicationOpens: opp.applicationStartDate || 'Contact college',
    deadline: opp.deadline || 'Contact college',
    courses: opp.course ? [opp.course] : ['B.Tech'],
    branches: opp.branch ? [opp.branch] : ['Computer Science'],
    eligibleYears: opp.year ? [opp.year] : ['All'],
    profileMatch: 75,
    officialApplicationUrl: opp.applicationUrl || null,
    sourceUrl: opp.officialSourceUrl || null,
    verificationStatus: 'Verified',
    isDemo: false,
    isAdminAdded: true,
    keywords: (opp.keywords || '').split(',').map(k => k.trim()).filter(Boolean),
    recentlyAdded: true,
  }))

  let results = [...demoCollegeScholarships, ...adminCollegeScholarships].filter((scholarship) => { const haystack = [scholarship.name, scholarship.collegeName, scholarship.description, scholarship.category, ...scholarship.keywords].join(' ').toLowerCase(); const matchesSearch = !search || haystack.includes(search.toLowerCase()); const values = { ...filters, college: filters.college || selector.college, state: filters.state || selector.state, course: filters.course || selector.course, branch: filters.branch || selector.branch, year: filters.year || selector.year }; const matches = Object.entries(values).every(([key, value]) => { if (!value) return true; if (key === 'college') return scholarship.collegeId === value; if (key === 'course') return scholarship.courses.includes(value); if (key === 'branch') return scholarship.branches.includes(value); if (key === 'year') return scholarship.eligibleYears.includes(value); if (key === 'deadline') return value === 'Any demo date' || scholarship.recentlyAdded; if (key === 'benefit') return scholarship.benefits.some((benefit) => benefit.toLowerCase().includes(value.toLowerCase())); return scholarship[key] === value }); return matchesSearch && matches }); results = [...results].sort((a, b) => sort === 'Alphabetical' ? a.name.localeCompare(b.name) : sort === 'Recently Added' ? Number(b.recentlyAdded) - Number(a.recentlyAdded) : sort === 'Deadline' ? a.deadline.localeCompare(b.deadline) : b.profileMatch - a.profileMatch)
  return <div className="finder-page college-scholarships-page dashboard-content"><div className="finder-header"><div><p className="dashboard-kicker">Support close to home</p><h2>College Scholarships</h2><p>Discover scholarship opportunities offered specifically by colleges and institutions.</p></div><div className="finder-notice"><span>DEMO DATA</span> Demo college scholarship data is currently displayed. College-specific opportunities and application information will be connected and verified through the appropriate college/admin source.</div></div><CollegeSelector values={{ ...selector, colleges: collegeList }} onChange={updateSelector} /><section className="profile-context"><span className="context-icon">DS</span><div><strong>Based on Your Profile</strong><p>These results are filtered using demo profile information.</p><small>{demoProfile.college} · {demoProfile.course} · {demoProfile.branch} · {demoProfile.year}</small></div></section><CollegeDirectory colleges={allColleges} selected={selector.college} onSelect={(college) => { setSelector({ ...selector, college }); setFilters({ ...filters, college }) }} /><CollegeScholarshipSearch value={searchInput} onChange={setSearchInput} onSearch={() => setSearch(searchInput.trim())} onClear={() => { setSearch(''); setSearchInput('') }} /><div className="finder-layout"><CollegeScholarshipFilters filters={filters} colleges={allColleges} onChange={updateFilter} onClear={clearFilters} mobileOpen={mobileFilters} onClose={() => setMobileFilters(false)} /><main className="finder-results"><div className="results-toolbar"><div><h2>{results.length} college scholarships found</h2><p>Potential matches using demo profile information</p></div><div className="toolbar-actions"><button className="mobile-filter-button" type="button" onClick={() => setMobileFilters(true)}>☷ Filters</button><CollegeScholarshipSort value={sort} onChange={setSort} /></div></div>{feedback && <p className="finder-feedback" role="status">✓ {feedback}</p>}{results.length ? <div className="finder-grid college-finder-grid">{results.map((scholarship) => <CollegeScholarshipCard key={scholarship.id} scholarship={scholarship} saved={saved.includes(scholarship.id)} onSave={toggleSave} onReminder={setReminder} />)}</div> : <div className="finder-empty"><span>⌕</span><h3>No college scholarships found</h3><p>Try selecting a different college or changing your filters.</p><button className="dashboard-primary" type="button" onClick={clearFilters}>Clear Filters</button></div>}<p className="finder-trust">College scholarship information should be verified with the respective college before applying.</p></main></div><ReminderModal scholarship={reminder} selected="7 days before" onSelect={() => {}} onClose={() => setReminder(null)} onSave={() => { const current = JSON.parse(localStorage.getItem('scholarconnect-demo-reminders') || '{}'); localStorage.setItem('scholarconnect-demo-reminders', JSON.stringify({ ...current, [reminder.id]: '7 days before' })); setReminder(null); setFeedback('Reminder set') }} /></div>
}
export default CollegeScholarshipsPage
