import  { useState, useEffect } from 'react';
import { updateIssue } from '../../api/issueApi';
import { PRIORITY_OPTIONS, TYPE_OPTIONS, STATUS_COLUMNS } from '../../utils/constants';
import '../../styles/EditIssueModal.css';

const EditIssueModal = ({ isOpen, onClose, issue, onIssueUpdated }) => {

  const [formData, setFormData] = useState({
    summary: '',
    description: '',
    type: '',
    priority: '',
    status: '',
    assigneeId: '',
    storyPoints: '',
    sprint: '',
    tags: '',
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill form when issue changes
  useEffect(() => {
    if (issue) {
      setFormData({
        summary: issue.summary || '',
        description: issue.description || '',
        type: issue.type || '',
        priority: issue.priority || '',
        status: issue.status || '',
        assigneeId: issue.assigneeId != null ? String(issue.assigneeId) : '',
        storyPoints: issue.storyPoints != null ? String(issue.storyPoints) : '',
        sprint: issue.sprint || '',
        tags: issue.tags || '',
      });
      setErrors({});
      setApiError('');
    }
  }, [issue]);

  const validate = () => {
    const newErrors = {};
    if (!formData.summary.trim()) newErrors.summary = 'Summary is required';
    if (!formData.type) newErrors.type = 'Type is required';
    if (!formData.priority) newErrors.priority = 'Priority is required';
    if (!formData.status) newErrors.status = 'Status is required';
    if (!formData.assigneeId) {
      newErrors.assigneeId = 'Assignee ID is required';
    } else if (isNaN(Number(formData.assigneeId))) {
      newErrors.assigneeId = 'Assignee ID must be a number';
    }
    if (formData.storyPoints && isNaN(Number(formData.storyPoints))) {
      newErrors.storyPoints = 'Story points must be a number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setApiError('');

    try {
      const today = new Date().toISOString().split('T')[0];

      const payload = {
        summary: formData.summary.trim(),
        description: formData.description.trim(),
        type: formData.type,
        priority: formData.priority,
        status: formData.status,
        assigneeId: Number(formData.assigneeId),
        projectId: issue.projectId,
        createdBy: issue.createdBy,
        createdOn: issue.createdOn,
        lastUpdatedOn: today,
        storyPoints: formData.storyPoints ? Number(formData.storyPoints) : null,
        sprint: formData.sprint.trim() || null,
        tags: formData.tags.trim() || null,
      };

      await updateIssue(issue.issueId, payload);
      onIssueUpdated();
      onClose();
    } catch (err) {
      const message = err.response?.data || 'Failed to update issue. Please try again.';
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setErrors({});
    setApiError('');
    onClose();
  };

  if (!isOpen || !issue) return null;

  return (
    <div className="eim-overlay" onClick={handleClose}>
      <div className="eim-container" onClick={(e) => e.stopPropagation()}>
        <div className="eim-header">
          <h2>Edit Issue #{issue.issueId}</h2>
          <button className="eim-close-btn" onClick={handleClose}>&times;</button>
        </div>

        {apiError && <div className="eim-error-banner">{apiError}</div>}

        <form onSubmit={handleSubmit} className="eim-form">
          {/* Summary */}
          <div className="eim-form-group">
            <label htmlFor="eim-summary">Summary <span className="eim-required">*</span></label>
            <input
              type="text"
              id="eim-summary"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="e.g. Fix login redirect bug"
              maxLength={255}
            />
            {errors.summary && <span className="eim-field-error">{errors.summary}</span>}
          </div>

          {/* Description */}
          <div className="eim-form-group">
            <label htmlFor="eim-description">Description</label>
            <textarea
              id="eim-description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue in detail..."
              rows={3}
              maxLength={2000}
            />
          </div>

          {/* Type + Priority */}
          <div className="eim-form-row">
            <div className="eim-form-group">
              <label htmlFor="eim-type">Type <span className="eim-required">*</span></label>
              <select id="eim-type" name="type" value={formData.type} onChange={handleChange}>
                <option value="">Select type</option>
                {TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              {errors.type && <span className="eim-field-error">{errors.type}</span>}
            </div>
            <div className="eim-form-group">
              <label htmlFor="eim-priority">Priority <span className="eim-required">*</span></label>
              <select id="eim-priority" name="priority" value={formData.priority} onChange={handleChange}>
                <option value="">Select priority</option>
                {PRIORITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              {errors.priority && <span className="eim-field-error">{errors.priority}</span>}
            </div>
          </div>

          {/* Status + Assignee */}
          <div className="eim-form-row">
            <div className="eim-form-group">
              <label htmlFor="eim-status">Status <span className="eim-required">*</span></label>
              <select id="eim-status" name="status" value={formData.status} onChange={handleChange}>
                {STATUS_COLUMNS.map((col) => (
                  <option key={col.key} value={col.key}>{col.label}</option>
                ))}
              </select>
              {errors.status && <span className="eim-field-error">{errors.status}</span>}
            </div>
            <div className="eim-form-group">
              <label htmlFor="eim-assigneeId">Assignee ID <span className="eim-required">*</span></label>
              <input
                type="number"
                id="eim-assigneeId"
                name="assigneeId"
                value={formData.assigneeId}
                onChange={handleChange}
                placeholder="e.g. 102"
              />
              {errors.assigneeId && <span className="eim-field-error">{errors.assigneeId}</span>}
            </div>
          </div>

          {/* Story Points + Sprint */}
          <div className="eim-form-row">
            <div className="eim-form-group">
              <label htmlFor="eim-storyPoints">Story Points</label>
              <input
                type="number"
                id="eim-storyPoints"
                name="storyPoints"
                value={formData.storyPoints}
                onChange={handleChange}
                placeholder="e.g. 5"
                min={0}
              />
              {errors.storyPoints && <span className="eim-field-error">{errors.storyPoints}</span>}
            </div>
            <div className="eim-form-group">
              <label htmlFor="eim-sprint">Sprint</label>
              <input
                type="text"
                id="eim-sprint"
                name="sprint"
                value={formData.sprint}
                onChange={handleChange}
                placeholder="e.g. Sprint 3"
                maxLength={255}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="eim-form-group">
            <label htmlFor="eim-tags">Tags</label>
            <input
              type="text"
              id="eim-tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g. frontend, urgent"
              maxLength={255}
            />
            <span className="eim-field-hint">Comma-separated values</span>
          </div>

          {/* Meta info (read-only) */}
          <div className="eim-form-row">
            <div className="eim-form-group">
              <label>Created By</label>
              <input type="text" value={`User #${issue.createdBy}`} disabled className="eim-input-disabled" />
            </div>
            <div className="eim-form-group">
              <label>Created On</label>
              <input type="text" value={issue.createdOn || 'N/A'} disabled className="eim-input-disabled" />
            </div>
          </div>

          {/* Actions */}
          <div className="eim-actions">
            <button type="button" className="eim-btn-cancel" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="eim-btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditIssueModal;
