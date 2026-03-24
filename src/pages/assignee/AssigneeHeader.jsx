const AssigneeHeader = ({ searchText, onSearchChange }) => {
  return (
    <header className="assignee-header">
      {/* Search Bar — Left */}
      <div className="header-search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search issues"
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchText && (
          <button
            className="search-clear"
            onClick={() => onSearchChange('')}
          >
            ✕
          </button>
        )}
      </div>

      {/* App Name — Right */}
      <div className="header-brand">
        <h1>
          Deloitte Tracker
        </h1>
      </div>
    </header>
  );
};

export default AssigneeHeader;
