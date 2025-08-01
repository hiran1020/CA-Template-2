import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MenuIcon, CloseIcon, LogoIcon } from './IconComponents';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }): string =>
    `relative py-2 px-3 rounded-md text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'text-primary'
        : 'text-muted-foreground hover:text-foreground'
    }`;
  
  const mobileLinkClass = ({ isActive }: { isActive: boolean }): string =>
  `block py-3 px-4 text-base font-medium transition-colors duration-200 rounded-md ${
    isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
  }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
             <NavLink to="/" className="flex items-center text-2xl font-bold text-foreground">
              <LogoIcon />
              <span className="ml-2">Hiran CA</span>
            </NavLink>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <nav className="flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <NavLink key={link.name} to={link.path} className={linkClass}>
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-0.5 bg-accent rounded-full"></span>}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
            <div className="ml-4">
                <ThemeToggle />
            </div>
          </div>
          <div className="md:hidden flex items-center">
             <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="ml-2 inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden border-t border-border/40">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             {navLinks.map((link) => (
                <NavLink key={link.name} to={link.path} className={mobileLinkClass} onClick={() => setIsMenuOpen(false)}>
                  {link.name}
                </NavLink>
              ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;