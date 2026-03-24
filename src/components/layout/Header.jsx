import '../../styles/header.css';

const Header = ({
  projects,
  selectedProjectId,
  onProjectChange,
  onCreateProject,
  onCreateIssue,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="header-search-wrapper">
          <span className="header-search-icon">🔍</span>
          <input
            type="text"
            className="header-search-input"
            placeholder="Search issues by summary or description..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button
              className="header-search-clear"
              onClick={() => onSearchChange('')}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="header-right">
        {projects && projects.length > 0 && (
          <select
            className="header-project-select"
            value={selectedProjectId || ''}
            onChange={(e) => onProjectChange(Number(e.target.value))}
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.projectName}
              </option>
            ))}
          </select>
        )}

        <button className="btn-header-action" onClick={onCreateProject}>
          + Project
        </button>
        <button className="btn-header-action btn-primary" onClick={onCreateIssue}>
          + Issue
        </button>
      </div>
    </header>
  );
};

export default Header;
