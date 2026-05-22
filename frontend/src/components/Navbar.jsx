import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiLogOut, FiUser, FiCalendar, FiShield } from 'react-icons/fi';
import { FaHeartPulse } from 'react-icons/fa6';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/doctors', label: 'Doctors' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="bg-gradient-to-br from-primary-500 to-secondary-500 p-2 rounded-lg shadow-soft group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
              <FaHeartPulse className="text-white text-lg" />
            </div>
            <span className="font-bold text-xl md:text-2xl bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
              MediCare
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link
                  to={
                    user?.role === 'patient'
                      ? '/patient/dashboard'
                      : user?.role === 'doctor'
                      ? '/doctor/dashboard'
                      : '/admin/dashboard'
                  }
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive(
                      user?.role === 'patient'
                        ? '/patient/dashboard'
                        : user?.role === 'doctor'
                        ? '/doctor/dashboard'
                        : '/admin/dashboard'
                    )
                      ? 'bg-primary-50 text-primary-600'
                      : 'bg-primary-500 text-white hover:bg-primary-600 shadow-soft hover:shadow-soft-lg'
                  }`}
                >
                  {user?.role === 'patient' && <FiCalendar className="text-sm" />}
                  {user?.role === 'doctor' && <FiUser className="text-sm" />}
                  {user?.role === 'admin' && <FiShield className="text-sm" />}
                  {user?.role === 'admin' ? 'Admin' : 'Dashboard'}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 text-sm font-medium"
                >
                  <FiLogOut className="text-sm" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-5 py-2.5 text-sm font-semibold text-primary-600 border-2 border-primary-500 rounded-lg hover:bg-primary-50 transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg hover:from-primary-600 hover:to-primary-700 shadow-soft hover:shadow-soft-lg transition-all duration-200"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-4 space-y-1 bg-white border-t border-gray-100">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                isActive(link.path)
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <hr className="my-2 border-gray-100" />
          {isAuthenticated ? (
            <>
              <Link
                to={
                  user?.role === 'patient'
                    ? '/patient/dashboard'
                    : user?.role === 'doctor'
                    ? '/doctor/dashboard'
                    : '/admin/dashboard'
                }
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold bg-primary-50 text-primary-600"
              >
                {user?.role === 'patient' && <FiCalendar />}
                {user?.role === 'doctor' && <FiUser />}
                {user?.role === 'admin' && <FiShield />}
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
              >
                <FiLogOut /> Logout
              </button>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link
                to="/login"
                className="flex-1 text-center px-4 py-3 text-sm font-semibold text-primary-600 border-2 border-primary-500 rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="flex-1 text-center px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
