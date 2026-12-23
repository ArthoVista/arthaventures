import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const services = [
  { name: "Business Registration",       slug: "business-registration",     accent: "#D4621A", icon: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4" },
  { name: "Legal & Protection",          slug: "legal-protection",          accent: "#3B5BDB", icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6l8-3zM8.500 12l2.500 2.500 4.500-5" },
  { name: "Certifications & Compliance", slug: "certifications-compliance", accent: "#0F8B7E", icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.500 14l-1.500 7 5-3 5 3-1.500-7M9.500 9l2 2 3-3.500" },
  { name: "Government Grants & Funding", slug: "funding-solutions",         accent: "#B7791F", icon: "M3 9l9-6 9 6H3zM5 9v9M9.700 9v9M14.300 9v9M19 9v9M3 21h18" },
  { name: "Business Finance & Loans",    slug: "business-finance-loans",    accent: "#2F855A", icon: "M3 17l6-6 4 4 8-8M15 7h6v6M3 21h18" },
  { name: "Digital Services",            slug: "digital-services",          accent: "#7048C6", icon: "M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5zM8 20h8M12 16v4M10 8l-2 2 2 2M14 8l2 2-2 2" },
  { name: "GST & Tax Compliance",        slug: "gst-tax-compliance",        accent: "#C2416B", icon: "M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 15l6-7M9.500 8.500h.01M14.500 14.500h.01" },
];

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services", dropdown: true },
];

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);
  const listRef = useRef(null);
  const pillRef = useRef(null);
  const { pathname } = useLocation();

  const closeAll = () => {
    setMenuOpen(false);
    setDropOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close menus on route change (including browser back) */
  useEffect(closeAll, [pathname]);

  /* Escape closes; rotating or widening the screen closes the mobile menu */
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeAll();
    const wide = window.matchMedia("(min-width: 901px)");
    const onWide = (e) => e.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  /* stop the page scrolling behind the mobile menu */
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* slide the highlight to the hovered link, else the current page */
  useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    const move = () => {
      const target =
        (hovered && list.querySelector(`[data-key="${hovered}"]`)) ||
        list.querySelector("[data-key]:has(> a.active)");
      pill.style.opacity = target ? 1 : 0;
      if (!target) return;
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.transform = `translateX(${target.offsetLeft}px)`;
    };
    move();
    const observer = new ResizeObserver(move);
    observer.observe(list);
    return () => observer.disconnect();
  }, [hovered, pathname]);

  const mouseOnly = (fn) => (e) => e.pointerType === "mouse" && fn();

  return (
    <header className={`nv-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
      <div className="nv-bar">
        <Link to="/" className="nv-brand" onClick={closeAll}>
          <img src="/images/Artha-Ventures-logo.webp" alt="Artha Ventures" />
        </Link>

        <button
          className="nv-burger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="nv-menu"
        >
          <span /><span /><span />
        </button>

        <nav id="nv-menu" className="nv-nav">
          <ul className="nv-list" ref={listRef} onPointerLeave={() => setHovered(null)}>
            <li className="nv-pill" ref={pillRef} aria-hidden="true" />
            {links.map(({ to, label, dropdown }, i) => (
              <li
                key={to}
                data-key={to}
                className={`nv-item${dropdown && dropOpen ? " is-expanded" : ""}`}
                style={{ "--i": i }}
                onPointerEnter={mouseOnly(() => { setHovered(to); if (dropdown) setDropOpen(true); })}
                onPointerLeave={mouseOnly(() => { if (dropdown) setDropOpen(false); })}
                onBlur={(e) => { if (dropdown && !e.currentTarget.contains(e.relatedTarget) && !menuOpen) setDropOpen(false); }}
              >
                <NavLink to={to} end={to === "/"} className="nv-link" onClick={closeAll}>{label}</NavLink>

                {dropdown && (
                  <>
                    <button
                      className="nv-chevron"
                      onClick={() => setDropOpen((o) => !o)}
                      aria-label="Show all services"
                      aria-expanded={dropOpen}
                    >
                      <Icon d="M6 9l6 6 6-6" />
                    </button>

                    <div className="nv-drop">
                      <ul>
                        {services.map((s, n) => (
                          <li key={s.slug} style={{ "--accent": s.accent, "--n": n }}>
                            <NavLink to={`/services/${s.slug}`} onClick={closeAll}>
                              <i><Icon d={s.icon} /></i>
                              {s.name}
                            </NavLink>
                          </li>
                        ))}
                        <li className="nv-all" style={{ "--n": services.length }}>
                          <Link to="/services" onClick={closeAll}>View all services →</Link>
                        </li>
                      </ul>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          <Link to="/contact" className="nv-cta" style={{ "--i": links.length }} onClick={closeAll}>
            Contact Us <Icon d="M5 12h14M13 6l6 6-6 6" />
          </Link>
        </nav>
      </div>
    </header>
  );
}