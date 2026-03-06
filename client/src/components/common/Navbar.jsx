import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/about', label: 'About' },
    { to: '/reservation', label: 'Reserve' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-dark-900/95 backdrop-blur-sm border-b border-dark-700' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="group">
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl text-gold tracking-wider">Maison</span>
            <span className="font-display text-sm text-cream/60 tracking-[0.3em] -mt-1">ÉLARA</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link ${isActive(to) ? 'text-gold' : ''}`}
            >
              {label}
              {isActive(to) && (
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/reservation" className="btn-primary text-xs">
            Book a Table
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-cream hover:text-gold transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${
        menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-dark-900/98 backdrop-blur-sm border-t border-dark-700 px-6 py-6 flex flex-col gap-6">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link text-base ${isActive(to) ? 'text-gold' : ''}`}
            >
              {label}
            </Link>
          ))}
          <Link to="/reservation" className="btn-primary text-center text-xs">
            Book a Table
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
