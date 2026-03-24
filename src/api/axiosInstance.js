import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL, // http://localhost:8085
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, 
});

axiosInstance.interceptors.response.use(
  (response) => response, // Pass through successful responses
  (error) => {
    if (error.response) {
      const message =
        error.response.data?.message || // backend's ErrorResponse.message
        error.response.data ||           // Some endpoints return plain strings
        'Something went wrong';
      return Promise.reject(new Error(message));
    } else if (error.request) {
      // Request was sent but no response (server down, network issue)
      return Promise.reject(new Error('Server is not responding. Please check if backend is running.'));
    } else {
      return Promise.reject(new Error('An unexpected error occurred'));
    }
  }
);

export default axiosInstance;
