import IssueCard from './IssueCard';
import { STATUS_COLUMNS } from '../../utils/constants';

const KanbanBoard = ({ issues, onEditIssue }) => {

  // Group issues by status
  const getIssuesByStatus = (statusKey) => {
    return issues.filter((issue) => issue.status === statusKey);
  };

  const getColumnColor = (key) => {
    switch (key) {
      case 'ToDo': return '#6c757d';
      case 'Development': return '#4a90d9';
      case 'Testing': return '#f39c12';
      case 'Completed': return '#27ae60';
      default: return '#6c757d';
    }
  };

  return (
    <div className="kanban-board">
      {STATUS_COLUMNS.map((column) => {
        const columnIssues = getIssuesByStatus(column.key);
        return (
          <div className="kanban-column" key={column.key}>
            {/* Column Header */}
            <div
              className="kanban-column-header"
              style={{ borderTopColor: getColumnColor(column.key) }}
            >
              <h3 className="column-title">{column.label}</h3>
              <span className="column-count">{columnIssues.length}</span>
            </div>

            {/* Column Body — issue cards */}
            <div className="kanban-column-body">
              {columnIssues.length === 0 ? (
                <div className="kanban-empty">
                  <p>No issues</p>
                </div>
              ) : (
                columnIssues.map((issue) => (
                  <IssueCard
                    key={issue.issueId}
                    issue={issue}
                    onEdit={onEditIssue}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
