import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signupUser } from '../utils/auth';
import './Auth.css';

/** Email validation: basic format check */
const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email?.trim() || '');

/** Password: min 8 chars, 1 uppercase, 1 number */
const isValidPassword = (password) => {
  if (!password || password.length < 8) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  return true;
};

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitError('');
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName?.trim()) newErrors.fullName = 'Full name is required.';
    if (!form.email?.trim()) newErrors.email = 'Email is required.';
    else if (!isValidEmail(form.email)) newErrors.email = 'Please enter a valid email.';
    if (!form.password) newErrors.password = 'Password is required.';
    else if (!isValidPassword(form.password))
      newErrors.password =
        'Password must be at least 8 characters with 1 uppercase letter and 1 number.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    const result = signupUser(form.fullName.trim(), form.email, form.password);
    if (result.success) {
      navigate('/login', { replace: true });
    } else {
      setSubmitError(result.error || 'Signup failed.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-logo">NETFLIX</h1>
        <h2 className="auth-title">Sign Up</h2>
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            className="auth-input"
            autoComplete="name"
          />
          {errors.fullName && (
            <span className="error-message">{errors.fullName}</span>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="auth-input"
            autoComplete="email"
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password (min 8 chars, 1 uppercase, 1 number)"
            value={form.password}
            onChange={handleChange}
            className="auth-input"
            autoComplete="new-password"
          />
          {errors.password && (
            <span className="error-message">{errors.password}</span>
          )}

          {submitError && (
            <span className="error-message auth-submit-error">{submitError}</span>
          )}

          <button type="submit" className="auth-button">
            Sign Up
          </button>
        </form>
        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
