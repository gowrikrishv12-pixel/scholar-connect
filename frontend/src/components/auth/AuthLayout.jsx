import { Link } from 'react-router-dom'

function AuthLayout({ eyebrow, title, description, children }) {
  return <main className="auth-page"><section className="auth-intro"><Link className="auth-brand" to="/"><span className="brand-mark" aria-hidden="true">SC</span><span>Scholar<span>Connect</span></span></Link><div className="auth-intro-copy"><p className="eyebrow">{eyebrow}</p><h1>Opportunity<br /><em>starts here.</em></h1><p>One thoughtful place to discover support for the journey ahead.</p><div className="auth-benefits"><span>✓</span><p>Profile-led opportunity discovery</p><span>✓</span><p>Clear eligibility and application guidance</p><span>✓</span><p>Designed with students in mind</p></div></div><span className="auth-demo-label">Frontend demo · no account data is stored</span></section><section className="auth-panel"><div className="auth-form-wrap"><Link className="mobile-auth-brand" to="/"><span className="brand-mark" aria-hidden="true">SC</span> Scholar<span>Connect</span></Link><p className="auth-form-eyebrow">{eyebrow}</p><h2>{title}</h2><p className="auth-description">{description}</p>{children}</div></section></main>
}

export default AuthLayout
