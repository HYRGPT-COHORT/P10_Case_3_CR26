const Sidebar = ({ user, projectCount, issueCount, currentView, onNavigate, onLogout }) => {

  const navItems = [
    { key: 'dashboard', label: 'Dashboard', icon: '📊' },
    { key: 'create-project', label: 'Create Project', icon: '📁' },
    { key: 'create-issue', label: 'Create Issue', icon: '🐞' },
  ];

  
  // Grab first letter — tries name, then username, then fallback to 'U' for "User"
  const initial = (user?.name?.[0] || user?.username?.[0] || 'U').toUpperCase();

  return (
    <aside className="sidebar">
      {/* App Brand */}
      <div className="sidebar-brand">
        <h2>Deloitte Tracker</h2>
      </div>

      {/* Profile Section */}
<div className="sidebar-profile" style={{
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
}}>
  <div
    style={{
      width: '56px',
      height: '56px',
      minWidth: '56px',
      minHeight: '56px',
      borderRadius: '50%',
      background: user?.profile ? 'transparent' : 'linear-gradient(135deg, #667eea, #764ba2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
      overflow: 'hidden',
    }}
  >
    {user?.profile ? (
      <img 
        src={user.profile} 
        alt={user.name}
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
    <span
      style={{
        color: '#ffffff',
        fontSize: '24px',
        fontWeight: 700,
        lineHeight: '56px',
        textAlign: 'center',
        display: user?.profile ? 'none' : 'block',
      }}
    >
      {initial}
    </span>
  </div>

  <h3 className="profile-name">{user?.name}</h3>
  <p className="profile-email">{user?.email}</p>
</div>


      {/* Stats */}
      <div className="sidebar-stats">
        <div className="stat-item">
          <span className="stat-number">{projectCount}</span>
          <span className="stat-label">Projects</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{issueCount}</span>
          <span className="stat-label">Issues</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-item ${currentView === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="sidebar-footer">
        <button className="btn-logout-sidebar" onClick={onLogout}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
