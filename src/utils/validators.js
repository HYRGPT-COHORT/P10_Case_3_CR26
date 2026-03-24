export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return 'Email is required';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  return '';
};


export const validatePassword = (password) => {
  if (!password || password.trim() === '') {
    return 'Password is required';
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters';
  }
  return '';
};


export const validateRequired = (value, fieldName) => {
  if (value === null || value === undefined || String(value).trim() === '') {
    return `${fieldName} is required`;
  }
  return '';
};


export const validateUrl = (url) => {
  if (!url || url.trim() === '') {
    return 'Profile image URL is required';
  }
  try {
    new URL(url);
    return '';
  } catch {
    return 'Please enter a valid URL';
  }
};


export const validateProjectName = (name) => {
  if (!name || name.trim() === '') {
    return 'Project name is required';
  }
  if (name.length > 150) {
    return 'Project name cannot exceed 150 characters';
  }

  const nameRegex = /^[a-zA-Z0-9\s\-/|.]+$/;
  if (!nameRegex.test(name)) {
    return 'Only - / | . special characters are allowed';
  }
  return '';
};



export const validatePrimeNumber = (value) => {
  if (!value && value !== 0) {
    return 'Story points are required';
  }
  const num = Number(value);
  if (!Number.isInteger(num) || num < 2) {
    return 'Story points must be a prime number';
  }
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return 'Story points must be a prime number (e.g., 2, 3, 5, 7, 11, 13)';
    }
  }
  return '';
};


export const validateDateRange = (startDate, endDate) => {
  if (!startDate) return 'Start date is required';
  if (!endDate) return 'End date is required';
  if (new Date(endDate) < new Date(startDate)) {
    return 'End date cannot be before start date';
  }
  return '';
};
