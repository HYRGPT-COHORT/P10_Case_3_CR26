import { useState } from 'react';
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { loginUser } from '../api/userApi';
import { validateEmail, validatePassword } from '../utils/validators';
import '../styles/auth.css';

const LoginPage = () => {

  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
    role: '',
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
    role: false,
  });
 
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case 'email':
        return validateEmail(value);
      case 'password':
        return validatePassword(value);
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const error = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    if (serverError) {
      setServerError('');
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    const error = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const isFormValid = () => {
    const hasValues = formData.email && formData.password;
    const hasNoErrors = !errors.email && !errors.password && !errors.role;
    return hasValues && hasNoErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* Mark all fields as touched to reveal any errors */
    setTouched({ email: true, password: true, role: true });

    if (!isFormValid()) {
      return;
    }

    setIsLoading(true);
    setServerError('');

    //API call
    try {
      const response = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      const userData = response.data;

      // Store user in AuthContext + sessionStorage
      login(userData);


      if (userData.role === 0) {
        navigate('/owner/dashboard');
      } else {
        navigate('/assignee/dashboard');
      }
    } catch (error) {
      setServerError(error.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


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
          <p className="brand-subtitle">Manage your projects efficiently</p>
        </div>

        <div className="auth-card">
          
          <div className="card-header">
            <h2>Welcome Back</h2>
            <p>Sign in to your account</p>
          </div>

          {serverError && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="auth-form">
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
                  placeholder="Enter your password"
                  disabled={isLoading}
                  autoComplete="current-password"
                  className={touched.password && errors.password ? 'input-error' : ''}
                />
              </div>
              <div className="error-message">
                {touched.password && errors.password ? errors.password : ''}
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
                  Logging in...
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>

          <div className="card-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/signup" className="link-primary">
                Sign up here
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

export default LoginPage;
