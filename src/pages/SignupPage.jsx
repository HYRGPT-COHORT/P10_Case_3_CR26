import  { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupUser } from '../api/userApi';
import {
  validateEmail,
  validatePassword,
  validateRequired,
  validateUrl,
} from '../utils/validators';
import { ROLE_OPTIONS } from '../utils/constants';
import '../styles/auth.css';


const SignupPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    profile: '',
    role: '',
  });


  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    profile: '',
    role: '',
  });


  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    profile: false,
    role: false,
  });

  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);


  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return validateRequired(value, 'Name');
      case 'email':
        return validateEmail(value);
      case 'password':
        return validatePassword(value);
      case 'profile':
        return validateUrl(value);
      case 'role':
        return validateRequired(value, 'Role');
      default:
        return '';
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
    if (serverError) setServerError('');
  };


// Mark field as touched on blur and validate
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const isFormValid = () => {
    const hasValues =
      formData.name &&  
      formData.email &&
      formData.password &&
      formData.profile &&
      formData.role !== '';

    const hasNoErrors =
      !errors.name &&
      !errors.email &&
      !errors.password &&
      !errors.profile &&
      !errors.role;

    return hasValues && hasNoErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      password: true,
      profile: true,
      role: true,
    });

    if (!isFormValid()) return;
    setIsLoading(true);
    setServerError('');

    //API call
    try {
      await signupUser({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        profile: formData.profile,
        role: Number(formData.role),
      });
      //   On success, redirect to login page.
      navigate('/login', {
        state: { message: 'Account created successfully! Please login.' },
      });
    } catch (error) {
        // error.message from axios interceptor.
      setServerError(error.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  //CSS for signupPage 
  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>

      <div className="auth-container">
      <div className="auth-branding">
      <div className="brand-icon">
            <span className="icon-layers">
              <span className="layer layer-1">📋</span>
              <span className="layer layer-2">✓</span>
            </span>
          </div>
          <h1 className="brand-title">
            Issue Tracking System
            <span className="deloitte-dot"></span>
          </h1>
          <p className="brand-subtitle">Get started with your free account</p>
        </div>

        <div className="auth-card">
          
          <div className="card-header">
            <h2>Create Account</h2>
            <p>Join us and start managing your projects</p>
          </div>

          {serverError && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="auth-form">

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Ansh Chugh "
                  disabled={isLoading}
                  autoComplete="name"
                  className={touched.name && errors.name ? 'input-error' : ''}
                />
              </div>
              <div className="error-message">
                {touched.name && errors.name ? errors.name : ''}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  disabled={isLoading}
                  autoComplete="email"
                  className={touched.email && errors.email ? 'input-error' : ''}
                />
              </div>
              <div className="error-message">
                {touched.email && errors.email ? errors.email : ''}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="At least 6 characters"
                  disabled={isLoading}
                  autoComplete="new-password"
                  className={touched.password && errors.password ? 'input-error' : ''}
                />
              </div>
              <div className="error-message">
                {touched.password && errors.password ? errors.password : ''}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="profile">Profile Image URL</label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="profile"
                  name="profile"
                  value={formData.profile}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="https://example.com/photo.jpg"
                  disabled={isLoading}
                  className={touched.profile && errors.profile ? 'input-error' : ''}
                />
              </div>
              <div className="error-message">
                {touched.profile && errors.profile ? errors.profile : ''}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="role">Account Type</label>
              <div className="input-wrapper">
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isLoading}
                  className={`role-select ${touched.role && errors.role ? 'input-error' : ''}`}
                >
                  <option value="">-- Select Role --</option>
                  {ROLE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="error-message">
                {touched.role && errors.role ? errors.role : ''}
              </div>
            </div>

            <button
              type="submit"
              className="btn-submit"
              disabled={!isFormValid() || isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Creating account...
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>

          <div className="card-footer">
            <p> 
              Already have an account?{' '}
              <Link to="/login" className="link-primary">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        <div className="auth-footer">
          <p>© 2026 Issue Tracking System. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
