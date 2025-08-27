import React from 'react';
import './Styles/Footer.css';
// import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-row">
          <div className="footer-col">
            <h4>Sport Management</h4>
            <ul>
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Our Services</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/affiliate">Affiliate Program</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Get Help</h4>
            <ul>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/contacts">Contact Us</a></li>
              <li><a href="/support">Support</a></li>
              <li><a href="/feedback">Feedback</a></li>

            </ul>
          </div>
          <div className="footer-col">
            <h4>Sports</h4>
            <ul>
              <li><a href="/Sports">Sports</a></li>
            </ul>
          </div>

          

          <div className="footer-col">
            <h4>Follow Us</h4>


            // Update the social links section to:

            
            <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
             <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
             <i className="fab fa-twitter"></i>
            </a>
             <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-instagram"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
             <i className="fab fa-linkedin-in"></i>
            </a>
            </div>

          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} RBMI Sports Club. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;