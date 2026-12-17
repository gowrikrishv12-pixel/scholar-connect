import { categories, collegeScholarships, features, schemes, stats, steps } from '../data/demoData'
import { Link } from 'react-router-dom'

export function StatsSection() {
  return <section className="stats-section" aria-label="Platform highlights">
    <div className="stats-grid">{stats.map(([value, label]) => <div className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
    <p className="demo-note">Demo statistics - will be connected to verified platform data later.</p>
  </section>
}

export function HowItWorks() {
  return <section className="content-section how-section" id="how-it-works">
    <SectionHeading eyebrow="A simple path forward" title="How ScholarConnect Works" />
    <div className="steps-grid">{steps.map(([number, title, text]) => <article className="step-card" key={number}><span className="step-number">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>
}

export function FeatureSection() {
  return <section className="content-section feature-section" id="scholarships">
    <SectionHeading eyebrow="Built around your questions" title="Everything You Need to Find the Right Opportunity" />
    <div className="feature-grid">{features.map(([icon, title, text]) => <article className="feature-card" key={title}><span className="feature-symbol" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p><a href="#final-cta">Explore <span aria-hidden="true">↗</span></a></article>)}</div>
  </section>
}

export function CategorySection() {
  return <section className="category-section" aria-labelledby="categories-title"><div className="content-section"><SectionHeading eyebrow="Find your direction" title="Explore Scholarship Opportunities" id="categories-title" /><div className="category-grid">{categories.map((category, index) => <a className="category-card" href="#scholarships" key={category}><span>0{index + 1}</span><strong>{category}</strong><b aria-hidden="true">↗</b></a>)}</div></div></section>
}

export function SchemesSection() {
  return <section className="content-section schemes-section" id="government-schemes"><SectionHeading eyebrow="Support beyond scholarships" title="Discover Government Schemes" /><div className="section-lead"><p>ScholarConnect will help students discover relevant government schemes and understand the support available to them.</p></div><div className="scheme-grid">{schemes.map(([name, category, text]) => <article className="scheme-card" key={name}><span className="demo-pill">Demo data</span><p>{category}</p><h3>{name}</h3><span className="card-line" /><p>{text}</p><a href="#verified">View details <span aria-hidden="true">↗</span></a></article>)}</div></section>
}

export function CollegeSection() {
  return <section className="college-section" id="college-scholarships"><div className="content-section"><SectionHeading eyebrow="Support close to home" title="Scholarships Available Through Your College" /><p className="college-lead">Some colleges provide scholarships or financial assistance specifically for their students. ScholarConnect will help students discover these opportunities.</p><div className="college-grid">{collegeScholarships.map(([college, title, eligible, deadline]) => <article className="college-card" key={college}><span className="demo-pill">Demo data</span><p className="college-name">{college}</p><h3>{title}</h3><dl><div><dt>Eligible students</dt><dd>{eligible}</dd></div><div><dt>Deadline</dt><dd>{deadline}</dd></div></dl><a href="#verified">View details <span aria-hidden="true">↗</span></a></article>)}</div><Link className="dashboard-primary college-cta" to="/college-scholarships">Explore College Scholarships <span aria-hidden="true">↗</span></Link></div></section>
}

function SectionHeading({ eyebrow, title, id }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2></div>
}
