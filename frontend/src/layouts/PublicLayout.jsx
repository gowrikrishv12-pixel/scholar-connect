import SiteHeader from '../components/SiteHeader'

function PublicLayout({ children }) {
  return (
    <div className="app-shell" id="top">
      <SiteHeader />
      <main>{children}</main>
      <footer className="site-footer" id="about">
        <div className="footer-brand"><a className="brand" href="#top" aria-label="ScholarConnect home"><span className="brand-mark" aria-hidden="true">SC</span><span>Scholar<span>Connect</span></span></a><p>Helping students find support for what comes next.</p></div>
        <div className="footer-links"><strong>Quick links</strong><a href="/scholarships">Scholarships</a><a href="/schemes">Government Schemes</a><a href="/college-scholarships">College Scholarships</a><a href="#how-it-works">How It Works</a></div>
        <div className="footer-links"><strong>More</strong><a href="#about">About</a><a href="#contact">Contact</a><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div>
        <span className="demo-label">Frontend demo · 2026</span>
      </footer>
    </div>
  )
}

export default PublicLayout
