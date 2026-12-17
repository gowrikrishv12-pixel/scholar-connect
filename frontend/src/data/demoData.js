export const stats = [
  ['500+', 'Scholarships'],
  ['100+', 'Government schemes'],
  ['50+', 'Colleges'],
  ['10K+', 'Students'],
]

export const steps = [
  ['01', 'Create Your Profile', 'Share relevant academic and eligibility information.'],
  ['02', 'Discover Opportunities', 'Browse opportunities relevant to your profile.'],
  ['03', 'Check Eligibility', 'Review the criteria that matter before you apply.'],
  ['04', 'Learn How to Apply', 'Find required documents and application guidance.'],
  ['05', 'Track Deadlines', 'Keep reminders and application progress in view.'],
]

export const features = [
  ['⌕', 'Scholarship Finder', 'Explore scholarship opportunities in one focused place.'],
  ['✦', 'Personalized Matching', 'A future-ready way to surface options around your goals.'],
  ['◈', 'Government Scheme Finder', 'Understand schemes that may support your next step.'],
  ['≡', 'Application Guidance', 'Keep documents and application steps easy to follow.'],
  ['◷', 'Deadline Reminders', 'Stay aware of important dates as you plan ahead.'],
  ['✓', 'Application Tracker', 'A clear home for applications you are working on.'],
  ['⌂', 'College Scholarships', 'Discover support offered through your college.'],
  ['✧', 'ScholarBot', 'A visual preview of future scholarship guidance.'],
]

export const categories = [
  'Merit Based', 'Financial Assistance', 'Government Scholarships', 'State Scholarships',
  'College Scholarships', 'Women & Students', 'Disability Support', 'Other Opportunities',
]

export const schemes = [
  ['DEMO SCHEME 01', 'Education support', 'A sample government scheme summary for the future finder experience.'],
  ['DEMO SCHEME 02', 'Student welfare', 'A placeholder for verified scheme information and eligibility guidance.'],
  ['DEMO SCHEME 03', 'Higher education', 'A sample card showing how scheme details will be presented.'],
]

export const collegeScholarships = [
  ['Demo College A', 'Future Scholars Award', 'Full-time students', 'Demo deadline'],
  ['Demo College B', 'Student Support Grant', 'Enrolled students', 'Demo deadline'],
  ['Demo College C', 'Opportunity Bursary', 'Eligible students', 'Demo deadline'],
]

export const dashboardStats = [
  ['✦', 'Recommended Scholarships', '24', '+4 this week', 'teal'],
  ['♡', 'Saved Scholarships', '8', '2 new saves', 'coral'],
  ['◷', 'Upcoming Deadlines', '5', 'Next: demo date', 'yellow'],
  ['✓', 'Applications', '3', '1 in progress', 'blue'],
]

export const dashboardScholarships = [
  ['Demo Academic Opportunity', 'Demo Education Trust', '87%', 'Demo deadline', 'Demo benefit information', 'Merit based'],
  ['Sample Student Grant', 'Demo Student Foundation', '82%', 'Demo deadline', 'Demo benefit information', 'Financial assistance'],
  ['Illustrative State Award', 'Demo State Initiative', '76%', 'Demo deadline', 'Demo benefit information', 'State scholarship'],
  ['College Support Preview', 'Demo College Office', '71%', 'Demo deadline', 'Demo benefit information', 'College scholarship'],
]

export const closingSoon = [
  ['Demo Academic Opportunity', 'Demo deadline', 'Demo days left', 'Reminder on'],
  ['Sample Student Grant', 'Demo deadline', 'Demo days left', 'Reminder off'],
  ['Illustrative State Award', 'Demo deadline', 'Demo days left', 'Reminder on'],
]

export const applicationProgress = [
  ['Demo Academic Opportunity', 'Interested', 'Demo update'],
  ['Sample Student Grant', 'Application Started', 'Demo update'],
  ['Illustrative State Award', 'Submitted', 'Demo update'],
  ['College Support Preview', 'Under Verification', 'Demo update'],
]

export const upcomingDeadlines = [
  ['Demo Academic Opportunity', 'Demo deadline', 'Demo days left'],
  ['Sample Student Grant', 'Demo deadline', 'Demo days left'],
  ['Illustrative State Award', 'Demo deadline', 'Demo days left'],
]

export const quickActions = [
  ['⌕', 'Find Scholarships', '/scholarships'],
  ['◈', 'Government Schemes', '/schemes'],
  ['⌂', 'College Scholarships', '/college-scholarships'],
  ['♡', 'Saved Scholarships', '/student/saved'],
  ['✓', 'Application Tracker', '/student/applications'],
  ['◷', 'Set Reminder', '/student/reminders'],
]

export const demoProfile = {
  fullName: 'Demo Student',
  email: 'demo.student@example.com',
  phone: '+91 98765 43210',
  dateOfBirth: '2003-08-24',
  college: 'Demo College of Engineering',
  state: 'Tamil Nadu',
  course: 'B.Tech',
  branch: 'Computer Science',
  year: '3rd Year',
  cgpa: '8.2',
  backlogs: 'None',
  income: '',
  category: '',
  gender: '',
  disability: '',
  domicile: 'Tamil Nadu',
  preferences: ['Merit', 'Government'],
}

export const profileOptions = {
  states: ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Other'],
  courses: ['B.Tech', 'B.Sc', 'B.Com', 'B.A', 'M.Tech', 'Other'],
  branches: ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil', 'Other'],
  years: ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Postgraduate'],
  incomes: ['Below demo range', 'Demo middle range', 'Demo upper range', 'Prefer not to say'],
  categories: ['General', 'OBC', 'SC', 'ST', 'Prefer not to say'],
  genders: ['Woman', 'Man', 'Non-binary', 'Prefer not to say'],
  disabilities: ['Yes', 'No', 'Prefer not to say'],
}

