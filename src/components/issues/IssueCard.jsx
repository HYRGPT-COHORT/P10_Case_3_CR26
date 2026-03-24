const IssueCard = ({ issue, onEdit }) => {

  /** Priority color mapping */
  const getPriorityClass = (priority) => {
    switch (priority?.toUpperCase()) {
      case 'HIGH': return 'priority-high';
      case 'MEDIUM': return 'priority-medium';
      case 'LOW': return 'priority-low';
      default: return '';
    }
  };

  /** Type icon mapping */
  const getTypeIcon = (type) => {
    switch (type?.toUpperCase()) {
      case 'BUG': return '🐛';
      case 'TASK': return '✅';
      case 'STORY': return '📖';
      default: return '📋';
    }
  };

  return (
    <div className="issue-card" onClick={() => onEdit && onEdit(issue)}>
      <div className="issue-card-top">
        <span className="issue-type-badge">
          {getTypeIcon(issue.type)} {issue.type}
        </span>
        <span className="issue-id">#{issue.issueId}</span>
      </div>

      <h4 className="issue-card-title">{issue.summary}</h4>

      {issue.description && (
        <p className="issue-card-desc">
          {issue.description.length > 80
            ? issue.description.substring(0, 80) + '...'
            : issue.description}
        </p>
      )}

      <div className="issue-card-bottom">
        <span className={`priority-badge ${getPriorityClass(issue.priority)}`}>
          {issue.priority}
        </span>
        {issue.storyPoints != null && (
          <span className="story-points-badge">
            🎯 {issue.storyPoints} pts
          </span>
        )}
      </div>

      {issue.assigneeId != null && (
        <div className="issue-card-assignee">
          <span className="assignee-avatar-small">
            {String(issue.assigneeId).charAt(0)}
          </span>
          <span className="assignee-name-small">User #{issue.assigneeId}</span>
        </div>
      )}
    </div>
  );
};

export default IssueCard;
