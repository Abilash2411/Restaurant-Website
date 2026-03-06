import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 border-t border-dark-700">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex flex-col leading-none mb-6">
              <span className="font-display text-3xl text-gold tracking-wider">Maison</span>
              <span className="font-display text-base text-cream/50 tracking-[0.3em] -mt-1">ÉLARA</span>
            </div>
            <p className="text-cream/50 font-body font-light leading-relaxed mb-8 max-w-xs">
              A sanctuary of refined flavors and unforgettable moments. 
              Where culinary artistry meets warm hospitality.
            </p>
            <div className="flex gap-4">
              {[FiInstagram, FiFacebook, FiTwitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 border border-dark-600 flex items-center justify-center
                  text-cream/40 hover:text-gold hover:border-gold transition-all duration-300">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-body font-medium tracking-widest text-xs uppercase text-gold mb-6">Navigate</h4>
            <div className="flex flex-col gap-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Our Menu' },
                { to: '/about', label: 'About Us' },
                { to: '/reservation', label: 'Reservations' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <Link key={to} to={to} 
                  className="text-cream/40 hover:text-gold font-body font-light text-sm transition-colors duration-300">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-medium tracking-widest text-xs uppercase text-gold mb-6">Find Us</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <FiMapPin size={14} className="text-gold mt-1 shrink-0" />
                <span className="text-cream/40 font-body font-light text-sm">
                  24 Rue de la Paix<br />Paris, France 75002
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone size={14} className="text-gold shrink-0" />
                <span className="text-cream/40 font-body font-light text-sm">+33 1 42 86 82 82</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail size={14} className="text-gold shrink-0" />
                <span className="text-cream/40 font-body font-light text-sm">hello@maisonelara.com</span>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-body font-light tracking-widest text-xs uppercase text-cream/30 mb-3">Hours</h5>
              <div className="text-cream/40 font-body font-light text-sm space-y-1">
                <p>Mon – Thu: 12pm – 10pm</p>
                <p>Fri – Sat: 12pm – 11pm</p>
                <p>Sunday: 12pm – 9pm</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-dark-700 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/25 font-body font-light text-xs tracking-wider">
            © {currentYear} Maison Élara. All rights reserved.
          </p>
          <Link to="/admin/login" className="text-cream/20 hover:text-gold/50 font-body font-light text-xs 
            tracking-wider transition-colors duration-300">
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
