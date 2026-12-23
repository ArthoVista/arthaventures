import { Link } from "react-router-dom";
import "./Services.css";

export const servicesData = [
  {
    id: 1,
    name: "Business Registration",
    // category: "BUSINESS SETUP",
    slug: "business-registration",
    description: "Get assistance with business setup, company registration and choosing the right business structure.",
  },
  {
    id: 2,
    name: "Legal & Protection",
    // category: "LEGAL SERVICES",
    slug: "legal-protection",
    description: "Get support with essential legal documentation and business protection requirements.",
  },
  {
    id: 3,
    name: "Certifications & Compliance",
    // category: "CERTIFICATIONS",
    slug: "certifications-compliance",
    description: "Navigate certifications and regulatory compliance requirements for your business.",
  },
  {
    id: 4,
    name: "Government Grants & Funding",
    // category: "GOVERNMENT SCHEMES",
    slug: "funding-solutions",
    description: "Explore relevant government schemes, subsidies and funding opportunities for your business.",
  },
  {
    id: 5,
    name: "Business Finance & Loans",
    // category: "FINANCIAL SOLUTIONS",
    slug: "business-finance-loans",
    description: "Get assistance in exploring business finance options and suitable loan opportunities.",
  },
  {
    id: 6,
    name: "Digital Services",
    // category: "DIGITAL SOLUTIONS",
    slug: "digital-services",
    description: "Build and strengthen your business presence through practical digital solutions.",
  },
  {
    id: 7,
    name: "GST & Tax Compliance",
    // category: "TAXATION",
    slug: "gst-tax-compliance",
    description:"Get support with GST registration, filing and essential tax compliance requirements.",
  },
];

function Services() {
  return (
    <main>
      <section className="services-hero">
        <div className="container">
          {/* <span className="section-label">WHAT WE OFFER</span> */}
          <h1 className="section-title">Our Services</h1>
          <p className="section-description">Practical business solutions to help you start, strengthen and grow your business. </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-grid">
            {servicesData.map((service) => (
              <article className="service-card" key={service.id}>
                <span className="service-category"> {service.category}</span>
                <h2>{service.name}</h2>
                <p>{service.description}</p>
                <Link to={`/services/${service.slug}`} className="service-link">  Explore Service → </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-cta">
            {/* <span className="section-label">LET'S GET STARTED</span> */}
            <h2>Looking for the right solution for your business?</h2>
            <p>
              Tell us what you need. Our team will help you
              explore the right solutions for your business.
            </p>
            <Link to="/Contact" className="service-link">Ask Us Now →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;