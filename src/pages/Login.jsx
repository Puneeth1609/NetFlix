import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../utils/auth';
import './Auth.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email?.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    const result = loginUser(email, password);
    if (result.success) {
      navigate('/home', { replace: true });
    } else {
      setError(result.error || 'Invalid email or password.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-logo">NETFLIX</h1>
        <h2 className="auth-title">Sign In</h2>
        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            className="auth-input"
            autoComplete="email"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            className="auth-input"
            autoComplete="current-password"
          />
          {error && (
            <span className="error-message auth-submit-error">{error}</span>
          )}
          <button type="submit" className="auth-button">
            Sign In
          </button>
        </form>
        <p className="auth-footer">
          New to Netflix? <Link to="/signup">Sign up now</Link>
        </p>
      </div>
    </div>
  );
}
