function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="ScholarConnect home">
        <span className="brand-mark" aria-hidden="true">SC</span>
        <span>Scholar<span>Connect</span></span>
      </a>

      <nav className="main-nav" aria-label="Main navigation">
        <a className="active" href="#top">Home</a>
        <a href="/scholarships">Scholarships</a>
        <a href="/schemes">Government Schemes</a>
        <a href="/college-scholarships">College Scholarships</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#about">About</a>
      </nav>

      <div className="header-actions">
        <button className="language-button" type="button" aria-label="Change language">EN <span aria-hidden="true">⌄</span></button>
        <a className="text-button" href="/login">Login</a>
        <a className="small-button" href="/register">Register <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  )
}

export default SiteHeader
