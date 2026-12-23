import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const whatsappNumber = "919899902568";
  const whatsappMessage = encodeURIComponent(
    "Hello Artha Ventures! I would like to know more about your services."
  );

  return (
    <footer className="site-footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <img src="/images/Artha-Ventures-logo.png" alt="Artha Ventures" />
          <p>Empowering businesses with funding, registrations, certifications and digital solutions.</p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-column">
          <h3>Our Services</h3>
          <Link to="/services/business-registration">Business Registration</Link>
          <Link to="/services/legal-protection">Legal & Protection</Link>
          <Link to="/services/certifications-compliance">Certifications & Compliance</Link>
          <Link to="/services/funding-solutions">Government Funding</Link>
          <Link to="/services/business-finance-loans">Business Finance</Link>
          <Link to="/services/digital-services">Digital Services</Link>
          <Link to="/services/gst-tax-compliance">GST & Tax Compliance</Link>
        </div>

        <div className="footer-column">
          <h3>Get in Touch</h3>
          <Link to="/contact">Submit a Query</Link>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
          <a href={`tel:+${whatsappNumber}`}>+91 98999 02568</a>
          <a href="mailto:connect@arthaventures.co.in">Mail Us</a>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <p>Stay updated with business tips, scheme alerts and company news.</p>
          <div className="social-links">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>LinkedIn</span>
            <span>YouTube</span>
          </div>
          <p className="social-note">Social profiles coming soon.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span className="footer-bottom-copy">
            © {new Date().getFullYear()} Artha Ventures. All rights reserved.
          </span>
          <div className="footer-bottom-links">
            <Link to="/contact">Privacy Policy</Link>
            <Link to="/contact">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
