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

function Services() {
  useReveal();

  return (
    <main>
      <section className="services-hero">
        <div className="container">
          <span className="section-label reveal">What We Offer</span>
          <h1 className="section-title reveal reveal-delay-1">Our Services</h1>
          <p className="section-description reveal reveal-delay-2">
            Practical business solutions to help you start, strengthen and grow.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {servicesData.map((service, i) => (
              <article
                className={`service-card reveal reveal-delay-${(i % 3) + 1}`}
                key={service.id}
              >
                <span className="service-card-num">0{service.id}</span>
                <h2>{service.name}</h2>
                <p>{service.description}</p>
                <Link to={`/services/${service.slug}`} className="service-link">
                  Explore Service →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-cta reveal">
            <span className="section-label">Let's Get Started</span>
            <h2>Looking for the right solution for your business?</h2>
            <p>
              Tell us what you need. Our team will help you explore the right
              solutions.
            </p>
            <Link to="/contact" className="service-link">Ask Us Now →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
