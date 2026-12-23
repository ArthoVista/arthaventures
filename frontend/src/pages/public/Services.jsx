import { Link } from "react-router-dom";
import { useReveal } from "../../hooks/useReveal";
import "./Services.css";

export const servicesData = [
  { id: 1, name: "Business Registration",        slug: "business-registration",   description: "Business setup, company registration and choosing the right structure." },
  { id: 2, name: "Legal & Protection",            slug: "legal-protection",         description: "Essential legal documentation and business protection requirements." },
  { id: 3, name: "Certifications & Compliance",   slug: "certifications-compliance",description: "Navigate certifications and regulatory compliance for your business." },
  { id: 4, name: "Government Grants & Funding",   slug: "funding-solutions",        description: "Explore government schemes, subsidies and funding opportunities." },
  { id: 5, name: "Business Finance & Loans",      slug: "business-finance-loans",   description: "Assistance exploring business finance options and loan opportunities." },
  { id: 6, name: "Digital Services",              slug: "digital-services",         description: "Build and strengthen your business presence through digital solutions." },
  { id: 7, name: "GST & Tax Compliance",          slug: "gst-tax-compliance",       description: "GST registration, filing and essential tax compliance requirements." },
];

/* Visual-only settings, kept apart so servicesData stays unchanged */
const visuals = {
  "business-registration": {
    accent: "#D4621A",
    icon: <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4" />,
  },
  "legal-protection": {
    accent: "#3B5BDB",
    icon: <path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6l8-3zM8.500 12l2.500 2.500 4.500-5" />,
  },
  "certifications-compliance": {
    accent: "#0F8B7E",
    icon: <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.500 14l-1.500 7 5-3 5 3-1.500-7M9.500 9l2 2 3-3.500" />,
  },
  "funding-solutions": {
    accent: "#B7791F",
    icon: <path d="M3 9l9-6 9 6H3zM5 9v9M9.700 9v9M14.300 9v9M19 9v9M3 21h18" />,
  },
  "business-finance-loans": {
    accent: "#2F855A",
    icon: <path d="M3 17l6-6 4 4 8-8M15 7h6v6M3 21h18" />,
  },
  "digital-services": {
    accent: "#7048C6",
    icon: <path d="M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5zM8 20h8M12 16v4M10 8l-2 2 2 2M14 8l2 2-2 2" />,
  },
  "gst-tax-compliance": {
    accent: "#C2416B",
    icon: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 15l6-7M9.500 8.500h.01M14.500 14.500h.01" />,
  },
};

function Icon({ slug }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {visuals[slug].icon}
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/* Spotlight follows the cursor. Writes CSS variables directly, so no re-renders. */
function trackPointer(e) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}

function Services() {
  useReveal();

  return (
    <main className="svc-page">
      <section className="svc-hero" onPointerMove={trackPointer}>
        <div className="svc-aurora" aria-hidden="true"><i /><i /><i /></div>

        <div className="container svc-hero-inner">
          <div className="svc-hero-copy">
            <h1 className="reveal">
              <span>Our Services,</span>
              <span className="svc-shine">built around your business</span>
            </h1>
            <p className="reveal reveal-delay-1">
              Practical business solutions to help you start, strengthen and grow.
            </p>
            <div className="svc-hero-actions reveal reveal-delay-2">
              <a href="#all-services" className="svc-btn svc-btn-primary">Explore services <Arrow /></a>
              <Link to="/contact" className="svc-btn svc-btn-ghost">Talk to our team</Link>
            </div>
          </div>

          {/* Orbit: all services circling the business */}
          <div className="svc-orbit">
            <div className="svc-core">Your<br />business</div>
            <ul className="svc-ring">
              {servicesData.map((s, i) => (
                <li key={s.id} style={{ "--a": `${(360 / servicesData.length) * i}deg`, "--accent": visuals[s.slug].accent }}>
                  <Link to={`/services/${s.slug}`} className="svc-node" aria-label={s.name}>
                    <Icon slug={s.slug} />
                    <span>{s.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Scrolling strip; the second copy is only for the seamless loop */}
      <div className="svc-marquee" aria-hidden="true">
        <div className="svc-marquee-track">
          {[...servicesData, ...servicesData].map((s, i) => (
            <span key={i}>{s.name}</span>
          ))}
        </div>
      </div>

      <section className="section svc-list" id="all-services">
        <div className="container">
          <header className="svc-heading reveal">
            <h2>What do you need help with?</h2>
            <p>Pick a service to see how we can support you.</p>
          </header>

          <div className="svc-grid">
            {servicesData.map((service, i) => (
              <div className={`svc-cell reveal reveal-delay-${(i % 3) + 1}`} key={service.id}>
                <article
                  className="svc-card"
                  style={{ "--accent": visuals[service.slug].accent }}
                  onPointerMove={trackPointer}
                >
                  <div className="svc-watermark" aria-hidden="true"><Icon slug={service.slug} /></div>
                  <div className="svc-icon"><Icon slug={service.slug} /></div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <Link to={`/services/${service.slug}`} className="svc-link">
                    Explore service
                    <span><Arrow /></span>
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="svc-cta reveal" onPointerMove={trackPointer}>
            <div className="svc-rings" aria-hidden="true"><i /><i /><i /></div>
            <h2>Looking for the right solution for your business?</h2>
            <p>Tell us what you need. Our team will help you explore the right solutions.</p>
            <Link to="/contact" className="svc-btn svc-btn-primary">Ask us now <Arrow /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;