export const profileDocuments = [
  'Academic certificate', 'Mark sheet', 'Income certificate',
  'Domicile certificate', 'Community certificate where applicable',
  'Bank-related documents only where an official application requires them',
]

export const preferenceOptions = ['Merit', 'Government', 'State', 'College', 'Financial Assistance', 'Other']

export const demoScholarships = [
  { id: 'demo-academic-01', name: 'Demo Academic Opportunity', provider: 'Demo Education Trust', type: 'Merit', category: 'Merit', states: ['Tamil Nadu', 'Kerala'], courses: ['B.Tech', 'B.Sc'], branches: ['Computer Science', 'Information Technology'], eligibleYears: ['2nd Year', '3rd Year', '4th Year'], incomeRange: 'Demo middle range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Sample academic criteria for interface testing.', matchPercentage: 87, collegeSpecific: false, recentlyAdded: true, isDemo: true, keywords: ['academic', 'achievement'] },
  { id: 'demo-finance-02', name: 'Sample Student Grant', provider: 'Demo Student Foundation', type: 'Financial Assistance', category: 'Financial Assistance', states: ['Tamil Nadu', 'Karnataka'], courses: ['B.Tech', 'B.Com'], branches: ['Computer Science', 'Mechanical'], eligibleYears: ['1st Year', '2nd Year', '3rd Year'], incomeRange: 'Below demo range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Sample financial-support criteria for interface testing.', matchPercentage: 82, collegeSpecific: false, recentlyAdded: false, isDemo: true, keywords: ['grant', 'support', 'financial'] },
  { id: 'demo-state-03', name: 'Illustrative State Award', provider: 'Demo State Initiative', type: 'State', category: 'State', states: ['Tamil Nadu'], courses: ['B.Tech', 'B.Sc', 'B.A'], branches: ['Computer Science', 'Electronics', 'Civil'], eligibleYears: ['2nd Year', '3rd Year'], incomeRange: 'Demo upper range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Illustrative state opportunity details for UI testing.', matchPercentage: 76, collegeSpecific: false, recentlyAdded: true, isDemo: true, keywords: ['state', 'regional'] },
  { id: 'demo-college-04', name: 'College Support Preview', provider: 'Demo College Office', type: 'College', category: 'College', states: ['Tamil Nadu'], courses: ['B.Tech'], branches: ['Computer Science', 'Information Technology'], eligibleYears: ['3rd Year', '4th Year'], incomeRange: 'Prefer not to say', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Sample college-specific opportunity summary.', matchPercentage: 71, collegeSpecific: true, recentlyAdded: false, isDemo: true, keywords: ['college', 'campus'] },
  { id: 'demo-government-05', name: 'Future Learner Scheme Preview', provider: 'Demo Public Program', type: 'Government', category: 'Education', states: ['Tamil Nadu', 'Kerala', 'Karnataka'], courses: ['B.Tech', 'M.Tech'], branches: ['Electronics', 'Mechanical', 'Civil'], eligibleYears: ['1st Year', '2nd Year', '3rd Year', '4th Year'], incomeRange: 'Demo middle range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Fictional public-program content for the finder interface.', matchPercentage: 79, collegeSpecific: false, recentlyAdded: true, isDemo: true, keywords: ['government', 'education', 'scheme'] },
  { id: 'demo-women-06', name: 'Women in Learning Demo Award', provider: 'Demo Learning Collective', type: 'Other', category: 'Women & Students', states: ['Tamil Nadu', 'Andhra Pradesh'], courses: ['B.Tech', 'B.Sc', 'B.A'], branches: ['Computer Science', 'Information Technology'], eligibleYears: ['1st Year', '2nd Year', '3rd Year', '4th Year'], incomeRange: 'Demo upper range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Sample category-specific details for UI testing.', matchPercentage: 74, collegeSpecific: false, recentlyAdded: false, isDemo: true, keywords: ['women', 'learning'] },
  { id: 'demo-disability-07', name: 'Inclusive Education Demo Fund', provider: 'Demo Access Network', type: 'Financial Assistance', category: 'Disability Support', states: ['Tamil Nadu', 'Kerala'], courses: ['B.Sc', 'B.Com', 'B.A'], branches: ['Computer Science', 'Civil'], eligibleYears: ['1st Year', '2nd Year', '3rd Year'], incomeRange: 'Below demo range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Sample accessibility-support details for UI testing.', matchPercentage: 70, collegeSpecific: false, recentlyAdded: true, isDemo: true, keywords: ['access', 'inclusive', 'support'] },
  { id: 'demo-merit-08', name: 'Bright Path Demo Scholarship', provider: 'Demo Merit Circle', type: 'Merit', category: 'Merit', states: ['Karnataka', 'Tamil Nadu'], courses: ['B.Tech', 'M.Tech'], branches: ['Computer Science', 'Information Technology'], eligibleYears: ['3rd Year', '4th Year'], incomeRange: 'Demo middle range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Fictional merit details for demonstrating search.', matchPercentage: 84, collegeSpecific: false, recentlyAdded: false, isDemo: true, keywords: ['merit', 'bright'] },
  { id: 'demo-state-09', name: 'Regional Study Support Demo', provider: 'Demo State Initiative', type: 'State', category: 'State', states: ['Kerala', 'Tamil Nadu'], courses: ['B.Com', 'B.A'], branches: ['Civil', 'Mechanical'], eligibleYears: ['1st Year', '2nd Year'], incomeRange: 'Below demo range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Illustrative regional criteria for filtering tests.', matchPercentage: 68, collegeSpecific: false, recentlyAdded: false, isDemo: true, keywords: ['regional', 'state'] },
  { id: 'demo-college-10', name: 'Campus Progress Demo Award', provider: 'Demo College Office', type: 'College', category: 'College', states: ['Tamil Nadu'], courses: ['B.Sc', 'B.Com'], branches: ['Computer Science', 'Electronics'], eligibleYears: ['2nd Year', '3rd Year'], incomeRange: 'Demo middle range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Fictional campus opportunity details for UI testing.', matchPercentage: 73, collegeSpecific: true, recentlyAdded: true, isDemo: true, keywords: ['campus', 'college'] },
  { id: 'demo-finance-11', name: 'Next Step Assistance Demo', provider: 'Demo Opportunity Hub', type: 'Financial Assistance', category: 'Financial Assistance', states: ['Andhra Pradesh', 'Tamil Nadu'], courses: ['B.Tech', 'B.A'], branches: ['Mechanical', 'Civil'], eligibleYears: ['1st Year', '4th Year'], incomeRange: 'Below demo range', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Sample assistance criteria with no real-world claim.', matchPercentage: 66, collegeSpecific: false, recentlyAdded: false, isDemo: true, keywords: ['assistance', 'opportunity'] },
  { id: 'demo-government-12', name: 'Higher Study Demo Support', provider: 'Demo Public Program', type: 'Government', category: 'Education', states: ['Tamil Nadu', 'Karnataka'], courses: ['M.Tech', 'B.Tech'], branches: ['Computer Science', 'Electronics'], eligibleYears: ['3rd Year', '4th Year', 'Postgraduate'], incomeRange: 'Prefer not to say', deadline: 'Demo deadline', benefits: 'Demo benefit information', eligibilitySummary: 'Placeholder higher-study information for interface testing.', matchPercentage: 81, collegeSpecific: false, recentlyAdded: true, isDemo: true, keywords: ['higher', 'study', 'education'] },
]

const detailDefaults = {
  description: 'This fictional opportunity is included to demonstrate how ScholarConnect can organize scholarship information in one clear place.',
  purpose: 'A sample opportunity summary for the future discovery experience.',
  targetStudents: 'Students whose academic information may align with the listed demo profile signals.',
  academicRequirement: 'Check the academic requirement through the official source.',
  otherRequirements: 'Additional requirements may apply and need official verification.',
  applicationMode: 'Demo application mode',
  applicationOpens: 'Demo opening date',
  resultDate: 'Demo selection date',
  verificationStatus: 'Demo - Not Yet Verified',
  officialApplicationUrl: null,
  sourceUrl: null,
  benefitsList: ['Demo financial assistance information', 'Demo academic support information', 'Other benefits may apply'],
  documents: ['Academic certificate', 'Mark sheet', 'Income certificate', 'Domicile certificate', 'Community certificate where applicable', 'Identity document where officially required'],
  applicationSteps: ['Check Eligibility', 'Visit the Official Application Portal', 'Create an Account or Sign In', 'Complete the Application Form', 'Upload Required Documents', 'Review Your Information', 'Submit the Application', 'Save Your Application Reference'],
}

export function getDemoScholarship(id) {
  const scholarship = demoScholarships.find((item) => item.id === id)
  return scholarship ? { ...detailDefaults, ...scholarship } : null
}

  export const demoSchemes = [
    {
      id: 'tn-adw-post-matric', name: 'Post-Matric Scholarship for Adi Dravidar Students',
      department: 'Adi Dravidar Welfare Department, Government of Tamil Nadu', category: 'Education',
      description: 'Educational assistance for Adi Dravidar students studying recognised courses beyond Class 10 in recognised institutions.',
      purpose: 'Support continuation into higher education through eligible educational fees and academic allowance.',
      targetGroup: 'Adi Dravidar students', ageGroup: 'All ages', educationLevel: 'Higher education', states: ['Tamil Nadu'], incomeRange: 'Parent or guardian annual income up to ₹2.50 lakh',
      benefits: ['Eligible educational fees and academic allowance; official page lists support up to ₹13,500 per year.'],
      eligibility: ['Belong to the Adi Dravidar community', 'Study a recognised course beyond Class 10 in a recognised institution', 'Parent or guardian annual income should not exceed ₹2.50 lakh'],
      documents: ['Community certificate', 'Income certificate', 'Previous-year mark sheet', 'Bonafide certificate', 'Bank passbook copy', 'Aadhaar card'],
      applicationSteps: ['Check the latest eligibility and instructions on the official scheme page', 'Contact the school headmaster, college principal or District Adi Dravidar and Tribal Welfare Officer', 'Apply through the linked Post-Matric Scholarship Portal as instructed by the institution'],
      applicationMode: 'Online / through institution', officialApplicationUrl: 'https://www.tnadw.tn.gov.in/scholarships/postmatric/', sourceUrl: 'https://www.tnadw.tn.gov.in/scholarships/postmatric/',
      verificationStatus: 'Official Tamil Nadu source linked', recentlyAdded: true, isDemo: false, keywords: ['SC', 'Adi Dravidar', 'post matric', 'college', 'fee', 'allowance']
    },
    {
      id: 'tn-adw-pre-matric', name: 'Pre-Matric Scholarship for SC Students (Classes IX–X)',
      department: 'Adi Dravidar Welfare Department, Government of Tamil Nadu', category: 'Education',
      description: 'Pre-matric assistance for eligible SC students in Classes IX and X in recognised schools. The official page also describes a separate component for children of parents engaged in specified hazardous occupations.',
      purpose: 'Support school education and reduce barriers to continuing studies.', targetGroup: 'SC school students in Classes IX–X', ageGroup: 'School age', educationLevel: 'Class IX–X', states: ['Tamil Nadu'], incomeRange: 'For Component 1, parent or guardian annual income up to ₹2.50 lakh',
      benefits: ['Component 1: ₹3,500 per year for day scholars and ₹7,000 per year for hostellers. Component 2 has separate rates and occupational criteria.'],
      eligibility: ['Component 1: SC students studying Classes IX or X in recognised schools', 'Component 1: parent or guardian annual income up to ₹2.50 lakh', 'Component 2: separate eligibility for children of parents engaged in specified hazardous occupations; check official rules'],
      documents: ['Community certificate where applicable', 'Income certificate for Component 1', 'Parent occupation proof for Component 2', 'Previous-year mark sheet', 'Bank passbook copy', 'Aadhaar card'],
      applicationSteps: ['Read the component-specific eligibility on the official page', 'Contact the school headmaster or District Adi Dravidar and Tribal Welfare Officer', 'Follow the official application instructions'],
      applicationMode: 'Through school / official portal', officialApplicationUrl: 'https://tnadw.tn.gov.in/scholarships/prematric', sourceUrl: 'https://tnadw.tn.gov.in/scholarships/prematric',
      verificationStatus: 'Official Tamil Nadu source linked', recentlyAdded: true, isDemo: false, keywords: ['SC', 'school', 'class 9', 'class 10', 'pre matric']
    },
    {
      id: 'tn-adw-higher-education-special', name: 'Higher Education Special Scholarship',
      department: 'Adi Dravidar Welfare Department, Government of Tamil Nadu', category: 'Education',
      description: 'Special scholarship for eligible Adi Dravidar, Scheduled Tribe and Christian Adi Dravidar students studying in Government or aided institutions and staying in paid institutional hostels.',
      purpose: 'Assist eligible students with costs associated with staying in paid college hostels while pursuing higher education.', targetGroup: 'Adi Dravidar, ST and Christian Adi Dravidar students in paid hostels', ageGroup: 'All ages', educationLevel: 'Higher education', states: ['Tamil Nadu'], incomeRange: 'Parent or guardian annual income up to ₹2.50 lakh',
      benefits: ['₹7,500 per year for degree / polytechnic courses', '₹8,000 per year for postgraduate / professional courses'],
      eligibility: ['Belong to Adi Dravidar, Scheduled Tribe or Christian Adi Dravidar community', 'Study in a recognised Government or aided higher education institution', 'Stay in a paid college hostel (not a Government hostel)', 'Parent or guardian annual income should not exceed ₹2.50 lakh'],
      documents: ['Community certificate', 'Hostel residence proof', 'Bonafide certificate', 'Income certificate', 'Bank account details'],
      applicationSteps: ['Confirm paid-hostel and institution eligibility', 'Contact the college principal or District Adi Dravidar and Tribal Welfare Officer', 'Apply through the Post-Matric Scholarship Portal as instructed'],
      applicationMode: 'Online / through institution', officialApplicationUrl: 'https://tnadw.tn.gov.in/scholarships/higher-education-special', sourceUrl: 'https://tnadw.tn.gov.in/scholarships/higher-education-special',
      verificationStatus: 'Official Tamil Nadu source linked', recentlyAdded: true, isDemo: false, keywords: ['SC', 'ST', 'hostel', 'degree', 'polytechnic', 'PG']
    },
    {
      id: 'tn-adw-state-special-post-matric', name: 'State Special Post-Matric Scholarship',
      department: 'Adi Dravidar Welfare Department, Government of Tamil Nadu', category: 'Education',
      description: 'State-funded post-matric scholarship equivalent to the Union Post-Matric Scholarship for eligible Adi Dravidar, Tribal and Christian Adi Dravidar students who cannot avail the Union scheme.',
      purpose: 'Provide an alternative state scholarship route for eligible students who cannot receive the Union Post-Matric Scholarship.', targetGroup: 'Adi Dravidar, Tribal and Christian Adi Dravidar students', ageGroup: 'All ages', educationLevel: 'Higher education', states: ['Tamil Nadu'], incomeRange: 'Parent or guardian annual income up to ₹2.50 lakh',
      benefits: ['Educational assistance equivalent to the Union Government Post-Matric Educational Scholarship Scheme; exact admissible support follows official rules.'],
      eligibility: ['Belong to Adi Dravidar, Tribal or Christian Adi Dravidar community', 'Be unable to avail the Union Government Post-Matric Scholarship', 'Parent or guardian annual income should not exceed ₹2.50 lakh'],
      documents: ['Community certificate', 'Income certificate', 'Previous-year mark sheet', 'Bonafide certificate', 'Bank passbook copy', 'Aadhaar card'],
      applicationSteps: ['Check the official scheme conditions', 'Contact the institution or District Adi Dravidar and Tribal Welfare Officer', 'Follow the Post-Matric Scholarship Portal instructions'],
      applicationMode: 'Online / through institution', officialApplicationUrl: 'https://tnadw.tn.gov.in/scholarships/state-special-postmatric', sourceUrl: 'https://tnadw.tn.gov.in/scholarships/state-special-postmatric',
      verificationStatus: 'Official Tamil Nadu source linked', recentlyAdded: true, isDemo: false, keywords: ['SC', 'ST', 'state scholarship', 'post matric']
    },
    {
      id: 'tn-bc-mbc-central-institutions', name: 'Educational Scholarship for BC / MBC / DNC Students in Central Institutions',
      department: 'Backward Classes Welfare Department, Government of Tamil Nadu', category: 'Education',
      description: 'Fee assistance for Tamil Nadu native BC, MBC and DNC students pursuing UG or PG courses in eligible Central Government institutions such as IITs, IIMs, IIITs, NITs and Central Universities.',
      purpose: 'Help eligible Tamil Nadu students meet compulsory education fees at specified Central institutions.', targetGroup: 'Tamil Nadu native BC / MBC / DNC students', ageGroup: 'All ages', educationLevel: 'UG / PG', states: ['Tamil Nadu'], incomeRange: 'Annual family income not exceeding ₹2.50 lakh',
      benefits: ['Tuition, special, examination and other compulsory fees, up to ₹2.00 lakh per year (subject to scheme conditions).'],
      eligibility: ['Be a native of Tamil Nadu', 'Belong to BC, MBC or DNC community', 'Pursue UG or PG in an eligible Central institution', 'Annual family income should not exceed ₹2.50 lakh', 'Other scholarship restrictions and selection rules apply'],
      documents: ['Community certificate', 'Income certificate', 'Institution admission / bonafide proof', 'Fee receipts and other documents specified by the department'],
      applicationSteps: ['Obtain the application form from the relevant Directorate or District BC Welfare Office / official department website', 'Complete the form and attach required documents', 'Submit through the institution / department route stated in the current notification'],
      applicationMode: 'Institution / department', officialApplicationUrl: 'https://bcmbcmw.tn.gov.in/welfschemes.htm', sourceUrl: 'https://bcmbcmw.tn.gov.in/welfschemes.htm',
      verificationStatus: 'Official Tamil Nadu source linked', recentlyAdded: true, isDemo: false, keywords: ['BC', 'MBC', 'DNC', 'IIT', 'IIM', 'NIT', 'IIIT', 'Central University', 'central institution']
    },
    {
      id: 'tn-bc-mbc-rural-girls-incentive', name: 'Rural Girls’ Incentive Scheme (MBC / DNC)',
      department: 'Backward Classes Welfare Department, Government of Tamil Nadu', category: 'Women & Students',
      description: 'Incentive for eligible girl students from Most Backward Classes and Denotified Communities studying in Government or Government-aided schools in rural areas. The department notes that the scheme is implemented in districts except Chennai.',
      purpose: 'Encourage school continuation among eligible rural girl students.', targetGroup: 'MBC / DNC girl students in rural schools', ageGroup: 'School age', educationLevel: 'Classes III–VI', states: ['Tamil Nadu'], incomeRange: 'Parental annual income limit stated by the department: ₹1 lakh',
      benefits: ['₹500 per year for Classes III–V', '₹1,000 for Class VI'],
      eligibility: ['Girl student belonging to MBC or DNC', 'Study in a Government or Government-aided school in a rural area', 'Parental income limit and district applicability must be checked against current department instructions'],
      documents: ['Community and income proof as required by the school / department'],
      applicationSteps: ['Contact the headmaster of the Government / Government-aided rural school', 'Confirm district coverage and current eligibility before applying'],
      applicationMode: 'Through school', officialApplicationUrl: 'https://bcmbcmw.tn.gov.in/welfschemes.htm', sourceUrl: 'https://bcmbcmw.tn.gov.in/welfschemes.htm',
      verificationStatus: 'Official Tamil Nadu source linked', recentlyAdded: true, isDemo: false, keywords: ['MBC', 'DNC', 'girl', 'rural', 'incentive', 'school']
    },
    {
      id: 'tn-free-bicycle-plus-one', name: 'Free Bicycle Scheme for Class XI Students',
      department: 'Backward Classes Welfare Department, Government of Tamil Nadu', category: 'Education',
      description: 'The department states that bicycles are supplied to boys and girls studying in Class XI in Government, Government-aided and partially aided schools.',
      purpose: 'Support school access for eligible Class XI students.', targetGroup: 'Class XI students in eligible schools', ageGroup: 'School age', educationLevel: 'Class XI', states: ['Tamil Nadu'], incomeRange: 'No income condition stated on the cited department page',
      benefits: ['Free bicycle, subject to the department’s current implementation instructions.'],
      eligibility: ['Study in Class XI in a Government, Government-aided or partially aided school', 'The cited page states no additional condition for this concession'],
      documents: ['School enrolment details as requested by the institution'],
      applicationSteps: ['Contact the school administration and confirm current-year distribution arrangements'],
      applicationMode: 'Through school', officialApplicationUrl: 'https://bcmbcmw.tn.gov.in/welfschemes.htm', sourceUrl: 'https://bcmbcmw.tn.gov.in/welfschemes.htm',
      verificationStatus: 'Official Tamil Nadu source linked', recentlyAdded: true, isDemo: false, keywords: ['bicycle', 'cycle', 'class 11', '+1', 'school']
    },
    {
      id: 'central-pm-usp-csss', name: 'PM-USP Central Sector Scheme of Scholarship for College and University Students',
      department: 'Department of Higher Education, Government of India', category: 'Education',
      description: 'Merit-based financial assistance for eligible college and university students. The National Scholarship Portal lists the scheme for Academic Year 2026–27.',
      purpose: 'Help meritorious students meet part of their day-to-day expenses while pursuing higher studies.', targetGroup: 'Meritorious college and university students', ageGroup: 'College age', educationLevel: 'UG / PG', states: ['Tamil Nadu', 'All India'], incomeRange: 'Check the current official scheme guidelines for the income condition',
      benefits: ['Scholarship assistance; amount and continuation conditions depend on the official scheme guidelines and course level.'],
      eligibility: ['Fresh applicants must meet the relevant Class XII board / stream percentile criterion (above the 80th percentile, as stated in the official FAQ)', 'Meet the current scheme guidelines and institution / course conditions', 'Check current-year rules before applying'],
      documents: ['National Scholarship Portal OTR', 'Class XII marks / academic records', 'Income and bank details as required by the current application form', 'Other documents specified by NSP'],
      applicationSteps: ['Create / use the required NSP One Time Registration (OTR)', 'Open the PM-USP CSSS listing on NSP', 'Read the current-year scheme specifications and FAQ', 'Submit the application by the deadline shown on NSP'],
      applicationMode: 'National Scholarship Portal', officialApplicationUrl: 'https://scholarships.gov.in/All-Scholarships', sourceUrl: 'https://scholarships.gov.in/All-Scholarships',
      verificationStatus: 'NSP AY 2026–27 listing linked', recentlyAdded: true, isDemo: false, keywords: ['central', 'PM USP', 'CSSS', 'merit', 'college', 'university', '80 percentile']
    },
    {
      id: 'central-top-class-sc', name: 'Central Sector Scholarship of Top Class Education for SC Students',
      department: 'Department of Social Justice and Empowerment, Government of India', category: 'Education',
      description: 'Central scholarship listing for eligible SC students pursuing higher education in notified institutions. Check the current scheme specifications for institution and course conditions.',
      purpose: 'Support access to quality higher education for eligible SC students.', targetGroup: 'SC students', ageGroup: 'College age', educationLevel: 'Higher education', states: ['Tamil Nadu', 'All India'], incomeRange: 'Check current official scheme specifications',
      benefits: ['Scholarship support as defined in the current official guidelines; verify admissible components and limits on NSP.'],
      eligibility: ['Belong to Scheduled Caste community', 'Meet current institution, course and family-income conditions in the official guidelines', 'Apply through the National Scholarship Portal when the scheme is open'],
      documents: ['NSP OTR', 'Community certificate', 'Academic and admission records', 'Income certificate and bank details as required by NSP'],
      applicationSteps: ['Open the scheme listing on NSP', 'Read the current-year specifications and FAQ', 'Complete OTR and submit the online application within the listed dates'],
      applicationMode: 'National Scholarship Portal', officialApplicationUrl: 'https://scholarships.gov.in/All-Scholarships', sourceUrl: 'https://scholarships.gov.in/All-Scholarships',
      verificationStatus: 'NSP AY 2026–27 listing linked', recentlyAdded: true, isDemo: false, keywords: ['central', 'SC', 'top class', 'higher education']
    },
    {
      id: 'central-top-class-disability', name: 'Scholarship for Top Class Education for Students with Disabilities',
      department: 'Department of Empowerment of Persons with Disabilities, Government of India', category: 'Disability Support',
      description: 'National Scholarship Portal listing for eligible students with disabilities pursuing higher education. The current NSP notice requires students to complete the applicable UDID consent steps before submission.',
      purpose: 'Support eligible students with disabilities in pursuing higher education.', targetGroup: 'Students with disabilities', ageGroup: 'College age', educationLevel: 'Higher education', states: ['Tamil Nadu', 'All India'], incomeRange: 'Check current official scheme specifications',
      benefits: ['Scholarship support as defined in the current official guidelines.'],
      eligibility: ['Meet the disability, course, institution and income conditions in the current scheme guidelines', 'Follow the UDID-related process currently required by NSP'],
      documents: ['NSP OTR', 'UDID details / consent as required', 'Academic, admission and income records specified by NSP'],
      applicationSteps: ['Read the scheme specifications on NSP', 'Complete the UDID steps currently required by NSP', 'Complete OTR and submit the application within the listed dates'],
      applicationMode: 'National Scholarship Portal', officialApplicationUrl: 'https://scholarships.gov.in/All-Scholarships', sourceUrl: 'https://scholarships.gov.in/All-Scholarships',
      verificationStatus: 'NSP AY 2026–27 listing linked', recentlyAdded: true, isDemo: false, keywords: ['central', 'disability', 'UDID', 'top class']
    },
    {
      id: 'central-top-class-st', name: 'National Fellowship and Scholarship for Higher Education of ST Students',
      department: 'Ministry of Tribal Affairs, Government of India', category: 'Education',
      description: 'National Scholarship Portal listing for scholarship support for eligible Scheduled Tribe students in higher education. Check the current scheme specifications for institution and course requirements.',
      purpose: 'Support eligible ST students pursuing higher education.', targetGroup: 'Scheduled Tribe students', ageGroup: 'College age', educationLevel: 'Higher education', states: ['Tamil Nadu', 'All India'], incomeRange: 'Check current official scheme specifications',
      benefits: ['Scholarship support as defined in the current official guidelines.'],
      eligibility: ['Belong to Scheduled Tribe community', 'Meet the current institution, course and family-income conditions in the official guidelines'],
      documents: ['NSP OTR', 'ST community certificate', 'Academic and admission records', 'Income and bank details as required by NSP'],
      applicationSteps: ['Open the scheme listing on NSP', 'Read the current-year specifications and FAQ', 'Complete OTR and submit the application within the listed dates'],
      applicationMode: 'National Scholarship Portal', officialApplicationUrl: 'https://scholarships.gov.in/All-Scholarships', sourceUrl: 'https://scholarships.gov.in/All-Scholarships',
      verificationStatus: 'NSP AY 2026–27 listing linked', recentlyAdded: true, isDemo: false, keywords: ['central', 'ST', 'tribal', 'fellowship', 'higher education']
    },
    {
      id: 'central-pm-yasasvi-top-class-school', name: 'PM YASASVI Top Class Education in Schools (OBC / EBC / DNT)',
      department: 'Department of Social Justice and Empowerment, Government of India', category: 'Education',
      description: 'National Scholarship Portal listing for eligible OBC, EBC and DNT school students. The portal lists fresh applications for the 2026–27 academic year; applicants should check state-specific availability.',
      purpose: 'Support eligible OBC, EBC and DNT students in school education.', targetGroup: 'OBC / EBC / DNT school students', ageGroup: 'School age', educationLevel: 'School education', states: ['Tamil Nadu', 'All India'], incomeRange: 'Check current official scheme specifications',
      benefits: ['Scholarship support as defined in the current official guidelines.'],
      eligibility: ['Belong to OBC, EBC or DNT category', 'Meet current class, school and income conditions in the official guidelines', 'Check NSP for state-specific application availability'],
      documents: ['NSP OTR', 'Community / category certificate', 'School and academic records', 'Income proof as required by NSP'],
      applicationSteps: ['Open the PM YASASVI listing on NSP', 'Check the state availability notice and current guidelines', 'Complete OTR and submit the application if applications are open for the state'],
      applicationMode: 'National Scholarship Portal', officialApplicationUrl: 'https://scholarships.gov.in/All-Scholarships', sourceUrl: 'https://scholarships.gov.in/All-Scholarships',
      verificationStatus: 'NSP AY 2026–27 listing linked', recentlyAdded: true, isDemo: false, keywords: ['central', 'OBC', 'EBC', 'DNT', 'YASASVI', 'school']
    },
    {
      id: 'central-free-coaching-sc-obc', name: 'Free Coaching for SCs, OBCs and PM CARES Children',
      department: 'Department of Social Justice and Empowerment, Government of India', category: 'Skill Development',
      description: 'National Scholarship Portal lists this as a welfare-based scheme. Check the current official specifications for eligible beneficiaries, coaching courses and application conditions.',
      purpose: 'Provide coaching support to beneficiaries covered by the official scheme guidelines.', targetGroup: 'Eligible SC / OBC candidates and PM CARES children', ageGroup: 'As specified in scheme guidelines', educationLevel: 'As specified in scheme guidelines', states: ['Tamil Nadu', 'All India'], incomeRange: 'Check current official scheme specifications',
      benefits: ['Free coaching support for eligible courses, subject to current official guidelines.'],
      eligibility: ['Meet the beneficiary, course, income and other conditions in the current scheme guidelines'],
      documents: ['NSP OTR', 'Category / beneficiary proof', 'Academic records and other documents specified by NSP'],
      applicationSteps: ['Read the current scheme specifications on NSP', 'Confirm that the intended coaching course and beneficiary category are covered', 'Submit the application through NSP while the scheme is open'],
      applicationMode: 'National Scholarship Portal', officialApplicationUrl: 'https://scholarships.gov.in/All-Scholarships', sourceUrl: 'https://scholarships.gov.in/All-Scholarships',
      verificationStatus: 'NSP AY 2026–27 listing linked', recentlyAdded: true, isDemo: false, keywords: ['central', 'SC', 'OBC', 'coaching', 'competitive exams', 'PM CARES']
    },
  ]

  export function getDemoScheme(id) {
    return demoSchemes.find((scheme) => scheme.id === id) || null
  }

  export const demoColleges = [
    { id: 'demo-college-a', name: 'Demo Engineering College', state: 'Tamil Nadu', scholarshipCount: 3 },
    { id: 'demo-college-b', name: 'Demo Arts & Science College', state: 'Kerala', scholarshipCount: 2 },
    { id: 'demo-college-c', name: 'Demo Polytechnic College', state: 'Karnataka', scholarshipCount: 2 },
    { id: 'demo-college-d', name: "Demo Women's College", state: 'Tamil Nadu', scholarshipCount: 2 },
    { id: 'demo-college-e', name: 'Demo University', state: 'Andhra Pradesh', scholarshipCount: 1 },
  ]

  export const demoCollegeScholarships = [
    { id: 'demo-college-scholarship-01', name: 'Demo Engineering Merit Award', collegeId: 'demo-college-a', collegeName: 'Demo Engineering College', state: 'Tamil Nadu', type: 'Merit', category: 'Academic', description: 'A fictional college scholarship entry for demonstrating merit-based discovery.', purpose: 'Show how college opportunities can be organized for students.', eligibility: 'Demo academic performance requirement. Check college instructions.', benefits: ['Demo tuition support'], documents: ['Academic certificate', 'Mark sheet'], applicationSteps: ['Check college-specific eligibility', 'Read the scholarship instructions', 'Prepare required documents', 'Open the official college/application source', 'Complete the application', 'Upload documents if required', 'Review details', 'Submit', 'Save application reference'], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Tech'], branches: ['Computer Science', 'Information Technology'], eligibleYears: ['2nd Year', '3rd Year', '4th Year'], profileMatch: 88, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['engineering', 'merit', 'academic'], recentlyAdded: true },
    { id: 'demo-college-scholarship-02', name: 'Demo Campus Need Support', collegeId: 'demo-college-a', collegeName: 'Demo Engineering College', state: 'Tamil Nadu', type: 'Need Based', category: 'Financial Assistance', description: 'Fictional need-based college support information for UI testing.', purpose: 'Demonstrate benefit-type and college filters.', eligibility: 'Demo financial need requirement. Verify with the college source.', benefits: ['Demo financial assistance'], documents: ['Income certificate', 'Identity document'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Tech'], branches: ['Mechanical', 'Civil'], eligibleYears: ['1st Year', '2nd Year', '3rd Year'], profileMatch: 79, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['need', 'support', 'engineering'], recentlyAdded: false },
    { id: 'demo-college-scholarship-03', name: 'Demo College Sports Grant', collegeId: 'demo-college-a', collegeName: 'Demo Engineering College', state: 'Tamil Nadu', type: 'Sports', category: 'Sports', description: 'A fictional sports grant record for the college finder demo.', purpose: 'Show how special-interest college opportunities may appear.', eligibility: 'Demo participation requirement. Check current college criteria.', benefits: ['Demo sports support'], documents: ['Participation documents where required'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Tech'], branches: ['Computer Science', 'Electronics'], eligibleYears: ['2nd Year', '3rd Year'], profileMatch: 72, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['sports', 'grant'], recentlyAdded: false },
    { id: 'demo-college-scholarship-04', name: 'Demo Arts Academic Fellowship', collegeId: 'demo-college-b', collegeName: 'Demo Arts & Science College', state: 'Kerala', type: 'Academic', category: 'Academic', description: 'Fictional academic fellowship information for demonstrating college selection.', purpose: 'Provide a sample arts and science opportunity.', eligibility: 'Demo academic requirement. Verify college instructions.', benefits: ['Demo academic support'], documents: ['Academic certificate', 'Mark sheet'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Sc', 'B.A'], branches: ['Computer Science', 'Civil'], eligibleYears: ['2nd Year', '3rd Year', '4th Year'], profileMatch: 76, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['arts', 'academic', 'fellowship'], recentlyAdded: true },
    { id: 'demo-college-scholarship-05', name: 'Demo Arts Student Assistance', collegeId: 'demo-college-b', collegeName: 'Demo Arts & Science College', state: 'Kerala', type: 'Financial Assistance', category: 'Financial Assistance', description: 'Fictional student assistance information for a college-specific card.', purpose: 'Demonstrate financial assistance options at a demo college.', eligibility: 'Demo income requirement. Check college criteria.', benefits: ['Demo student assistance'], documents: ['Income certificate'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Com', 'B.A'], branches: ['Computer Science', 'Mechanical'], eligibleYears: ['1st Year', '2nd Year'], profileMatch: 69, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['arts', 'assistance'], recentlyAdded: false },
    { id: 'demo-college-scholarship-06', name: 'Demo Polytechnic Skills Award', collegeId: 'demo-college-c', collegeName: 'Demo Polytechnic College', state: 'Karnataka', type: 'Merit', category: 'Academic', description: 'Fictional polytechnic merit information for interface testing.', purpose: 'Show a technical diploma college opportunity.', eligibility: 'Demo performance requirement. Verify with the college source.', benefits: ['Demo training support'], documents: ['Mark sheet'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Tech'], branches: ['Mechanical', 'Civil'], eligibleYears: ['1st Year', '2nd Year'], profileMatch: 74, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['polytechnic', 'skills'], recentlyAdded: true },
    { id: 'demo-college-scholarship-07', name: 'Demo Polytechnic Sports Support', collegeId: 'demo-college-c', collegeName: 'Demo Polytechnic College', state: 'Karnataka', type: 'Sports', category: 'Sports', description: 'Fictional sports support record for filter and card demonstrations.', purpose: 'Demonstrate another college-specific category.', eligibility: 'Demo participation requirement. Verify official criteria.', benefits: ['Demo sports support'], documents: [], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Tech'], branches: ['Electronics', 'Civil'], eligibleYears: ['2nd Year', '3rd Year'], profileMatch: 67, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['polytechnic', 'sports'], recentlyAdded: false },
    { id: 'demo-college-scholarship-08', name: 'Demo Women Scholars Award', collegeId: 'demo-college-d', collegeName: "Demo Women's College", state: 'Tamil Nadu', type: 'Academic', category: 'Women & Students', description: 'Fictional women scholars information for the demo college directory.', purpose: 'Demonstrate inclusive college opportunity labels.', eligibility: 'Demo academic requirement. Verify with the college.', benefits: ['Demo academic support'], documents: ['Academic certificate'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.Sc', 'B.Com'], branches: ['Computer Science', 'Information Technology'], eligibleYears: ['2nd Year', '3rd Year'], profileMatch: 81, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['women', 'scholars'], recentlyAdded: true },
    { id: 'demo-college-scholarship-09', name: 'Demo Women Need Grant', collegeId: 'demo-college-d', collegeName: "Demo Women's College", state: 'Tamil Nadu', type: 'Need Based', category: 'Financial Assistance', description: 'Fictional need-based support information for the women college demo.', purpose: 'Show a respectful financial assistance category.', eligibility: 'Demo financial need requirement. Verify college criteria.', benefits: ['Demo financial assistance'], documents: ['Income certificate'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['B.A', 'B.Com'], branches: ['Civil', 'Mechanical'], eligibleYears: ['1st Year', '2nd Year'], profileMatch: 73, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['women', 'need', 'grant'], recentlyAdded: false },
    { id: 'demo-college-scholarship-10', name: 'Demo University Opportunity Award', collegeId: 'demo-college-e', collegeName: 'Demo University', state: 'Andhra Pradesh', type: 'College Specific', category: 'College', description: 'Fictional university opportunity information for the college finder.', purpose: 'Demonstrate a university-level college-specific listing.', eligibility: 'Demo enrollment requirement. Verify university criteria.', benefits: ['Demo university support'], documents: ['Educational documents where applicable'], applicationSteps: [], applicationOpens: 'Demo opening date', deadline: 'Demo deadline', courses: ['M.Tech', 'B.Tech'], branches: ['Computer Science', 'Electronics'], eligibleYears: ['3rd Year', '4th Year'], profileMatch: 78, officialApplicationUrl: null, sourceUrl: null, verificationStatus: 'Demo - Not Yet Verified', isDemo: true, keywords: ['university', 'college'], recentlyAdded: true },
  ]

  export function getDemoCollegeScholarship(id) {
    return demoCollegeScholarships.find((scholarship) => scholarship.id === id) || null
  }
