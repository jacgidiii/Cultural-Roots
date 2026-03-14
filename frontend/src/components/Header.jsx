import React, { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="header-content">
          <div className="header-logo">
            <h2 className="logo-text">Cultural Roots Care</h2>
          </div>

          <nav className="header-nav-desktop">
            <button onClick={() => scrollToSection('products')} className="nav-link">Products</button>
            <button onClick={() => scrollToSection('benefits')} className="nav-link">Benefits</button>
            <button onClick={() => scrollToSection('ingredients')} className="nav-link">Ingredients</button>
            <button onClick={() => scrollToSection('testimonials')} className="nav-link">Testimonials</button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
          </nav>

          <div className="header-actions">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => scrollToSection('contact')}
              className="header-cart-btn"
            >
              <ShoppingCart size={18} className="mr-2" />
              Order Now
            </Button>
            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-nav">
            <button onClick={() => scrollToSection('products')} className="mobile-nav-link">Products</button>
            <button onClick={() => scrollToSection('benefits')} className="mobile-nav-link">Benefits</button>
            <button onClick={() => scrollToSection('ingredients')} className="mobile-nav-link">Ingredients</button>
            <button onClick={() => scrollToSection('testimonials')} className="mobile-nav-link">Testimonials</button>
            <button onClick={() => scrollToSection('contact')} className="mobile-nav-link">Contact</button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
