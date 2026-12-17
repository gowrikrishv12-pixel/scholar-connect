function OpportunityStatusBadge({ status, type = 'verification' }) {
  const getClassName = () => {
    const baseClass = `admin-status-badge admin-${type}-badge`

    if (type === 'verification') {
      if (status === 'Verified') return `${baseClass} verified`
      if (status === 'Rejected') return `${baseClass} rejected`
      return `${baseClass} pending`
    }

    if (type === 'published') {
      if (status === 'Published') return `${baseClass} published`
      if (status === 'Unpublished') return `${baseClass} unpublished`
      return `${baseClass} draft`
    }

    return baseClass
  }

  return <span className={getClassName()}>{status}</span>
}

export default OpportunityStatusBadge
