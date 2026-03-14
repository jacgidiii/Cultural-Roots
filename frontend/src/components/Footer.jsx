import React from 'react';
import { Heart, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-brand-name">Cultural Roots Care</h3>
            <p className="footer-brand-tagline">
              Organic hair growth oils for locs, kinky, curly & coily hair
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="footer-links-section">
            <h4 className="footer-section-title">Shop</h4>
            <ul className="footer-links">
              <li><a href="#products" className="footer-link">All Products</a></li>
              <li><a href="#products" className="footer-link">Growth Oils</a></li>
              <li><a href="#products" className="footer-link">Moisture Oils</a></li>
              <li><a href="#products" className="footer-link">Scalp Treatments</a></li>
            </ul>
          </div>

          <div className="footer-links-section">
            <h4 className="footer-section-title">Learn</h4>
            <ul className="footer-links">
              <li><a href="#benefits" className="footer-link">Benefits</a></li>
              <li><a href="#ingredients" className="footer-link">Ingredients</a></li>
              <li><a href="#testimonials" className="footer-link">Testimonials</a></li>
              <li><a href="#" className="footer-link">Hair Care Tips</a></li>
            </ul>
          </div>

          <div className="footer-links-section">
            <h4 className="footer-section-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#contact" className="footer-link">Contact Us</a></li>
              <li><a href="#" className="footer-link">Shipping Info</a></li>
              <li><a href="#" className="footer-link">Returns</a></li>
              <li><a href="#" className="footer-link">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Cultural Roots Care. Made with <Heart size={14} className="inline text-red-500" fill="currentColor" /> for natural hair.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
