const ProjectCard = ({ project, onEdit, onDelete, onClick }) => {
  // Format date from backend (could be timestamp or ISO string)
  const formatDate = (dateValue) => {
    if (!dateValue) return 'N/A';
    const date = new Date(dateValue);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Check if project is overdue 
  const isOverdue = () => {
    if (!project.endDate) return false;
    return new Date(project.endDate) < new Date();
  };

  return (
    <div className="project-card" onClick={() => onClick && onClick(project)}>
      <div className="project-card-header">
        <h3 className="project-card-title">{project.projectName}</h3>
        <span className="project-card-id">#{project.id}</span>
      </div>

      <div className="project-card-dates">
        <div className="date-item">
          <span className="date-label">Start</span>
          <span className="date-value">{formatDate(project.startDate)}</span>
        </div>
        <div className="date-divider">→</div>
        <div className="date-item">
          <span className="date-label">End</span>
          <span className={`date-value ${isOverdue() ? 'overdue' : ''}`}>
            {formatDate(project.endDate)}
          </span>
        </div>
      </div>

      {isOverdue() && <span className="overdue-badge">Overdue</span>}

      <div className="project-card-actions">
        <button
          className="btn-edit"
          onClick={(e) => {
            e.stopPropagation(); // prevent card click
            onEdit(project);
          }}
        >
          ✏️ Edit
        </button>
        <button
          className="btn-delete"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(project);
          }}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
