import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiInstagram, FiLinkedin, FiHeart, FiArrowUp } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    Product: [
      { label: 'Habit Tracker', path: '/tracker' },
      { label: 'Features', path: '/#features' },
      { label: 'Resources', path: '/resources' },
      { label: 'Pricing', path: '/#pricing' },
    ],
    Company: [
      { label: 'About Us', path: '/about' },
      { label: 'Blog', path: '/resources' },
      { label: 'Careers', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
    Support: [
      { label: 'FAQ', path: '/faq' },
      { label: 'Help Center', path: '/faq' },
      { label: 'Privacy Policy', path: '/faq' },
      { label: 'Terms of Service', path: '/faq' },
    ],
  };

  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">🔥</span>
              <span className="footer-logo-text">HabitFlow</span>
            </Link>
            <p className="footer-description">
              Build better habits, one day at a time. Track your progress,
              maintain streaks, and transform your daily routine with our
              beautiful, minimalist habit tracker.
            </p>
            <div className="footer-socials">
              {[FiTwitter, FiGithub, FiInstagram, FiLinkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="social-link"
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-col">
              <h4 className="footer-col-title">{category}</h4>
              <ul className="footer-col-links">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col">
            <h4 className="footer-col-title">Newsletter</h4>
            <p className="newsletter-text">
              Get weekly tips on building better habits and productivity insights.
            </p>
            <div className="newsletter-form">
              <input type="email" placeholder="your@email.com" className="newsletter-input" />
              <motion.button
                className="newsletter-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} HabitFlow. Made with{' '}
            <FiHeart className="heart-icon" /> for habit builders worldwide.
          </p>
          <motion.button
            className="scroll-top-btn"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
