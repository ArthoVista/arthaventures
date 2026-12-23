import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { servicesData } from "./Services";
import { getServiceContent } from "../../data/serviceContent";
import { useReveal } from "../../hooks/useReveal";
import "./ServiceDetails.css";
import { submitQuery } from "../../utils/googleSheets";

function ServiceDetails() {
  const { slug } = useParams();
  const service = servicesData.find((item) => item.slug === slug);
  const content = service ? getServiceContent(service) : null;

  const [customer, setCustomer] = useState({ name: "", phone: "", email: "", message: "", });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");

  useReveal();

  function updateCustomer(e) {
    setCustomer({...customer, [e.target.name]: e.target.value,});
  }

  async function handleSubmit(e) {
  e.preventDefault();
  setError("Submitting your query...");

  const result = await submitQuery({...customer,service: service.name,source: "Service Page",});

  if (result.success) {
    setError("Your query has been submitted successfully!");
    setCustomer({name: "", phone: "", email: "",message: "",});
    setConsent(false);
  } else {
    setError(result.message);
  }
}

  if (!service) {
    return (
      <main className="container section">
        <h1 className="section-title">Service Not Found</h1>
        <p>Please explore our other services.</p>
        <Link to="/services">Back to Services →</Link>
      </main>
    );
  }

  return (
    <main>
      {/* HERO */}
      <section className="service-detail-hero">
        <div className="container">
          <Link to="/services" className="back-link">← All Services </Link>
          {/* <span className="section-label">{service.category}</span> */}
          <h1 className="section-title">{service.name}</h1>
          <p className="section-description"> {service.description} </p>
          <Link to="/Contact" className="btn btn-primary">Contact Us → </Link>
        </div>
      </section>

      {/* SERVICE INFORMATION */}
      <section className="section service-information">
        <div className="container">

          <div className="service-overview">
            {/* <span className="section-label">ABOUT THIS SERVICE</span> */}
            <h2 className="section-title"> How We Can Assist You </h2>
            <p className="section-description"> {content.intro} </p>
          </div>

          <div className="service-info-grid">

            <article className="service-info-block">
              <h3>What We Offer</h3>
              <ul>
                {content.offerings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="service-info-block">
              <h3>Who Can Benefit?</h3>
              <ul>
                {content.audience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

          </div>

          <div className="service-info-grid">

            <article className="service-info-block">
              <h3>How the Process Works</h3>
              <ol>
                {content.process.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </article>

            <article className="service-info-block">
              <h3>Documents You May Need</h3>
              <ul>
                {content.documents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

          </div>

          {/* FAQ */}
          <div className="service-faq">
            {/* <span className="section-label">COMMON QUESTIONS</span> */}
            <h2 className="section-title">
              Frequently Asked Questions
            </h2>

            {content.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>

        </div>
      </section>

      {/* ENQUIRY FORM */}
      <section
        className="section"
        id="service-enquiry"
      >
        <div className="container enquiry-layout">

          <div className="enquiry-intro service-enquiry-heading">

            <h2 className="section-title">Let's Discuss Your Requirements</h2>

            <p className="section-description">
              Interested in {service.name.toLowerCase()}?
              Share your details and our team will get in touch
              to discuss your requirements.
            </p>
          </div>

          <div className="dynamic-enquiry-form">
            <form onSubmit={handleSubmit}>
              <h2>Service Enquiry</h2>
              <p className="form-note">Enquiring about: <strong>{service.name}</strong> </p>

              <div className="dynamic-form-group">
                <label htmlFor="customer-name">Full Name*</label>
                <input id="customer-name" name="name" value={customer.name} onChange={updateCustomer}
                  minLength="2" maxLength="150" placeholder="Enter your full name" required/>
              </div>

              <div className="dynamic-form-group">
                <label htmlFor="customer-phone">Mobile Number*</label>
                <input id="customer-phone" name="phone" type="tel" value={customer.phone} onChange={updateCustomer}
                  placeholder="Enter your mobile number" pattern="[0-9+\-\s]{10,15}" required/>
              </div>

              <div className="dynamic-form-group">
                <label htmlFor="customer-email">Email Address</label>
                <input id="customer-email" name="email" type="email" value={customer.email} onChange={updateCustomer}
                  placeholder="Enter your email address"/>
              </div>

              <div className="dynamic-form-group">
                <label htmlFor="customer-message">Tell Us About Your Requirements *</label>
                <textarea id="customer-message" name="message" rows="4" value={customer.message} onChange={updateCustomer}
                  placeholder="Briefly describe what assistance you need..." required/>
              </div>

              <label className="consent-checkbox">
                <input type="checkbox"   checked={consent}  onChange={(e) => setConsent(e.target.checked)} required />
                <span> I agree to be contacted regarding this enquiry and consent to the processing of my submitted information.</span>
              </label>

              {error && ( <p className="form-error">{error}</p>)}
              <button type="submit" className="btn btn-primary"  disabled={!consent}> Submit Enquiry → </button>

            </form>
          </div>

        </div>
      </section>
    </main>
  );
}

export default ServiceDetails;