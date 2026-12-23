import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { servicesData } from "./Services";
import { getServiceContent } from "../../data/serviceContent";
import { useReveal } from "../../hooks/useReveal";
import { submitQuery } from "../../utils/googleSheets";
import "./ServiceDetails.css";

/* ── Panel icons ── */
const IconList     = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>;
const IconUsers    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const IconSteps    = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>;
const IconDoc      = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;

function ServiceDetails() {
  const { slug }   = useParams();
  const service    = servicesData.find((s) => s.slug === slug);
  const content    = service ? getServiceContent(service) : null;

  const [form, setForm]       = useState({ name: "", phone: "", email: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus]   = useState({ type: "", text: "" });

  useReveal();

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", text: "" });
    setLoading(true);

    const result = await submitQuery({
      ...form,
      service: service.name,
      source: "Service Page",
    });

    setLoading(false);

    if (result.success) {
      setStatus({ type: "success", text: "Query submitted! Our team will reach out to you shortly." });
      setForm({ name: "", phone: "", email: "", message: "" });
      setConsent(false);
    } else {
      setStatus({ type: "error", text: result.message });
    }
  }

  /* 404 state */
  if (!service) {
    return (
      <main className="container section">
        <h1 className="section-title">Service Not Found</h1>
        <p style={{ marginTop: 12 }}>Please explore our other services.</p>
        <Link to="/services" style={{ marginTop: 20, display: "inline-block", color: "var(--orange)", fontWeight: 700 }}>
          ← Back to Services
        </Link>
      </main>
    );
  }

  return (
    <main>

      {/* ── HERO ── */}
      <section className="service-detail-hero">
        <div className="container">
          <Link to="/services" className="back-link">← All Services</Link>
          <span className="service-hero-label">Our Services</span>
          <h1 className="section-title">{service.name}</h1>
          <p className="section-description">{service.description}</p>
          <div className="service-hero-cta">
            <a href="#service-enquiry" className="btn btn-primary">Get Started →</a>
            <Link to="/contact" className="btn btn-outline" style={{ borderColor: "rgba(255,255,255,0.35)", color: "#fff" }}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <div className="service-overview-strip">
        <div className="container">
          <span className="section-label reveal">About This Service</span>
          <h2 className="section-title reveal reveal-delay-1">How We Can Assist You</h2>
          <p className="section-description reveal reveal-delay-2">{content.intro}</p>
        </div>
      </div>

      {/* ── FOUR PANELS ── */}
      <section className="service-panels">
        <div className="container service-panels-grid">

          {/* What We Offer */}
          <article className="svc-panel reveal reveal-delay-1">
            <div className="svc-panel-header">
              <span className="svc-panel-icon"><IconList /></span>
              <h3>What We Offer</h3>
            </div>
            <div className="svc-panel-body">
              <ul className="svc-panel-list">
                {content.offerings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          {/* Who Can Benefit */}
          <article className="svc-panel reveal reveal-delay-2">
            <div className="svc-panel-header">
              <span className="svc-panel-icon"><IconUsers /></span>
              <h3>Who Can Benefit</h3>
            </div>
            <div className="svc-panel-body">
              <ul className="svc-panel-list">
                {content.audience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

          {/* How the Process Works */}
          <article className="svc-panel reveal reveal-delay-3">
            <div className="svc-panel-header">
              <span className="svc-panel-icon"><IconSteps /></span>
              <h3>How the Process Works</h3>
            </div>
            <div className="svc-panel-body">
              <ol className="svc-steps-list">
                {content.process.map((item, i) => (
                  <li key={item}>
                    <span className="svc-step-num">{String(i + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </article>

          {/* Documents You May Need */}
          <article className="svc-panel reveal reveal-delay-4">
            <div className="svc-panel-header">
              <span className="svc-panel-icon"><IconDoc /></span>
              <h3>Documents You May Need</h3>
            </div>
            <div className="svc-panel-body">
              <ul className="svc-panel-list">
                {content.documents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>

        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="service-faq-section">
        <div className="container">
          <span className="section-label reveal">Common Questions</span>
          <h2 className="section-title reveal reveal-delay-1">Frequently Asked Questions</h2>
          <div className="faq-list">
            {content.faqs.map(([question, answer]) => (
              <details className="faq-item reveal" key={question}>
                <summary>
                  {question}
                  <span className="faq-toggle">+</span>
                </summary>
                <p className="faq-answer">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENQUIRY ── */}
      <section className="service-enquiry-section" id="service-enquiry">
        <div className="container enquiry-layout">

          {/* Left — pitch */}
          <div className="enquiry-intro reveal-left">
            <span className="section-label">Get in Touch</span>
            <h2 className="section-title">Let's Discuss Your Requirements</h2>
            <p className="section-description">
              Interested in {service.name.toLowerCase()}? Share your details
              and our team will get in touch to discuss the right path forward.
            </p>
            <div className="enquiry-trust-items">
              {["We respond within 24 hours", "No commitment required", "Free initial consultation", "End-to-end guidance"].map((t) => (
                <div className="enquiry-trust-item" key={t}>
                  <span className="enquiry-trust-dot" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="enquiry-form-card reveal-right">
            <div className="enquiry-form-card-header">
              <h2>Service Enquiry</h2>
              <p>Enquiring about: <strong>{service.name}</strong></p>
            </div>

            <form className="enquiry-form-body" onSubmit={handleSubmit} noValidate>

              <div className="eq-row">
                <div className="eq-form-group">
                  <label htmlFor="eq-name">Full Name *</label>
                  <input
                    id="eq-name" name="name" type="text"
                    value={form.name} onChange={handleChange}
                    placeholder="Your full name"
                    minLength="2" maxLength="150" required
                  />
                </div>
                <div className="eq-form-group">
                  <label htmlFor="eq-phone">Mobile Number *</label>
                  <input
                    id="eq-phone" name="phone" type="tel"
                    value={form.phone} onChange={handleChange}
                    placeholder="Your mobile number"
                    pattern="[0-9+\-\s]{10,15}" required
                  />
                </div>
              </div>

              <div className="eq-form-group">
                <label htmlFor="eq-email">Email Address</label>
                <input
                  id="eq-email" name="email" type="email"
                  value={form.email} onChange={handleChange}
                  placeholder="Your email address"
                />
              </div>

              <div className="eq-form-group">
                <label htmlFor="eq-message">Your Requirements *</label>
                <textarea
                  id="eq-message" name="message" rows="4"
                  value={form.message} onChange={handleChange}
                  placeholder="Briefly describe what assistance you need…"
                  required
                />
              </div>

              <label className="eq-consent">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                />
                <span>
                  I agree to be contacted regarding this enquiry and consent to
                  the processing of my submitted information.
                </span>
              </label>

              {status.text && (
                <p role="status" aria-live="polite" className={`eq-status ${status.type}`}>
                  {status.text}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary eq-submit"
                disabled={loading || !consent}
              >
                {loading ? "Submitting…" : "Submit Enquiry →"}
              </button>

            </form>
          </div>

        </div>
      </section>

    </main>
  );
}

export default ServiceDetails;
