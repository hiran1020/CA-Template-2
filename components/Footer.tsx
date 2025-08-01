
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LogoIcon } from './IconComponents';

const Footer = () => {
  return (
    <footer className="bg-secondary/20 dark:bg-secondary/10 border-t border-border/40">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
             <NavLink to="/" className="flex items-center text-2xl font-bold text-foreground">
                <LogoIcon />
                <span className="ml-2">Hiran CA</span>
            </NavLink>
            <p className="text-muted-foreground">Clarity in Complexity. Your trusted partner in financial excellence.</p>
          </div>
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
             <div>
                <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">Services</h3>
                <ul className="mt-4 space-y-2">
                  <li><NavLink to="/services" className="text-muted-foreground hover:text-foreground transition-colors">Audit & Assurance</NavLink></li>
                  <li><NavLink to="/services" className="text-muted-foreground hover:text-foreground transition-colors">Taxation</NavLink></li>
                  <li><NavLink to="/services" className="text-muted-foreground hover:text-foreground transition-colors">Advisory</NavLink></li>
                   <li><NavLink to="/services" className="text-muted-foreground hover:text-foreground transition-colors">Accounting</NavLink></li>
                </ul>
              </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><NavLink to="/about" className="text-muted-foreground hover:text-foreground transition-colors">About Us</NavLink></li>
                <li><NavLink to="/careers" className="text-muted-foreground hover:text-foreground transition-colors">Careers</NavLink></li>
                <li><NavLink to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</NavLink></li>
              </ul>
            </div>
             <div>
              <h3 className="text-sm font-semibold text-foreground tracking-wider uppercase">Connect</h3>
               <p className="mt-4 text-muted-foreground">
                  Satdobato-15, Lalitpur, Nepal
                </p>
                <p className="mt-2 text-muted-foreground">
                   Phone: (+977) 9765305469
                </p>
              <p className="mt-2 text-muted-foreground">
                <a href="mailto:hiran.basnet2@gmail.com" className="hover:text-foreground transition-colors">hiran.basnet2@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border/40 pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Hiran CA. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;