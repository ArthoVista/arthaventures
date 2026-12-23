import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const whatsappNumber = "919899902568";
  const whatsappMessage = encodeURIComponent("Hello Artha Ventures! I would like to know more about your services.");

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
      
        <div className="footer-brand">
          <img src="/images/Artha-Ventures-logo.png" alt="Artha Ventures"/>
          <p> Empowering businesses with funding, registrations, certifications and digital solutions. </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>Our Services</h3>
          <Link to="/services">Business Registration</Link>
          <Link to="/services">Legal & Protection</Link>
          <Link to="/services">Certifications & Compliance</Link>
          <Link to="/services">Government Funding</Link>
          <Link to="/services">Business Finance</Link>
          <Link to="/services">Digital Services</Link>
          <Link to="/services">GST & Tax Compliance</Link>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Customer Support</h3>
          <Link to="/contact">Submit a Query</Link>
          <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </a>
          <a href={`tel:+${whatsappNumber}`}> +91 98999 02568</a>
          <a href="connect@arthaventures.co.in">@Mail Us</a>
        </div>

        {/* Social Media */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <p>Connect with Artha Ventures on social media.</p>
          <div className="social-links">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>LinkedIn</span>
            <span>YouTube</span>
          </div>
          <p className="social-note"> Social media profile links will be added soon. </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">© {new Date().getFullYear()} Artha Ventures. All rights reserved.</div>
      </div>
    </footer>
  );
}
