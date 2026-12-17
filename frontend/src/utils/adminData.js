
// Admin data management utility
// Handles all admin-related localStorage operations safely

const ADMIN_KEYS = {
  OPPORTUNITIES: 'scholarconnect_admin_opportunities',
  COLLEGES: 'scholarconnect_admin_colleges',
  ACTIVITY: 'scholarconnect_admin_activity',
}

// Safe JSON parsing
const safeParse = (json, fallback = []) => {
  try {
    return JSON.parse(json) ?? fallback
  } catch {
    return fallback
  }
}

// Always return an array
const safeParseArray = (json) => {
  const data = safeParse(json, [])
  return Array.isArray(data) ? data : []
}

// Safe localStorage array reader
const getStoredArray = (key) => {
  try {
    return safeParseArray(localStorage.getItem(key))
  } catch (error) {
    console.error('Storage read error:', error)
    return []
  }
}

// Safe localStorage array writer
const saveStoredArray = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(Array.isArray(data) ? data : []))
  } catch (error) {
    console.error('Storage save error:', error)
  }
}

// Opportunity management
export const adminOpportunities = {
  getAll: () => getStoredArray(ADMIN_KEYS.OPPORTUNITIES),

  getById: (id) => {
    return adminOpportunities.getAll().find((opp) => opp.id === id)
  },

  create: (opportunity) => {
    const all = adminOpportunities.getAll()

    const newOpp = {
      ...opportunity,
      id: `admin-opp-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: 'demo-admin',
      isAdminCreated: true,
    }

    all.push(newOpp)
    saveStoredArray(ADMIN_KEYS.OPPORTUNITIES, all)
    adminActivity.log('create', 'opportunity', newOpp.id, newOpp.name)

    return newOpp
  },

  update: (id, updates) => {
    const all = adminOpportunities.getAll()
    const idx = all.findIndex((opp) => opp.id === id)

    if (idx === -1) return null

    const updated = {
      ...all[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    all[idx] = updated
    saveStoredArray(ADMIN_KEYS.OPPORTUNITIES, all)
    adminActivity.log('update', 'opportunity', id, updated.name)

    return updated
  },

  delete: (id) => {
    const all = adminOpportunities.getAll()
    const opp = all.find((item) => item.id === id)

    if (!opp) return false

    saveStoredArray(
      ADMIN_KEYS.OPPORTUNITIES,
      all.filter((item) => item.id !== id)
    )

    adminActivity.log('delete', 'opportunity', id, opp.name)
    return true
  },

  publish: (id) =>
    adminOpportunities.update(id, { published: 'Published' }),

  unpublish: (id) =>
    adminOpportunities.update(id, { published: 'Unpublished' }),

  verify: (id) =>
    adminOpportunities.update(id, { verificationStatus: 'Verified' }),

  filterByType: (type) => {
    return adminOpportunities.getAll().filter(
      (opp) => opp.type === type
    )
  },

  filterPublishedAndVerified: () => {
    return adminOpportunities.getAll().filter(
      (opp) =>
        opp.published === 'Published' &&
        opp.verificationStatus === 'Verified'
    )
  },

  checkDuplicate: (type, name, provider, collegeId = null) => {
    const all = adminOpportunities.getAll()

    return all.find(
      (opp) =>
        opp.type === type &&
        (opp.name || '').toLowerCase() === (name || '').toLowerCase() &&
        (opp.provider || '').toLowerCase() === (provider || '').toLowerCase() &&
        (collegeId ? opp.collegeId === collegeId : true)
    )
  },
}

// College management
export const adminColleges = {
  getAll: () => getStoredArray(ADMIN_KEYS.COLLEGES),

  getById: (id) => {
    return adminColleges.getAll().find((college) => college.id === id)
  },

  create: (college) => {
    const all = adminColleges.getAll()

    const newCollege = {
      ...college,
      id: `admin-college-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }

    all.push(newCollege)
    saveStoredArray(ADMIN_KEYS.COLLEGES, all)
    adminActivity.log('create', 'college', newCollege.id, newCollege.name)

    return newCollege
  },

  update: (id, updates) => {
    const all = adminColleges.getAll()
    const idx = all.findIndex((college) => college.id === id)

    if (idx === -1) return null

    const updated = { ...all[idx], ...updates }
    all[idx] = updated
    saveStoredArray(ADMIN_KEYS.COLLEGES, all)

    return updated
  },

  delete: (id) => {
    const all = adminColleges.getAll()
    const college = all.find((item) => item.id === id)

    if (!college) return false

    saveStoredArray(
      ADMIN_KEYS.COLLEGES,
      all.filter((item) => item.id !== id)
    )

    adminActivity.log('delete', 'college', id, college.name)
    return true
  },
}

// Activity log
export const adminActivity = {
  log: (action, entityType, entityId, entityName) => {
    const activities = getStoredArray(ADMIN_KEYS.ACTIVITY)

    activities.unshift({
      id: `activity-${Date.now()}`,
      action,
      entityType,
      entityId,
      entityName,
      timestamp: new Date().toISOString(),
    })

    saveStoredArray(ADMIN_KEYS.ACTIVITY, activities.slice(0, 100))
  },

  getAll: () => getStoredArray(ADMIN_KEYS.ACTIVITY),

  getRecent: (limit = 10) => {
    return adminActivity.getAll().slice(0, limit)
  },

  clear: () => {
    try {
      localStorage.removeItem(ADMIN_KEYS.ACTIVITY)
    } catch (error) {
      console.error('Activity clear error:', error)
    }
  },
}

// Statistics
export const adminStats = {
  getTotalScholarships: () =>
    adminOpportunities.filterByType('Scholarship').length,

  getTotalSchemes: () =>
    adminOpportunities.filterByType('Government Scheme').length,

  getTotalCollegeScholarships: () =>
    adminOpportunities.filterByType('College Scholarship').length,

  getPendingVerification: () =>
    adminOpportunities.getAll().filter(
      (opp) => opp.verificationStatus === 'Pending Review'
    ).length,

  getPublishedCount: () =>
    adminOpportunities.getAll().filter(
      (opp) => opp.published === 'Published'
    ).length,

  getVerifiedCount: () =>
    adminOpportunities.getAll().filter(
      (opp) => opp.verificationStatus === 'Verified'
    ).length,

  getTotalColleges: () => adminColleges.getAll().length,
}

// Demo admin access (no real authentication)
export const adminAuth = {
  simulateLogin: () => {
    sessionStorage.setItem('scholarconnect_admin_session', 'demo-admin')
  },

  simulateLogout: () => {
    sessionStorage.removeItem('scholarconnect_admin_session')
  },

  isDemoAdmin: () => {
    return sessionStorage.getItem('scholarconnect_admin_session') === 'demo-admin'
  },
}
