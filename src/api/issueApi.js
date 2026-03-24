import axiosInstance from './axiosInstance';

/*
 * Get all issues.
 * GET /api/issues
 */
export const getAllIssues = () => {
  return axiosInstance.get('/api/issues');
};

/*
 * Get a single issue by ID.
 * GET /api/issues/{id}
 */
export const getIssueById = (issueId) => {
  return axiosInstance.get(`/api/issues/${issueId}`);
};

/**
 * Create a new issue.
 * POST /api/issues
 */
export const createIssue = (issueData) => {
  return axiosInstance.post('/api/issues', issueData);
};

/**
 * Update an existing issue.
 * PUT /api/issues/{id}
 */
export const updateIssue = (issueId, issueData) => {
  return axiosInstance.put(`/api/issues/${issueId}`, issueData);
};

/**
 * Get issues by project ID.
 * GET /api/issues/project/{projectId}
 */
export const getIssuesByProject = (projectId) => {
  return axiosInstance.get(`/api/issues/project/${projectId}`);
};

/**
 * Get issues created by a specific owner.
 * GET /api/issues/owner/{ownerId}
 */
export const getIssuesByOwner = (ownerId) => {
  return axiosInstance.get(`/api/issues/owner/${ownerId}`);
};

/**
 * Get issues assigned to a specific assignee.
 * GET /api/issues/assignee/{assigneeId}
 */
export const getIssuesByAssignee = (assigneeId) => {
  return axiosInstance.get(`/api/issues/assignee/${assigneeId}`);
};
