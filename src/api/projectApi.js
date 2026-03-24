import axiosInstance from './axiosInstance';

/**
 * Get all projects.
 * GET /api/projects
 */
export const getAllProjects = () => {
  return axiosInstance.get('/api/projects');
};

/**
 * Get a single project by ID.
 * GET /api/projects/{projectId}
 */
export const getProjectById = (projectId) => {
  return axiosInstance.get(`/api/projects/${projectId}`);
};

/**
 * Create a new project.
 * POST /api/projects
 */
export const createProject = (projectData) => {
  return axiosInstance.post('/api/projects', projectData);
};

/**
 * Update an existing project.
 * PUT /api/projects/{projectId}
 */
export const updateProject = (projectId, projectData) => {
  return axiosInstance.put(`/api/projects/${projectId}`, projectData);
};

/**
 * Delete a project.
 * DELETE /api/projects/{projectId}
 */
export const deleteProject = (projectId) => {
  return axiosInstance.delete(`/api/projects/${projectId}`);
};

/**
 * Get projects owned by a specific user.
 * GET /api/projects/owner/{ownerId}
 */
export const getProjectsByOwner = (ownerId) => {
  return axiosInstance.get(`/api/projects/owner/${ownerId}`);
};

/**
 * Get issues within a specific project (inter-service communication).
 * GET /api/projects/{projectId}/issues
 */
export const getIssuesByProjectId = (projectId) => {
  return axiosInstance.get(`/api/projects/${projectId}/issues`);
};
