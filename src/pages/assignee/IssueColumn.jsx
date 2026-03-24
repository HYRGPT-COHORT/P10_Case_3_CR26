const statusMeta = {
  'ToDo':        { color: '#6c757d', icon: '📋' },
  'Development': { color: '#4a90d9', icon: '💻' },
  'Testing':     { color: '#f39c12', icon: '🧪' },
  'Completed':   { color: '#86BC25', icon: '✅' },
};


const IssueColumn = ({ title, issues, onCardClick }) => {
  const meta = statusMeta[title] || statusMeta['ToDo'];

  return (
    <div className="kanban-column">
      {/* Column Header */}
      <div className="column-header" style={{ borderTopColor: meta.color }}>
        <span className="column-icon">{meta.icon}</span>
        <h3 className="column-title">{title}</h3>
        <span className="column-count">{issues.length}</span>
      </div>

      {/* Cards */}
      <div className="column-body">
        {issues.length === 0 ? (
          <p className="column-empty">No issues</p>
        ) : (
          issues.map((issue) => {
            const priority = (issue.priority || 'low').toLowerCase();
            const assigneeName = issue.assigneeName || `User #${issue.assigneeId}`;
            const assigneeInitial = assigneeName.charAt(0).toUpperCase();

            return (
              <div
                key={issue.issueId}
                className={`kanban-card kanban-card-priority-${priority}`}
                onClick={() => onCardClick(issue)}
              >
                {/* Title */}
                <h4 className="card-title">{issue.summary || issue.title}</h4>

                {/* Description snippet */}
                {issue.description && (
                  <p className="card-desc">
                    {(issue.description || '').slice(0, 80)}
                    {(issue.description || '').length > 80 ? '…' : ''}
                  </p>
                )}

                {/* Meta row */}
                <div className="card-meta">
                  {/* Priority badge - no color styling */}
                  <span className="priority-badge">
                    {priority}
                  </span>

                  {/* Date */}
                  <span className="card-date">
                    {issue.createdOn || issue.createdAt
                      ? new Date(issue.createdOn || issue.createdAt).toLocaleDateString()
                      : '—'}
                  </span>
                </div>

                {/* Assignee row */}
                <div className="card-assignee">
                  <div className="assignee-avatar-sm">
                    {issue.assigneePhoto ? (
                      <img src={issue.assigneePhoto} alt="" />
                    ) : (
                      <span>{assigneeInitial}</span>
                    )}
                  </div>
                  <span className="assignee-name-sm">{assigneeName}</span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default IssueColumn;
