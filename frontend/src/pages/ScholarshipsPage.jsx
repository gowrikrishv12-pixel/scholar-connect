import { useState, useEffect } from 'react'
import { demoProfile, demoScholarships } from '../data/demoData'
import CategoryChips from '../components/scholarships/CategoryChips'
import ReminderModal from '../components/scholarships/ReminderModal'
import ScholarshipCard from '../components/scholarships/ScholarshipCard'
import ScholarshipFilters from '../components/scholarships/ScholarshipFilters'
import ScholarshipSearch from '../components/scholarships/ScholarshipSearch'
import ScholarshipSort from '../components/scholarships/ScholarshipSort'
import { adminOpportunities } from '../utils/adminData'

const emptyFilters = { state: '', course: '', branch: '', year: '', type: '', category: '', incomeRange: '', deadline: '', collegeSpecific: false }

function ScholarshipsPage() {
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [category, setCategory] = useState('All')
  const [filters, setFilters] = useState(emptyFilters)
  const [sort, setSort] = useState('Best Match')
  const [mobileFilters, setMobileFilters] = useState(false) 
  const [backendScholarships, setBackendScholarships] = useState([])
  const [saved, setSaved] = useState(() =>
  JSON.parse(localStorage.getItem('scholarconnect-saved-scholarships') || '[]')
)

const [reminders, setReminders] = useState(() =>
  JSON.parse(localStorage.getItem('scholarconnect-demo-reminders') || '{}')
)

const [reminderScholarship, setReminderScholarship] = useState(null)
const [reminderChoice, setReminderChoice] = useState('7 days before')
const [feedback, setFeedback] = useState('')

useEffect(() => {
  const fetchScholarships = async () => {
    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/scholarships'
      )

      if (!response.ok) {
        throw new Error('Unable to fetch scholarships')
      }

      const data = await response.json()

      const formattedData = data.scholarships.map((item) => ({
        id: `backend-${item.id}`,
        name: item.name,
        provider: item.provider || 'Not specified',
        type: 'Scholarship',
        category: 'Other Opportunities',
        states: ['Tamil Nadu'],
        courses: ['B.Tech'],
        branches: ['Computer Science'],
        eligibleYears: ['All'],
        incomeRange: 'Prefer not to say',
        deadline: item.deadline || 'Check official website',
        benefits: item.amount || 'Check official website',
        eligibilitySummary: item.eligibility || 'Check official eligibility',
        matchPercentage: 0,
        collegeSpecific: false,
        recentlyAdded: true,
        isBackend: true,
        applicationLink: item.application_link,
        keywords: [],
      }))

      setBackendScholarships(formattedData)
    } catch (error) {
      console.error('Scholarship API Error:', error)
    }
  }

  fetchScholarships()
}, []);


const updateFilter= (name, value) => {
  setFilters({ ...filters, [name]: value })
}

const clearFilters = () => {
  setFilters(emptyFilters)
  setCategory('All')
  setSearch('')
  setSearchInput('')
}

const toggleSave = (id) => {
  const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id]
  setSaved(next)
  localStorage.setItem('scholarconnect-saved-scholarships', JSON.stringify(next))
  setFeedback(saved.includes(id) ? 'Removed from saved' : 'Scholarship saved')
}

