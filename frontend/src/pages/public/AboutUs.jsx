import { Link } from "react-router-dom";
import "./AboutUs.css";

/*  ICONS  */
const IconDocument = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" /> <path d="M8 13h8M8 17h5" /> </svg>
);

const IconBadge = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="9" r="6" /> <path d="M8.5 14 7 22l5-3 5 3-1.5-8" /> </svg>
);

const IconFunding = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 10h18L12 4z" /> <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" /> <path d="M3 21h18" /></svg>
);

const IconGrowth = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 17 6-6 4 4 8-8" /> <path d="M15 7h6v6" /> </svg>
);

const IconTarget = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" /> <circle cx="12" cy="12" r="5" />  <circle cx="12" cy="12" r="1" /> </svg>
);

const IconEye = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /> <circle cx="12" cy="12" r="3" /></svg>
);

/*  DATA  */
const pillars = [
  {
    icon: <IconDocument />,
    title: "Business Registration",
    text: "Company, LLP, Udyam, GST and other registrations handled end to end, so you can start operating without paperwork delays.",
  },
  {
    icon: <IconBadge />,
    title: "Certifications & Compliance",
    text: "ISO, trademark, licences and ongoing compliance support that builds credibility with customers, lenders and government bodies.",
  },
  {
    icon: <IconFunding />,
    title: "Government Funding & Loans",
    text: "Guidance on eligible schemes, subsidies and MSME loans, plus help preparing documents that give your application the best chance.",
  },
  {
    icon: <IconGrowth />,
    title: "Digital Growth",
    text: "Websites, online presence and marketing support that help small businesses reach new customers and grow sustainably.",
  },
];

const values = [
  {
    title: "Transparency",
    text: "Clear timelines, honest advice and no hidden charges at any stage.",
  },
  {
    title: "One-Stop Support",
    text: "Registration, funding and growth under one roof instead of multiple consultants.",
  },
  {
    title: "Expert Guidance",
    text: "A team that understands MSME policies, schemes and documentation in depth.",
  },
  {
    title: "Client First",
    text: "Every recommendation is based on what genuinely suits your business.",
  },
];

const process = [
  {
    step: "01",
    title: "Share Your Requirement",
    text: "Submit an enquiry for the service you need.",
  },
  {
    step: "02",
    title: "Expert Consultation",
    text: "Our team understands your business and suggests the right path.",
  },
  {
    step: "03",
    title: "Documentation & Filing",
    text: "We prepare, verify and submit everything on your behalf.",
  },
];

// Replace with real numbers
const stats = [
  { value: "500+", label: "Businesses Supported" },
  { value: "50Cr+", label: "Funding Facilitated" },
  { value: "6+", label: "Years Legacy" },
  { value: "98%", label: "Client Satisfaction" },
];

function AboutUs() {
  return (
    <main>
      {/* HERO */}
      <section className="about-hero">
        <div className="container">
          {/* <span className="section-label">ABOUT ARTHA VENTURES</span> */}
          <h1 className="section-title">
            Helping MSMEs and startups build, fund and grow with confidence
          </h1>
          <p className="section-description">
            Artha Ventures is a business support partner for entrepreneurs
            across India. From your first registration to government funding
            and digital growth, we make every step simpler, faster and
            clearer.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="container about-story">
          <div className="about-story-text">
            {/* <span className="section-label">WHO WE ARE</span> */}
            <h2 className="section-title">
              Your partner through every stage of business
            </h2>
            <p className="section-description">
              Starting and running a small business in India means dealing
              with registrations, compliance, certifications and funding
              applications, often spread across multiple offices and
              consultants. Many promising businesses lose time and
              opportunities simply because the process feels complicated.
            </p>
            <p className="section-description">
              Artha Ventures was created to change that. We bring every
              essential business service together in one place, backed by a
              team that understands MSME policies and government schemes, so
              entrepreneurs can focus on building their business while we
              handle the process.
            </p>
          </div>

          <div className="about-story-card">
            <h3>Why entrepreneurs choose us</h3>
            <ul>
              <li>End-to-end support under one roof</li>
              <li>Guidance on government schemes and subsidies</li>
              <li>Transparent process with online enquiry tracking</li>
              <li>Dedicated support for MSMEs and startups</li>
            </ul>
            <Link to="/services" className="btn btn-primary">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="section about-mv-section">
        <div className="container about-mv-grid">
          <article className="about-mv-card">
            <span className="about-mv-icon">
              <IconTarget />
            </span>
            <h3>Our Mission</h3>
            <p>
              To simplify entrepreneurship by giving MSMEs and startups
              reliable, transparent and affordable access to registration,
              compliance, funding and growth services.
            </p>
          </article>

          <article className="about-mv-card">
            <span className="about-mv-icon">
              <IconEye />
            </span>
            <h3>Our Vision</h3>
            <p>
              To become India's most trusted growth partner for small
              businesses, helping every entrepreneur turn an idea into a
              compliant, funded and thriving enterprise.
            </p>
          </article>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section">
        <div className="container">
          <div className="about-heading-center">
            {/* <span className="section-label">WHAT WE DO</span> */}
            <h2 className="section-title">Complete support for your business</h2>
            <p className="section-description">
              Four focus areas that cover the full business lifecycle.
            </p>
          </div>

          <div className="about-pillars">
            {pillars.map((item) => (
              <article className="about-pillar" key={item.title}>
                <span className="about-pillar-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="container about-stats-grid">
          {stats.map((item) => (
            <div className="about-stat" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container">
          <div className="about-heading-center">
            {/* <span className="section-label">HOW WE WORK</span> */}
            <h2 className="section-title">A simple, guided process</h2>
          </div>

          <div className="about-process">
            {process.map((item) => (
              <article className="about-process-step" key={item.step}>
                <span className="about-step-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section about-values-section">
        <div className="container">
          <div className="about-heading-center">
            {/* <span className="section-label">OUR VALUES</span> */}
            <h2 className="section-title">What we stand for</h2>
          </div>

          <div className="about-values">
            {values.map((item) => (
              <article className="about-value" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="about-cta">
            <div>
              <h2>Ready to take your business forward?</h2>
              <p>
                Tell us what you need and our team will guide you through the
                next steps.
              </p>
            </div>
            <div className="about-cta-actions">
              <Link to="/services" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/contact" className="btn about-btn-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutUs;