import  { useState } from 'react';

const IssueDetailModal = ({ issue, statusOptions, onSave, onClose, isUpdating, currentUser }) => {
  const [newStatus, setNewStatus] = useState(issue.status || 'ToDo');
  const hasChanged = newStatus !== (issue.status || 'ToDo');

  const priority = (issue.priority || 'low').toLowerCase();
  
  const assigneeName = issue.assigneeName || currentUser?.name || `User #${issue.assigneeId}`;
  const assigneeInitial = assigneeName.charAt(0).toUpperCase();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="issue-detail-modal" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Title */}
        <h2 className="detail-title">{issue.summary || issue.title}</h2>

        {/* Description */}
        <div className="detail-section">
          <label>Description</label>
          <p className="detail-description">
            {issue.description || 'No description provided.'}
          </p>
        </div>

        <div className="detail-unified-grid">
          
          {/* Row 1 */}
          <div className="detail-field">
            <label>Created</label>
            <span>
              {issue.createdOn || issue.createdAt
                ? new Date(issue.createdOn || issue.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : '—'}
            </span>
          </div>

          <div className="detail-field">
            <label>Priority</label>
            <span className="priority-badge">
              {priority}
            </span>
          </div>

          {/* Row 2 */}
          <div className="detail-field">
            <label>Assignee</label>
            <div className="detail-assignee">
              <div className="assignee-avatar-md">
                {currentUser?.profile ? (
                  <img src={currentUser.profile} alt="" />
                ) : (
                  <span>{assigneeInitial}</span>
                )}
              </div>
              <span>{assigneeName}</span>
            </div>
          </div>

          <div className="detail-field">
            <label>Status</label>
            <select
              className="status-dropdown"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            >
              {statusOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Row 3 - Type & Story Points */}
          {issue.type && (
            <div className="detail-field">
              <label>Type</label>
              <span className="type-badge">{issue.type}</span>
            </div>
          )}
          
          {issue.storyPoints && (
            <div className="detail-field">
              <label>Story Points</label>
              <span>🎯 {issue.storyPoints}</span>
            </div>
          )}
          
          {/* Row 4 - Sprint & Tags */}
          {issue.sprint && (
            <div className="detail-field">
              <label>Sprint</label>
              <span>{issue.sprint}</span>
            </div>
          )}
          
          {issue.tags && (
            <div className="detail-field">
              <label>Tags</label>
              <span className="tags">{issue.tags}</span>
            </div>
          )}

        </div>

        {/* Save & Cancel buttons */}
        <div className="detail-actions">
          <button
            className={`btn-save-status ${hasChanged && !isUpdating ? 'active' : 'disabled'}`}
            disabled={!hasChanged || isUpdating}
            onClick={() => onSave(issue.issueId, newStatus)}
          >
            {isUpdating ? '⏳ Saving...' : '💾 Save Updates'}
          </button>
          <button className="btn-cancel" onClick={onClose} disabled={isUpdating}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueDetailModal;
