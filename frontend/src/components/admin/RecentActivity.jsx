import { adminActivity } from '../../utils/adminData'

function RecentActivity() {
  const activities = adminActivity.getRecent(8)

  const getTimeAgo = (timestamp) => {
    const now = new Date()
    const then = new Date(timestamp)
    const diff = now - then

    if (diff < 60000) return 'Just now'
    if (diff < 3600000) return Math.floor(diff / 60000) + 'm ago'
    if (diff < 86400000) return Math.floor(diff / 3600000) + 'h ago'
    if (diff < 604800000) return Math.floor(diff / 86400000) + 'd ago'
    return then.toLocaleDateString()
  }

  const getActionLabel = (action) => {
    const labels = {
      create: 'Created',
      update: 'Updated',
      delete: 'Deleted',
      verify: 'Verified',
      publish: 'Published',
    }
    return labels[action] || action
  }

  const getEntityLabel = (entityType) => {
    const labels = {
      opportunity: 'Opportunity',
      college: 'College',
    }
    return labels[entityType] || entityType
  }

  return (
    <div className="admin-recent-activity">
      <h2>Recent Activity</h2>
      {activities.length === 0 ? (
        <div className="admin-empty-activity">
          <p>No activities yet</p>
        </div>
      ) : (
        <div className="admin-activity-list">
          {activities.map((activity) => (
            <div key={activity.id} className="admin-activity-item">
              <div className="admin-activity-content">
                <p className="admin-activity-action">
                  <strong>{getActionLabel(activity.action)}</strong> {getEntityLabel(activity.entityType)}
                </p>
                <p className="admin-activity-name">{activity.entityName}</p>
              </div>
              <div className="admin-activity-time">{getTimeAgo(activity.timestamp)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RecentActivity
