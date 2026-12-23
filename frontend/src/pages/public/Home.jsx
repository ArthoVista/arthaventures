import { Link } from "react-router-dom";
import "./Home.css";

const audiences = [
  {
    number: "01",
    title: "Startups",
    description:
      "Support with business setup, registrations, government schemes, funding and certifications.",
  },
  {
    number: "02",
    title: "MSMEs",
    description:
      "Business compliance, company registrations, financial guidance and growth support.",
  },
  {
    number: "03",
    title: "NGOs & Trusts",
    description:
      "Registration, statutory compliance, certifications and assistance with eligible grants.",
  },
];

const services = [
  ["01", "Business Registration", "Business setup, company registration and business structuring."],
  ["02", "Legal & Protection", "Legal documentation and business protection support."],
  ["03", "Certifications & Compliance", "Business certifications and regulatory compliance assistance."],
  ["04", "Government Grants & Funding", "Guidance on government schemes, subsidies and funding opportunities."],
  ["05", "Business Finance & Loans", "Assistance with business finance and loan facilitation."],
  ["06", "Digital Services", "Digital solutions to strengthen your business presence."],
  ["07", "GST & Tax Compliance", "GST registration, filing and tax-related compliance support."],
];

function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-content">
            <h1>
              From where you are...
              <span>We take you up to ₹50 Cr.</span>
            </h1>
            <span className="section-label">YOUR BUSINESS GROWTH PARTNER</span>
            <p>
              Business guidance and support for registrations,
              certifications, government schemes, funding and digital growth.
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
            <div className="hero-visual-caption">
              <span>FUNDING</span>
              <span>CERTIFICATIONS</span>
              <span>DIGITAL</span>
            </div>
          </div>
        </div>
      </section>

      
<section className="section home-intro">
  <div className="container">
    <h2 className="section-title intro-title">
      Turning business aspirations into {"\n"}
      <span>Opportunities...</span>
    </h2>

    <p className="section-description intro-description">
      Every business has a different starting point and a different
      ambition. Artha Ventures brings together business support
      services to help entrepreneurs and organisations navigate
      registrations, compliance, funding opportunities and growth.
    </p>
  </div>
</section>


      <section className="section home-audiences">
        <div className="container">
          {/* <span className="section-label">WHO WE SERVE</span> */}
          <h2 className="section-title">Solutions for Every Business</h2>
          <p className="section-description">
            Different businesses. Different requirements. Support across
            different stages of the business journey.
          </p>

          <div className="audience-grid">
            {audiences.map((item) => (
              <article className="audience-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to="/services">Explore Services →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-services">
        <div className="container">
          <div className="home-section-heading">
            <div>
              {/* <span className="section-label">WHAT WE DO</span> */}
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
            {services.map(([number, title, description]) => (
              <article className="home-service-item" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link to="/services">Learn More →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-approach">
        <div className="container home-approach-grid">
          <div>
            <h2 className="section-title">
              The right guidance makes a difference.
            </h2>
          </div>
          <div className="approach-points">
            <p><strong>01.</strong> Understand your business requirements.</p>
            <p><strong>02.</strong> Identify relevant services and opportunities.</p>
            <p><strong>03.</strong> Guide you through the required process.</p>
            <p><strong>04.</strong> Support you through the next steps.</p>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta-inner">
          <div>
            {/* <span className="section-label">LET'S GET STARTED</span> */}
            <h2>Have a business goal in mind?</h2>
            <p>Tell us what you need. Let's explore how we can help.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Get in Touch →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