const saveReminder = () => {
  if (!reminderScholarship) return
  const next = { ...reminders, [reminderScholarship.id]: reminderChoice }
  setReminders(next)
  localStorage.setItem('scholarconnect-demo-reminders', JSON.stringify(next))
  setReminderScholarship(null)
  setFeedback('Reminder saved')
}


  // Merge published and verified admin opportunities
  const adminScholarships = adminOpportunities
    .filterByType('Scholarship')
    .filter(
      (opp) =>
        opp.published === 'Published' &&
        opp.verificationStatus === 'Verified'
    )
    .map((opp) => ({
      id: opp.id,
      name: opp.name,
      provider: opp.provider,
      type: opp.category || 'Merit',
      category: opp.category || 'Other Opportunities',
      states: [opp.collegeState || 'Tamil Nadu'],
      courses: opp.course ? [opp.course] : ['B.Tech'],
      branches: opp.branch ? [opp.branch] : ['Computer Science'],
      eligibleYears: opp.year ? [opp.year] : ['All'],
      incomeRange: 'Prefer not to say',
      deadline: opp.deadline || 'Check official website',
      benefits: opp.benefits || 'See details for more information',
      eligibilitySummary:
        opp.eligibility || 'Check official eligibility criteria',
      matchPercentage: 75,
      collegeSpecific: false,
      recentlyAdded: true,
      isDemo: false,
      isAdminAdded: true,
      keywords: (opp.keywords || '')
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
    }))



    
  let results = [...demoScholarships, ...adminScholarships, ...backendScholarships].filter((scholarship) => {
    const haystack = [scholarship.name, scholarship.provider, scholarship.eligibilitySummary, scholarship.category, ...scholarship.keywords].join(' ').toLowerCase()
    const matchesSearch = !search || haystack.includes(search.toLowerCase())
    const matchesCategory = category === 'All' || scholarship.category === category || scholarship.type === category
    const matchesFilters = Object.entries(filters).every(([key, value]) => { if (!value) return true; if (key === 'collegeSpecific') return scholarship.collegeSpecific === value; if (key === 'deadline') return value === 'Any demo date' || scholarship.recentlyAdded; const field = scholarship[key === 'incomeRange' ? 'incomeRange' : key === 'year' ? 'eligibleYears' : `${key}s`]; return Array.isArray(field) ? field.includes(value) : field === value })
    return matchesSearch && matchesCategory && matchesFilters
  })
  results = [...results].sort((a, b) => sort === 'Alphabetical' ? a.name.localeCompare(b.name) : sort === 'Recently Added' ? Number(b.recentlyAdded) - Number(a.recentlyAdded) : sort === 'Deadline' ? a.deadline.localeCompare(b.deadline) : b.matchPercentage - a.matchPercentage)

  return <div className="finder-page dashboard-content"><div className="finder-header"><div><p className="dashboard-kicker">Explore with context</p><h2>Find Scholarships</h2><p>Explore scholarship opportunities and discover programs that may match your academic and eligibility profile.</p></div><div className="finder-notice"><span>DEMO DATA</span> Demo scholarship data is currently displayed. Official eligibility, deadlines and application links will be connected and verified later.</div></div><section className="profile-context"><span className="context-icon">DS</span><div><strong>Based on your profile</strong><p>These opportunities are shown using demo matching data.</p><small>{demoProfile.course} · {demoProfile.branch} · {demoProfile.year} · {demoProfile.state}</small></div></section><ScholarshipSearch value={searchInput} onChange={setSearchInput} onSearch={() => setSearch(searchInput.trim())} onClear={() => { setSearch(''); setSearchInput('') }} /><CategoryChips selected={category} onSelect={setCategory} /><div className="finder-layout"><ScholarshipFilters filters={filters} onChange={updateFilter} onApply={() => setMobileFilters(false)} onClear={clearFilters} mobileOpen={mobileFilters} onClose={() => setMobileFilters(false)} /><main className="finder-results"><div className="results-toolbar"><div><h2>{results.length} scholarships found</h2><p>Potential matches for this demo profile</p></div><div className="toolbar-actions"><button className="mobile-filter-button" type="button" onClick={() => setMobileFilters(true)}>☷ Filters</button><ScholarshipSort value={sort} onChange={setSort} /></div></div>{feedback && <p className="finder-feedback" role="status">✓ {feedback}</p>}{results.length ? <div className="finder-grid">{results.map((scholarship) => <ScholarshipCard key={scholarship.id} scholarship={scholarship} saved={saved.includes(scholarship.id)} onSave={toggleSave} onReminder={setReminderScholarship} />)}</div> : <div className="finder-empty"><span>⌕</span><h3>No scholarships found</h3><p>Try changing your search or filters.</p><button className="dashboard-primary" type="button" onClick={clearFilters}>Clear Filters</button></div>}<p className="finder-trust">ScholarConnect helps you discover opportunities. Always verify the latest eligibility criteria, deadlines and application instructions through the official source before applying.</p></main></div><ReminderModal scholarship={reminderScholarship} selected={reminderChoice} onSelect={setReminderChoice} onClose={() => setReminderScholarship(null)} onSave={saveReminder} /></div>
}

export default ScholarshipsPage
