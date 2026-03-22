import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMenuOpen(false);
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <nav style={{ backgroundColor: '#1A3263' }} className="sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight"
            style={{ color: '#EFD2B0' }}
          >
            <span className="text-2xl">✅</span>
            <span>TaskFlow</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-3 text-sm" style={{ color: '#EFD2B0' }}>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-xs"
                    style={{ backgroundColor: '#EFD2B0', color: '#1A3263' }}
                  >
                    {initials}
                  </div>
                  <span className="font-medium">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-150"
                  style={{ backgroundColor: '#EFD2B0', color: '#1A3263' }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = '#e8c296'}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = '#EFD2B0'}
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                  style={{ color: location.pathname === '/login' ? '#EFD2B0' : '#9aaece' }}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-150"
                  style={{ backgroundColor: '#EFD2B0', color: '#1A3263' }}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden p-2 rounded-lg transition-colors"
            style={{ color: '#EFD2B0' }}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="sm:hidden py-3 border-t animate-fade-in"
            style={{ borderColor: 'rgba(239,210,176,0.2)' }}
          >
            {user ? (
              <div className="space-y-3 pb-2">
                <div className="flex items-center gap-3 px-2 py-2">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm"
                    style={{ backgroundColor: '#EFD2B0', color: '#1A3263' }}
                  >
                    {initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: '#EFD2B0' }}>{user.name}</p>
                    <p className="text-xs" style={{ color: '#9aaece' }}>{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-2 py-2 text-sm rounded-lg transition-colors"
                  style={{ color: '#EFD2B0' }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-y-2 pb-2">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block px-2 py-2 text-sm rounded-lg"
                  style={{ color: '#EFD2B0' }}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="block px-2 py-2 text-sm font-semibold rounded-lg"
                  style={{ backgroundColor: '#EFD2B0', color: '#1A3263' }}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;