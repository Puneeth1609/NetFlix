import { useNavigate } from 'react-router-dom';
import { logout } from '../utils/auth';
import './Header.css';

export default function Header({ searchValue, onSearchChange, onSearchSubmit }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="header">
      <div className="header-content">
        <button
          type="button"
          className="header-logo"
          onClick={() => navigate('/home')}
          aria-label="Home"
        >
          NETFLIX
        </button>
        <form
          className="header-search"
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit?.();
          }}
        >
          <input
            type="search"
            placeholder="Search movies..."
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="header-search-input"
            aria-label="Search movies"
          />
          <button type="submit" className="header-search-btn" aria-label="Search">
            Search
          </button>
        </form>
        <button
          type="button"
          className="header-logout"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}
