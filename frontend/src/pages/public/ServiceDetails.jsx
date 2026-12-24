import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { servicesData } from "./Services";
import { getServiceContent } from "../../data/serviceContent";
import { useReveal } from "../../hooks/useReveal";
import { submitQuery } from "../../utils/googleSheets";
import "./ServiceDetails.css";

/* Same colour + icon per service as the Services page */
const visuals = {
  "business-registration":     ["#D4621A", "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4"],
  "legal-protection":          ["#3B5BDB", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5 4.5-5"],
  "certifications-compliance": ["#0F8B7E", "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14l-1.5 7 5-3 5 3-1.5-7M9.5 9l2 2 3-3.5"],
  "funding-solutions":         ["#B7791F", "M3 9l9-6 9 6H3zM5 9v9M9.7 9v9M14.3 9v9M19 9v9M3 21h18"],
  "business-finance-loans":    ["#2F855A", "M3 17l6-6 4 4 8-8M15 7h6v6M3 21h18"],
  "digital-services":          ["#7048C6", "M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5zM8 20h8M12 16v4M10 8l-2 2 2 2M14 8l2 2-2 2"],
  "gst-tax-compliance":        ["#C2416B", "M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 15l6-7M9.5 8.5h.01M14.5 14.5h.01"],
};

const icons = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  list:  "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  doc:   "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8",
};

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/* The key gives each service a fresh page: scroll reveals re-run and the form resets */
function ServiceDetails() {
  const { slug } = useParams();
  return <ServiceView key={slug} slug={slug} />;
}

function ServiceView({ slug }) {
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
      <main className="sd-page sd-missing">
        <h1>Service Not Found</h1>
        <p>Please explore our other services.</p>
        <Link to="/services" className="sd-btn sd-btn-primary">← Back to Services</Link>
      </main>
    );
  }

  const [accent, path] = visuals[service.slug] || ["#D4621A", icons.check];

  return (
    <main className="sd-page" style={{ "--accent": accent }}>

      {/* ── HERO ── */}
      <section className="sd-hero">
        <div className="container sd-hero-grid">
          <div>
            <Link to="/services" className="sd-back">← All services</Link>
            <h1>{service.name}</h1>
            <p>{service.description}</p>
            <div className="sd-actions">
              <a href="#service-enquiry" className="sd-btn sd-btn-primary">Get started →</a>
              <Link to="/contact" className="sd-btn sd-btn-ghost">Contact us</Link>
            </div>
          </div>

          <nav className="sd-glance" aria-label="On this page">
            <div className="sd-emblem"><Icon d={path} /></div>
            <a href="#offer">What we offer <span>→</span></a>
            <a href="#process">How the process works <span>→</span></a>
            <a href="#documents">Documents you may need <span>→</span></a>
            <a href="#faqs">Common questions <span>→</span></a>
          </nav>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="sd-section sd-overview">
        <div className="container">
          <h2 className="reveal">How we can assist you</h2>
          <p className="reveal reveal-delay-1">{content.intro}</p>
        </div>
      </section>

      {/* ── OFFER + AUDIENCE ── */}
      <section className="sd-section sd-anchor" id="offer">
        <div className="container sd-bento">
          <article className="sd-box reveal">
            <header><i><Icon d={icons.list} /></i><h2>What we offer</h2></header>
            <ul className="sd-offers">
              {content.offerings.map((item) => (
                <li key={item}><Icon d={icons.check} />{item}</li>
              ))}
            </ul>
          </article>

          <article className="sd-box sd-box-dark reveal reveal-delay-1">
            <header><i><Icon d={icons.users} /></i><h2>Who can benefit</h2></header>
            <ul className="sd-audience">
              {content.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="sd-section sd-process sd-anchor" id="process">
        <div className="container">
          <h2 className="sd-title reveal">How the process works</h2>
          <ol className="sd-timeline">
            {content.process.map((item, i) => (
              <li key={item} className={`reveal reveal-delay-${(i % 4) + 1}`}>
                <span>{i + 1}</span>
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── DOCUMENTS ── */}
      <section className="sd-section sd-anchor" id="documents">
        <div className="container">
          <h2 className="sd-title reveal">Documents you may need</h2>
          <ul className="sd-docs">
            {content.documents.map((item, i) => (
              <li key={item} className={`reveal reveal-delay-${(i % 3) + 1}`}>
                <i><Icon d={icons.doc} /></i>{item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sd-section sd-faqs sd-anchor" id="faqs">
        <div className="container sd-faq-grid">
          <h2 className="sd-title reveal">Frequently asked questions</h2>
          <div>
            {content.faqs.map(([question, answer]) => (
              <details className="sd-faq reveal" key={question}>
                <summary>
                  {question}
                  <span className="sd-plus" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENQUIRY ── */}
      <section className="sd-enquiry sd-anchor" id="service-enquiry">
        <div className="container sd-enquiry-grid">
          <div className="sd-pitch reveal-left">
            <h2>Let's discuss your requirements</h2>
            <p>
              Interested in {service.name.toLowerCase()}? Share your details
              and our team will get in touch to discuss the right path forward.
            </p>
            <ul>
              {["We respond within 24 hours", "No commitment required", "Free initial consultation", "End-to-end guidance"].map((t) => (
                <li key={t}><i><Icon d={icons.check} /></i>{t}</li>
              ))}
            </ul>
          </div>

          <div className="sd-form-card reveal-right">
            <h2>Service enquiry</h2>
            <p className="sd-about">Enquiring about: <strong>{service.name}</strong></p>

            <form className="sd-form" onSubmit={handleSubmit} noValidate>

              <div className="sd-row">
                <div className="sd-field">
                  <label htmlFor="eq-name">Full Name *</label>
                  <input
                    id="eq-name" name="name" type="text"
                    value={form.name} onChange={handleChange}
                    placeholder="Your full name"
                    minLength="2" maxLength="150" required
                  />
                </div>
                <div className="sd-field">
                  <label htmlFor="eq-phone">Mobile Number *</label>
                  <input
                    id="eq-phone" name="phone" type="tel"
                    value={form.phone} onChange={handleChange}
                    placeholder="Your mobile number"
                    pattern="[0-9+\-\s]{10,15}" required
                  />
                </div>
              </div>

              <div className="sd-field">
                <label htmlFor="eq-email">Email Address</label>
                <input
                  id="eq-email" name="email" type="email"
                  value={form.email} onChange={handleChange}
                  placeholder="Your email address"
                />
              </div>

              <div className="sd-field">
                <label htmlFor="eq-message">Your Requirements *</label>
                <textarea
                  id="eq-message" name="message" rows="4"
                  value={form.message} onChange={handleChange}
                  placeholder="Briefly describe what assistance you need…"
                  required
                />
              </div>

              <label className="sd-consent">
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
                <p role="status" aria-live="polite" className={`sd-status ${status.type}`}>
                  {status.text}
                </p>
              )}

              <button
                type="submit"
                className="sd-btn sd-btn-primary sd-submit"
                disabled={loading || !consent}
              >
                {loading ? "Submitting…" : "Submit enquiry →"}
              </button>

            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ServiceDetails;