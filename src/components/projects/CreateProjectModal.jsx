import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { createProject } from '../../api/projectApi';
import '../../styles/CreateProjectModal.css';

const CreateProjectModal = ({ isOpen, onClose, onProjectCreated }) => {
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    projectName: '',
    startDate: '',
    endDate: '',
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.projectName.trim()) {
      newErrors.projectName = 'Project name is required';
    }
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    if (formData.startDate && formData.endDate && formData.endDate < formData.startDate) {
      newErrors.endDate = 'End date must be on or after start date';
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
      const payload = {
        projectName: formData.projectName.trim(),
        projectOwner: user.userId,
        startDate: formData.startDate,
        endDate: formData.endDate,
      };

      await createProject(payload);

      setFormData({ projectName: '', startDate: '', endDate: '' });
      setErrors({});
      onProjectCreated();
      onClose();
    } catch (err) {
      const message = err.response?.data || 'Failed to create project. Please try again.';
      setApiError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({ projectName: '', startDate: '', endDate: '' });
    setErrors({});
    setApiError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="cpm-overlay" onClick={handleClose}>
      <div className="cpm-container" onClick={(e) => e.stopPropagation()}>
        <div className="cpm-header">
          <h2>Create New Project</h2>
          <button className="cpm-close-btn" onClick={handleClose}>&times;</button>
        </div>

        {apiError && <div className="cpm-error-banner">{apiError}</div>}

        <form onSubmit={handleSubmit} className="cpm-form">
          <div className="cpm-form-group">
            <label htmlFor="projectName">Project Name <span className="cpm-required">*</span></label>
            <input
              type="text"
              id="projectName"
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              placeholder="e.g. Sprint Board v2"
              maxLength={255}
            />
            {errors.projectName && <span className="cpm-field-error">{errors.projectName}</span>}
          </div>

          <div className="cpm-form-row">
            <div className="cpm-form-group">
              <label htmlFor="startDate">Start Date <span className="cpm-required">*</span></label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
              />
              {errors.startDate && <span className="cpm-field-error">{errors.startDate}</span>}
            </div>

            <div className="cpm-form-group">
              <label htmlFor="endDate">End Date <span className="cpm-required">*</span></label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                min={formData.startDate || undefined}
              />
              {errors.endDate && <span className="cpm-field-error">{errors.endDate}</span>}
            </div>
          </div>

          <div className="cpm-form-group">
            <label>Owner</label>
            <input
              type="text"
              value={user?.name || `User #${user?.userId}`}
              disabled
              className="cpm-input-disabled"
            />
            <span className="cpm-field-hint">Auto-assigned to you</span>
          </div>

          <div className="cpm-actions">
            <button type="button" className="cpm-btn-cancel" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="cpm-btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;
