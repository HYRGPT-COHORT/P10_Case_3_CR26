import axiosInstance from './axiosInstance';

/*
 * Register a new user (Signup).
 * POST /api/users
 */
export const signupUser = (userData) => {
  return axiosInstance.post('/api/users', userData);
};

/*
 * Authenticate a user (Login).
 * POST /api/users/login
 */
export const loginUser = (credentials) => {
  return axiosInstance.post('/api/users/login', credentials);
};

/**
 * Get all users.
 * GET /api/users
 */ 
export const getAllUsers = () => {
  return axiosInstance.get('/api/users');
};

/**
 * Get a single user by ID.
 * GET /api/users/{userId}
 */
export const getUserById = (userId) => {
  return axiosInstance.get(`/api/users/${userId}`);
};

/**
 * Get issues assigned to a user (inter-service communication).
 * GET /api/users/{userId}/issues
 */
export const getIssuesByUserId = (userId) => {
  return axiosInstance.get(`/api/users/${userId}/issues`);
};
