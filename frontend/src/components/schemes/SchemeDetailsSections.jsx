export function SchemeAbout({ scheme }) {
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">Scheme overview</p><h2>About This Scheme</h2></div><p className="details-body">{scheme.description || 'Refer to the linked official source for the latest scheme description.'}</p><dl className="about-list"><div><dt>Purpose</dt><dd>{scheme.purpose || 'Purpose information not stated on the linked page'}</dd></div><div><dt>Who it is intended to support</dt><dd>{scheme.targetGroup || 'Demo target group'}</dd></div><div><dt>General information</dt><dd>Use the linked official government source to confirm the latest details.</dd></div></dl></section>
}

export function SchemeEligibility({ scheme }) {
  const criteria = [['Age', scheme.ageGroup], ['Education', scheme.educationLevel], ['Income', scheme.incomeRange], ['State / domicile', scheme.states?.join(', ')], ['Target group', scheme.targetGroup], ['Other applicable requirements', scheme.eligibility?.join(' ')]]
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">Check eligibility</p><h2>Eligibility Criteria</h2></div><div className="criteria-list">{criteria.map(([label, value]) => <div key={label}><span>✓</span><div><strong>{label}</strong><p>{value || 'Not stated in the linked source'}</p><small>Confirm in official guidelines</small></div></div>)}</div><p className="details-note">Eligibility requirements can change. Always verify the latest information through the official source.</p></section>
}

export function SchemeBenefits({ scheme }) {
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">Scheme information</p><h2>Benefits</h2></div><div className="benefit-grid">{(scheme.benefits?.length ? scheme.benefits : ['Check the linked official source for benefit details']).map((benefit) => <div key={benefit}><span>✦</span><p>{benefit}</p></div>)}</div></section>
}

export function SchemeDocuments({ scheme }) {
  return <section className="details-section"><div className="details-section-heading"><p className="dashboard-kicker">General guidance</p><h2>Required Documents</h2></div><ul className="details-document-list">{(scheme.documents?.length ? scheme.documents : ['Check the official source for required documents']).map((document) => <li key={document}><span>□</span>{document}</li>)}</ul><p className="details-note">Required documents vary by scheme. Verify the official application instructions.</p></section>
}

export function SchemeApplicationSteps({ scheme }) {
  const steps = scheme.applicationSteps?.length ? scheme.applicationSteps : ['Check Eligibility', 'Read Official Scheme Information', 'Prepare Required Documents', 'Register/Login if required', 'Complete Application', 'Upload Documents if required', 'Review Details', 'Submit Application', 'Save Application Reference']
  return <section className="details-section application-steps"><div className="details-section-heading"><p className="dashboard-kicker">Application guidance</p><h2>How to Apply</h2></div><div className="steps-timeline">{steps.map((step, index) => <div key={step}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{step}</h3><p>Follow the instructions provided by the official source.</p></div></div>)}</div><p className="details-note">Application steps may vary depending on the scheme and official portal.</p></section>
}
