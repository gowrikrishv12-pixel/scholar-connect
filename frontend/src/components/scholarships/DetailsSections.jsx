export function ScholarshipInfo({ scholarship }) {
  const items = [['Application Deadline', scholarship.deadline], ['Benefits', scholarship.benefits], ['Scholarship Type', scholarship.type], ['Eligibility', 'Check eligibility'], ['Application Mode', scholarship.applicationMode]]
  return <div className="details-info-grid">{items.map(([label, value]) => <div className="details-info-card" key={label}><span>{label}</span><strong>{value}</strong><small>Demo information</small></div>)}</div>
}

export function EligibilitySection({ scholarship }) {
  const criteria = [['Academic requirement', scholarship.academicRequirement], ['Course', scholarship.courses?.join(', ') || 'Check course requirements'], ['Branch', scholarship.branches?.join(', ') || 'Check branch requirements'], ['Year of study', scholarship.eligibleYears?.join(', ') || 'Check year requirements'], ['Income range', scholarship.incomeRange || 'Not specified in demo data'], ['State / domicile', scholarship.states?.join(', ') || 'Check domicile requirements'], ['Category where applicable', scholarship.category], ['Other requirements', scholarship.otherRequirements]]
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">Check before applying</p><h2>Eligibility Criteria</h2></div><div className="criteria-list">{criteria.map(([label, value]) => <div key={label}><span>✓</span><div><strong>{label}</strong><p>{value}</p><small>Check whether you meet this requirement</small></div></div>)}</div><p className="details-note">Eligibility shown here is for guidance only. Always verify the latest official criteria before applying.</p></section>
}

export function BenefitsSection({ scholarship }) {
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">Demo information</p><h2>What You May Receive</h2></div><div className="benefit-grid">{(scholarship.benefitsList || []).map((benefit) => <div key={benefit}><span>✦</span><p>{benefit}</p></div>)}</div></section>
}

export function DocumentsChecklist({ scholarship }) {
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">General guidance</p><h2>Required Documents</h2></div><ul className="details-document-list">{(scholarship.documents || []).map((document) => <li key={document}><span>□</span>{document}</li>)}</ul><p className="details-note">Document requirements may vary. Verify the official application instructions before submission.</p></section>
}

export function ApplicationSteps({ scholarship }) {
  return <section className="details-section application-steps"><div className="details-section-heading"><p className="dashboard-kicker">General guidance only</p><h2>How to Apply</h2></div><div className="steps-timeline">{(scholarship.applicationSteps || []).map((step, index) => <div key={step}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{step}</h3><p>{index === 0 ? 'Compare your information with the official eligibility requirements.' : 'Follow the instructions provided by the official source.'}</p></div></div>)}</div><p className="details-note">Application steps can vary by scholarship. Follow the instructions provided by the official source.</p></section>
}

export function ImportantDates({ scholarship }) {
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">Demo dates</p><h2>Important Dates</h2></div><div className="date-grid"><div><span>Application opens</span><strong>{scholarship.applicationOpens}</strong></div><div><span>Application deadline</span><strong>{scholarship.deadline}</strong></div><div><span>Result / selection</span><strong>{scholarship.resultDate}</strong></div></div></section>
}

export function ProfileMatch({ scholarship }) {
  const signals = [['Course', scholarship.courses?.includes('B.Tech')], ['Branch', scholarship.branches?.includes('Computer Science')], ['Year', scholarship.eligibleYears?.includes('3rd Year')], ['State', scholarship.states?.includes('Tamil Nadu')]]
  return <section className="details-section match-section"><div className="details-section-heading"><p className="dashboard-kicker">Based on your demo profile</p><h2>Why This May Match Your Profile</h2></div><p className="potential-match">{scholarship.matchPercentage}% Potential Profile Match</p><div className="match-signals">{signals.map(([label, matches]) => <span className={matches ? 'matches' : ''} key={label}>{matches ? '✓' : '○'} {label}{!matches && ' - needs verification'}</span>)}</div><p className="details-note">This is a potential match based on demo data, not an eligibility decision.</p></section>
}

export function ApplicationChecklist() {
  const items = ['I checked eligibility', 'I checked required documents', 'I checked the deadline', 'I reviewed the application instructions', 'I verified the official source']
  return <section className="details-section before-applying"><div className="details-section-heading"><p className="dashboard-kicker">Before applying</p><h2>Application Checklist</h2></div>{items.map((item) => <label key={item}><input type="checkbox" />{item}</label>)}</section>
}
