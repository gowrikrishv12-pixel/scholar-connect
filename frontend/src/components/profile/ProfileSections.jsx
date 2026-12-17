import { profileDocuments, profileOptions, preferenceOptions } from '../../data/demoData'
import FormField from '../auth/FormField'

function SelectField({ label, name, value, onChange, options, error, disabled, required = false }) {
  return <FormField label={label} name={name} error={error} required={required}><select id={name} name={name} value={value} onChange={onChange} disabled={disabled} required={required} aria-invalid={Boolean(error)}><option value="">Select an option</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select></FormField>
}

export function PersonalInfoSection({ form, update, errors, editing }) {
  return <ProfileSection title="Personal Information" eyebrow="About you"><div className="profile-form-grid"><FormField label="Full Name" name="fullName" value={form.fullName} onChange={update} disabled={!editing} required error={errors.fullName} /><FormField label="Email Address" name="email" type="email" value={form.email} onChange={update} disabled required error={errors.email} /><FormField label="Phone Number" name="phone" type="tel" value={form.phone} onChange={update} disabled={!editing} required error={errors.phone} /><FormField label="Date of Birth" name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={update} disabled={!editing} /></div><p className="field-note">Your email is read-only in this demo profile.</p></ProfileSection>
}

export function AcademicInfoSection({ form, update, errors, editing }) {
  return <ProfileSection title="Academic Information" eyebrow="Your studies"><div className="profile-form-grid"><FormField label="College" name="college" value={form.college} onChange={update} disabled={!editing} required error={errors.college} /><SelectField label="State" name="state" value={form.state} onChange={update} options={profileOptions.states} disabled={!editing} required error={errors.state} /><SelectField label="Course" name="course" value={form.course} onChange={update} options={profileOptions.courses} disabled={!editing} required error={errors.course} /><SelectField label="Branch / Department" name="branch" value={form.branch} onChange={update} options={profileOptions.branches} disabled={!editing} required error={errors.branch} /><SelectField label="Year of Study" name="year" value={form.year} onChange={update} options={profileOptions.years} disabled={!editing} required error={errors.year} /><FormField label="CGPA / Percentage" name="cgpa" value={form.cgpa} onChange={update} disabled={!editing} placeholder="Optional" /><SelectField label="Backlogs" name="backlogs" value={form.backlogs} onChange={update} options={['None', '1-2', '3 or more', 'Prefer not to say']} disabled={!editing} /></div></ProfileSection>
}

export function EligibilitySection({ form, update, editing }) {
  return <ProfileSection title="Eligibility Information" eyebrow="Optional details"><p className="section-helper">These fields are optional and help organize future opportunity preferences. Share only what you are comfortable sharing.</p><div className="profile-form-grid"><SelectField label="Annual Family Income Range" name="income" value={form.income} onChange={update} options={profileOptions.incomes} disabled={!editing} /><SelectField label="Category, where applicable" name="category" value={form.category} onChange={update} options={profileOptions.categories} disabled={!editing} /><SelectField label="Gender, where applicable" name="gender" value={form.gender} onChange={update} options={profileOptions.genders} disabled={!editing} /><SelectField label="Disability status, where applicable" name="disability" value={form.disability} onChange={update} options={profileOptions.disabilities} disabled={!editing} /><SelectField label="Domicile / State" name="domicile" value={form.domicile} onChange={update} options={profileOptions.states} disabled={!editing} /></div></ProfileSection>
}

export function ScholarshipPreferences({ form, togglePreference, editing }) {
  return <ProfileSection title="Scholarship Preferences" eyebrow="Shape your discovery"><p className="section-helper">Choose any opportunity types you would like to see more of.</p><div className="preference-list">{preferenceOptions.map((option) => <label className={`preference-option ${form.preferences.includes(option) ? 'selected' : ''}`} key={option}><input type="checkbox" checked={form.preferences.includes(option)} onChange={() => togglePreference(option)} disabled={!editing} />{option}</label>)}</div></ProfileSection>
}

export function DocumentChecklist() {
  return <ProfileSection title="Common Documents Checklist" eyebrow="General guidance"><p className="section-helper">A general checklist for planning ahead. No documents are collected or uploaded here.</p><ul className="document-list">{profileDocuments.map((document) => <li key={document}><span>✓</span>{document}</li>)}</ul><p className="field-note">Required documents vary by scholarship. Always verify the official scholarship requirements before submitting an application.</p></ProfileSection>
}

function ProfileSection({ title, eyebrow, children }) {
  return <section className="profile-section"><div className="profile-section-heading"><p className="dashboard-kicker">{eyebrow}</p><h2>{title}</h2></div>{children}</section>
}
