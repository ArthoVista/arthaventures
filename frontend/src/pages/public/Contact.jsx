import { useState } from "react";
import { Link } from "react-router-dom";
import { submitQuery } from "../../utils/googleSheets";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", service: "", message: "",});

  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

 async function handleSubmit(e) {
  e.preventDefault();
  setStatus("");
  setLoading(true);

  const result = await submitQuery({...formData,source: "Contact Page",});

  setLoading(false);

  if (result.success) {
    setStatus("Your query has been submitted successfully!");
    setFormData({ name: "", phone: "", email: "", service: "", message: "",});
    setConsent(false);
  } else {
    setStatus(result.message);
  }
}

  return (
    <main>
      <section className="contact-hero">
        <div className="container">
          {/* <span className="section-label">GET IN TOUCH</span> */}
          <h1 className="section-title"> Let's Grow Your Business Together</h1>
          <p className="section-description">
            Have a business requirement or need professional assistance? Tell us what you're looking for.
            Our team is here to help.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            {/* <span className="section-label"> CONTACT ARTHA VENTURES </span> */}
            <h2>We're Here to Help</h2>
            <p> Whether you're starting a business, looking for financial assistance or planning to grow,
               let's discuss your requirements.</p>

            <div className="contact-info-item">
              <h3>Business Enquiries</h3>
              <p> Share your requirements through our contact form. </p>
            </div>

            <div className="contact-info-item">
              <h3>WhatsApp Support</h3>
              <p> Connect directly with our team on WhatsApp. </p>
            </div>

            <div className="contact-info-item">
              <h3>Explore Our Services</h3>
              <p> <Link to="/services"> Discover how we can help → </Link> </p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit}>
              <h2>Send Us an Enquiry</h2>
              <p className="contact-form-description">  Fill in your details and we'll get in touch. </p>

              <div className="contact-form-group">
                <label htmlFor="contact-name">Full Name*</label>
                <input id="contact-name" name="name" type="text" value={formData.name} onChange={handleChange}
                  placeholder="Enter your name" minLength="2" maxLength="150" required />
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-phone">Mobile Number*</label>
                <input id="contact-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
                  placeholder="Enter your mobile number" pattern="[0-9+\-\s]{10,15}" required/>
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-email"> Email Address </label>
                <input id="contact-email" name="email" type="email" value={formData.email} onChange={handleChange}
                  placeholder="Enter your email address"/>
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-service">Service Interested In * </label>
                <select id="contact-service" name="service" value={formData.service} onChange={handleChange} required>
                  <option value="" disabled>Select a service</option>
                  <option value="Business Registration">Business Registration</option>
                  <option value="Legal & Protection"> Legal & Protection </option>
                  <option value="Certifications & Compliance">  Certifications & Compliance</option>
                  <option value="Government Grants & Funding">Government Grants & Funding</option>
                  <option value="Business Finance & Loans"> Business Finance & Loans </option>
                  <option value="Digital Services"> Digital Services</option>
                  <option value="GST & Tax Compliance"> GST & Tax Compliance </option>
                  <option value="Other Enquiry"> Other Enquiry </option>
                </select>
              </div>

              <div className="contact-form-group">
                <label htmlFor="contact-message"> Your Message* </label>
                <textarea id="contact-message" name="message" rows="5" value={formData.message} onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  required
                />
              </div>

              <label className="contact-consent">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required/>
                <span> I agree to be contacted regarding my enquiry and consent to the processing of my information.
                </span>
              </label>
              {status && ( <p role="status" aria-live="polite"> {status}
               </p>
              )}

              <button type="submit" className="btn btn-primary"  disabled={loading || !consent}>
                {loading ? "Submitting..." : "Submit Enquiry →"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;