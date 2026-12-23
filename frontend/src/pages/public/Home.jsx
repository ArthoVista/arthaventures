import { Link } from "react-router-dom";
import { useReveal } from "../../hooks/useReveal";
import "./Home.css";

const audiences = [
  {
    number: "01",
    title: "Startups",
    description:
      "Business setup, registrations, government schemes, funding and certifications — from day one.",
  },
  {
    number: "02",
    title: "MSMEs",
    description:
      "Compliance, company registrations, financial guidance and growth support for established businesses.",
  },
  {
    number: "03",
    title: "NGOs & Trusts",
    description:
      "Registration, statutory compliance, certifications and assistance with eligible grants.",
  },
];

const services = [
  ["01", "Business Registration",       "Business setup, company registration and structuring.", "/services/business-registration"],
  ["02", "Legal & Protection",           "Legal documentation and business protection support.", "/services/legal-protection"],
  ["03", "Certifications & Compliance",  "Business certifications and regulatory compliance.", "/services/certifications-compliance"],
  ["04", "Government Grants & Funding",  "Guidance on government schemes, subsidies and funding.", "/services/funding-solutions"],
  ["05", "Business Finance & Loans",     "Assistance with business finance and loan facilitation.", "/services/business-finance-loans"],
  ["06", "Digital Services",             "Digital solutions to strengthen your business presence.", "/services/digital-services"],
  ["07", "GST & Tax Compliance",         "GST registration, filing and tax-related compliance support.", "/services/gst-tax-compliance"],
];

const marqueeItems = [
  "Business Registration", "Government Funding", "MSME Support",
  "GST Compliance", "Certifications", "Digital Growth", "Legal Protection",
  "Business Finance", "Startup Advisory", "Tax Filing",
];

function Home() {
  useReveal();

  return (
    <main>
      {/* ── HERO ── */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-content">
            <div className="home-hero-eyebrow">
              <span className="hero-eyebrow-dot" />
              Your Business Growth Partner
            </div>
            <h1>
              From where you are…
              <span className="hero-accent">We take you up to ₹50 Cr.</span>
            </h1>
            <p>
              Business guidance for registrations, certifications, government
              schemes, funding and digital growth — all under one roof.
            </p>
            <div className="home-hero-actions">
              <Link to="/services" className="btn btn-primary">
                Explore Our Services
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Talk to Our Team
              </Link>
            </div>
          </div>

          <div className="home-hero-visual">
            <img
              src="/images/Artha-Ventures-logo.png"
              alt="Artha Ventures"
            />
            <div className="hero-visual-tags">
              <span className="hero-tag">Funding</span>
              <span className="hero-tag">Certifications</span>
              <span className="hero-tag">Digital</span>
              <span className="hero-tag">Compliance</span>
              <span className="hero-tag">Registrations</span>
            </div>
            <div className="hero-stats-strip">
              <div className="hero-stat-item">
                <strong>500+</strong>
                <span>Businesses</span>
              </div>
              <div className="hero-stat-item">
                <strong>₹50Cr+</strong>
                <span>Funding</span>
              </div>
              <div className="hero-stat-item">
                <strong>6+ Yrs</strong>
                <span>Legacy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="home-marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* ── INTRO STATEMENT ── */}
      <section className="home-intro">
        <div className="container">
          <h2 className="section-title intro-title reveal">
            Turning business aspirations into{" "}
            <span className="intro-accent">Opportunities.</span>
          </h2>
          <p className="intro-desc reveal reveal-delay-2">
            Every business has a different starting point and a different
            ambition. Artha Ventures brings together business support
            services to help entrepreneurs navigate registrations, compliance,
            funding and growth.
          </p>
        </div>
      </section>

      {/* ── AUDIENCES ── */}
      <section className="section home-audiences">
        <div className="container">
          <span className="section-label reveal">Who We Serve</span>
          <h2 className="section-title reveal reveal-delay-1">Solutions for Every Business</h2>
          <p className="section-description reveal reveal-delay-2">
            Different businesses. Different requirements. Support across every
            stage of the journey.
          </p>

          <div className="audience-grid">
            {audiences.map((item, i) => (
              <article
                className={`audience-card reveal reveal-delay-${i + 1}`}
                key={item.number}
              >
                <span className="audience-num">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to="/services">Explore Services →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section home-services">
        <div className="container">
          <div className="home-section-heading reveal">
            <div>
              <span className="section-label">What We Do</span>
              <h2 className="section-title">Our Service Areas</h2>
              <p className="section-description">
                Explore business support across key areas.
              </p>
            </div>
            <Link to="/services" className="service-view-all">
              View All Services →
            </Link>
          </div>

          <div className="home-service-grid">
            {services.map(([number, title, description, slug], i) => (
              <article
                className={`home-service-item reveal reveal-delay-${(i % 3) + 1}`}
                key={number}
              >
                <span className="service-item-num">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link to={slug}>Learn More →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE WORK ── */}
      <section className="home-approach">
        <div className="container home-approach-inner">
          <div className="home-approach-heading">
            <span className="section-label reveal">How We Work</span>
            <h2 className="section-title reveal reveal-delay-1">
              The right guidance makes all the difference.
            </h2>
            <p className="section-description reveal reveal-delay-2">
              A clear, structured process so you always know the next step.
            </p>
          </div>

          <div className="approach-steps">
            {[
              ["01", "Understand",  "We learn your business requirements and goals."],
              ["02", "Identify",    "We map the right services and opportunities."],
              ["03", "Guide",       "We walk you through every required process."],
              ["04", "Support",     "We stay with you through every next step."],
            ].map(([num, title, text], i) => (
              <div className={`approach-step reveal reveal-delay-${i + 1}`} key={num}>
                <span className="approach-step-num">{num}</span>
                <p><strong>{title}</strong>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="home-cta">
        <div className="container">
          <div className="home-cta-inner reveal">
            <div className="home-cta-text">
              <h2>Have a business goal in mind?</h2>
              <p>Tell us what you need. Let's explore how we can help.</p>
            </div>
            <div className="home-cta-actions">
              <Link to="/contact" className="btn btn-primary">
                Get in Touch →
              </Link>
              <Link to="/services" className="cta-btn-secondary">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
