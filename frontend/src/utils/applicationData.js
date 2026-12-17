import { demoCollegeScholarships, demoScholarships, demoSchemes } from '../data/demoData'

export const applicationStorageKey = 'scholarconnect_applications'
export const statusOptions = ['Interested', 'Application Started', 'Submitted', 'Under Review', 'Approved', 'Rejected']

export function readApplications() {
  try { return JSON.parse(localStorage.getItem(applicationStorageKey) || '[]') } catch { return [] }
}

export function resolveOpportunity(type, id) {
  const datasets = { Scholarship: demoScholarships, 'Government Scheme': demoSchemes, 'College Scholarship': demoCollegeScholarships }
  const opportunity = (datasets[type] || []).find((item) => item.id === id)
  if (!opportunity) return { id, name: 'Opportunity information unavailable', provider: 'Unavailable', category: 'Unavailable', type, path: '#' }
  const provider = type === 'Scholarship' ? opportunity.provider : type === 'Government Scheme' ? opportunity.department : opportunity.collegeName
  return { ...opportunity, provider, type, path: `/${type === 'Scholarship' ? 'scholarships' : type === 'Government Scheme' ? 'schemes' : 'college-scholarships'}/${id}` }
}

export function getOpportunityOptions() {
  return [
    ...demoScholarships.map((item) => ({ id: item.id, name: item.name, type: 'Scholarship' })),
    ...demoSchemes.map((item) => ({ id: item.id, name: item.name, type: 'Government Scheme' })),
    ...demoCollegeScholarships.map((item) => ({ id: item.id, name: item.name, type: 'College Scholarship' })),
  ]
}
