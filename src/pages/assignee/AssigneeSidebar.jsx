const AssigneeSidebar = ({ user, issueCount, onLogout }) => {
  const initial = (user?.name?.[0] || user?.username?.[0] || 'U').toUpperCase();

  return (
    <aside className="assignee-sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <h2>
          Deloitte Tracker
        </h2>
      </div>

      {/* Profile */}
   <div className="assignee-profile">
  <div 
    className="profile-avatar"
    style={{
      background: user?.profile ? 'transparent' : 'linear-gradient(135deg, #667eea, #764ba2)',
      overflow: 'hidden',
    }}
  >
    {user?.profile ? (
      <img 
        src={user.profile} 
        alt={user.name || user.username}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        onError={(e) => {
          // Fallback to initial if image fails to load
          e.target.style.display = 'none';
          e.target.nextElementSibling.style.display = 'block';
        }}
      />
    ) : null}
    <span style={{ display: user?.profile ? 'none' : 'block' }}>
      {initial}
    </span>
  </div>
  <h3 className="profile-name">{user?.name || user?.username}</h3>
  <p className="profile-email">{user?.email}</p>
</div>


      {/* Stats */}
      <div className="assignee-stats">
        <div className="stat-card">
          <span className="stat-number">{issueCount}</span>
          <span className="stat-label">Issues Assigned</span>
        </div>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Logout */}
      <div className="sidebar-footer">
        <button className="btn-logout-sidebar" onClick={onLogout}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
};

export default AssigneeSidebar;
