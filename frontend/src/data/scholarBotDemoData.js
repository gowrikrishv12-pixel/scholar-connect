export const scholarBotResponses = {
  'How do I apply for a scholarship?': {
    answer: 'Here is a general application process:\n\n1. Check the eligibility criteria\n2. Prepare the required documents\n3. Visit the official application portal\n4. Complete the application form\n5. Upload the required documents\n6. Review your information\n7. Submit the application\n8. Save your application reference\n\nAlways verify the final instructions with the official scholarship provider.',
    category: 'application_process',
    sources: null,
  },
  'What documents are required?': {
    answer: 'Common documents may include:\n\n• Academic certificates and mark sheets\n• Income certificate (if applicable)\n• Community/category certificate (where applicable)\n• Bonafide/student certificate\n• Bank details (where officially required)\n• Identity documents (where officially required)\n• Proof of residence\n• Passport-size photograph\n\nRequirements vary by scholarship. Always check the official source.',
    category: 'documents',
    sources: null,
  },
  'What scholarships match my profile?': {
    answer: 'To help you find scholarships that match your profile, I would need to analyze:\n\n• Your academic performance (marks, grades)\n• Your course and branch of study\n• Your category/community status\n• Your college/university\n• Your state of residence\n• Your financial situation\n• Any special achievements\n\nYou can enable profile context above, and I can provide more personalized guidance. You can also explore scholarships by browsing the Find Scholarships section.',
    category: 'scholarship_search',
    sources: null,
  },
  'Show me government schemes': {
    answer: 'There are several government schemes available for students:\n\n• Central Sector Scheme of Scholarship for College and University Students\n• Prime Minister Scholarship Scheme for Apprentices\n• PM Rashtriya Scholarship Yojana\n• National Scholarship Portal (NSP)\n• State-specific scholarship schemes\n• Scholarship schemes for minorities\n• SC/ST scholarship schemes\n\nYou can explore these in the "Government Schemes" section. Requirements and eligibility vary by scheme.',
    category: 'government_schemes',
    sources: null,
  },
  'What are college scholarships?': {
    answer: 'College scholarships are awards offered directly by educational institutions to their enrolled students. They may include:\n\n• Merit-based scholarships\n• Financial aid programs\n• Subject-specific scholarships\n• Student support grants\n• Opportunity bursaries\n• Fee waiver programs\n\nEligibility criteria and award amounts vary by college. Check with your college\'s financial aid office for specific programs available at your institution.',
    category: 'college_scholarships',
    sources: null,
  },
  'How do I check my eligibility?': {
    answer: 'To check eligibility for a scholarship:\n\n1. Read the official eligibility criteria\n2. Verify your academic qualifications match\n3. Check your category/community status if applicable\n4. Confirm your income/financial status if required\n5. Ensure you meet age requirements\n6. Verify your course/branch matches\n7. Check residency requirements\n\nYou may be eligible based on available information, but always verify with the official scholarship source before applying.',
    category: 'eligibility',
    sources: null,
  },
  'What are the deadlines?': {
    answer: 'Scholarship deadlines vary significantly:\n\n• Some scholarships have rolling deadlines\n• Some close on specific dates\n• Government scheme deadlines often follow fiscal years\n• College scholarships may have academic year cycles\n• Some have multiple rounds\n\nThe Application Tracker can help you manage deadlines. Always check the official source for the exact deadline date for each scholarship.',
    category: 'deadlines',
    sources: null,
  },
  'How do I track my applications?': {
    answer: 'ScholarConnect\'s Application Tracker helps you manage your scholarship applications:\n\n1. Click "Track Application" on any scholarship or scheme\n2. Select your application status (Interested, Started, Submitted, Under Review, etc.)\n3. Add the application date and any notes\n4. Update status as your application progresses\n5. View all tracked applications in one place\n6. Set reminders for important dates\n\nThis is a demo tracker that stores data locally. Account-based synchronization will be added later.',
    category: 'application_tracker',
    sources: null,
  },
  'What is ScholarConnect?': {
    answer: 'ScholarConnect is a platform designed to help students:\n\n• Discover scholarships and government schemes\n• Understand eligibility requirements\n• Learn application processes\n• Track application progress\n• Manage deadlines and reminders\n• Get guidance through ScholarBot\n\nThis is a demo version. The full version with AI-powered guidance and verified scholarship data will be available soon.',
    category: 'general_information',
    sources: null,
  },
  'What is the scholarship terminology?': {
    answer: 'Common scholarship terms:\n\n• Merit-based: Awarded for academic excellence\n• Need-based: Awarded based on financial need\n• Full scholarship: Covers all tuition and fees\n• Partial scholarship: Covers part of expenses\n• Stipend: A fixed amount of money\n• Grant: Financial aid that doesn\'t require repayment\n• Loan: Money that must be repaid\n• Eligibility: Requirements you must meet to apply\n• Deadline: Last date to submit application\n\nUnderstanding these terms helps you find the right opportunities.',
    category: 'general_information',
    sources: null,
  },
  'default': {
    answer: 'I\'m currently in demo mode, so I can only answer a limited set of scholarship-related questions.\n\nTry asking about:\n• Scholarships\n• Government schemes\n• College scholarships\n• Eligibility\n• Application process\n• Required documents\n• Deadlines\n• How to track applications',
    category: 'unsupported',
    sources: null,
  },
}

export const suggestedQuestions = [
  'Which scholarships are available for me?',
  'How do I apply for a scholarship?',
  'What documents are usually required?',
  'Show me government schemes available for students',
  'What scholarships are available in my college?',
  'Which scholarships have upcoming deadlines?',
]

export const quickActions = [
  { icon: '⌕', label: 'Find Scholarships', route: '/scholarships' },
  { icon: '◈', label: 'Explore Government Schemes', route: '/schemes' },
  { icon: '⌁', label: 'College Scholarships', route: '/college-scholarships' },
  { icon: '✓', label: 'Track Applications', route: '/student/applications' },
  { icon: '♡', label: 'Saved Opportunities', route: '/student/saved' },
]
