import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { createIssue } from '../../api/issueApi';
import { STATUS, PRIORITY_OPTIONS, TYPE_OPTIONS, STATUS_COLUMNS } from '../../utils/constants';
import '../../styles/CreateIssueModal.css';

const CreateIssueModal = ({ isOpen, onClose, projectId, onIssueCreated }) => {
  const { user } = useContext(AuthContext);

  const initialFormState = {
    summary: '',
    description: '',
    type: '',
    priority: '',
    status: STATUS.TODO,
    assigneeId: '',
    storyPoints: '',
    sprint: '',
    tags: '',
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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
        projectId: projectId,
        createdBy: user.userId,
        createdOn: today,
        lastUpdatedOn: today,
        storyPoints: formData.storyPoints ? Number(formData.storyPoints) : null,
        sprint: formData.sprint.trim() || null,
        tags: formData.tags.trim() || null,
      };

      await createIssue(payload);
      setFormData(initialFormState);
      setErrors({});
      onIssueCreated();
      onClose();
    } catch (err) {
      const message = err.response?.data || 'Failed to create issue. Please try again.';
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData(initialFormState);
    setErrors({});
    setApiError('');
    onClose();
  };

  if (!isOpen) return null;
  return (
    <div className="cim-overlay" onClick={handleClose}>
      <div className="cim-container" onClick={(e) => e.stopPropagation()}>
        <div className="cim-header">
          <h2>Create New Issue</h2>
          <button className="cim-close-btn" onClick={handleClose}>&times;</button>
        </div>

        {apiError && <div className="cim-error-banner">{apiError}</div>}

        <form onSubmit={handleSubmit} className="cim-form">
          {/* Summary */}
          <div className="cim-form-group">
            <label htmlFor="summary">Summary <span className="cim-required">*</span></label>
            <input
              type="text"
              id="summary"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="e.g. Fix login redirect bug"
              maxLength={255}
            />
            {errors.summary && <span className="cim-field-error">{errors.summary}</span>}
          </div>

          {/* Description */}
          <div className="cim-form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue in detail..."
              rows={3}
              maxLength={2000}
            />
          </div>

          {/* Type + Priority */}
          <div className="cim-form-row">
            <div className="cim-form-group">
              <label htmlFor="type">Type <span className="cim-required">*</span></label>
              <select id="type" name="type" value={formData.type} onChange={handleChange}>
                <option value="">Select type</option>
                {TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              {errors.type && <span className="cim-field-error">{errors.type}</span>}
            </div>
            <div className="cim-form-group">
              <label htmlFor="priority">Priority <span className="cim-required">*</span></label>
              <select id="priority" name="priority" value={formData.priority} onChange={handleChange}>
                <option value="">Select priority</option>
                {PRIORITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              {errors.priority && <span className="cim-field-error">{errors.priority}</span>}
            </div>
          </div>

          {/* Status + Assignee */}
          <div className="cim-form-row">
            <div className="cim-form-group">
              <label htmlFor="status">Status <span className="cim-required">*</span></label>
              <select id="status" name="status" value={formData.status} onChange={handleChange}>
                {STATUS_COLUMNS.map((col) => (
                  <option key={col.key} value={col.key}>{col.label}</option>
                ))}
              </select>
              {errors.status && <span className="cim-field-error">{errors.status}</span>}
            </div>
            <div className="cim-form-group">
              <label htmlFor="assigneeId">Assignee ID <span className="cim-required">*</span></label>
              <input
                type="number"
                id="assigneeId"
                name="assigneeId"
                value={formData.assigneeId}
                onChange={handleChange}
                placeholder="e.g. 102"
              />
              {errors.assigneeId && <span className="cim-field-error">{errors.assigneeId}</span>}
            </div>
          </div>

          {/* Story Points + Sprint */}
          <div className="cim-form-row">
            <div className="cim-form-group">
              <label htmlFor="storyPoints">Story Points</label>
              <input
                type="number"
                id="storyPoints"
                name="storyPoints"
                value={formData.storyPoints}
                onChange={handleChange}
                placeholder="e.g. 5"
                min={0}
              />
              {errors.storyPoints && <span className="cim-field-error">{errors.storyPoints}</span>}
            </div>
            <div className="cim-form-group">
              <label htmlFor="sprint">Sprint</label>
              <input
                type="text"
                id="sprint"
                name="sprint"
                value={formData.sprint}
                onChange={handleChange}
                placeholder="e.g. Sprint 3"
                maxLength={255}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="cim-form-group">
            <label htmlFor="tags">Tags</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g. frontend, urgent"
              maxLength={255}
            />
            <span className="cim-field-hint">Comma-separated values</span>
          </div>

          {/* Created By (read-only) */}
          <div className="cim-form-group">
            <label>Created By</label>
            <input
              type="text"
              value={user?.name || `User #${user?.userId}`}
              disabled
              className="cim-input-disabled"
            />
            <span className="cim-field-hint">Auto-assigned to you</span>
          </div>

          {/* Actions */}
          <div className="cim-actions">
            <button type="button" className="cim-btn-cancel" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="cim-btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Issue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateIssueModal;
