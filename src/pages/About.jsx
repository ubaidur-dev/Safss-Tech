import { Link } from "react-router-dom";
import HeroCanvas from "../components/HeroCanvas";
import CtaBand from "../components/CtaBand";
import { ArrowIcon } from "../components/icons";
import usePageMeta from "../hooks/usePageMeta";

const SECTORS = [
  { img: "sector-government.jpg", alt: "Government building", label: "Government & Public Sector", path: "M3 21H21M4 21V8L12 3L20 8V21M9 21V14H15V21" },
  { img: "sector-corporate.jpg", alt: "Corporate enterprise office", label: "Corporate & Enterprises", rect: true },
  { img: "sector-realestate.jpg", alt: "Housing society and real estate development", label: "Housing & Real Estate", path: "M3 11L12 4L21 11M5 10V20H19V10" },
  { img: "sector-banking.jpg", alt: "Retail and commercial banking business", label: "Retail & Commercial", path: "M3 9H21L19 20H5L3 9Z" },
  { img: "sector-industrial.jpg", alt: "Industrial and manufacturing facility", label: "Industrial & Manufacturing", path: "M3 21H21M5 21V11L10 8V21M10 21V5L14 3V21M14 21V13L19 11V21" },
  { img: "sector-education.jpg", alt: "Education and healthcare institution", label: "Education & Healthcare", path: "M12 3L20 7V12C20 17 16.5 20 12 21C7.5 20 4 17 4 12V7L12 3Z" },
];

function SectorIcon({ s }) {
  if (s.rect) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="7" width="18" height="14" rx="1" />
        <path d="M8 7V4H16V7" />
      </svg>
    );
  }
  if (s.label === "Retail & Commercial") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={s.path} />
        <path d="M8 9V5H16V9" />
      </svg>
    );
  }
  if (s.label === "Education & Healthcare") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={s.path} />
        <path d="M9 12L11 14L15 10" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={s.path} />
    </svg>
  );
}

const SERVICES_TOP = [
  { img: "cctv-security-camera.jpg", alt: "CCTV security camera", title: "Security Solutions", text: "Advanced surveillance and security systems protecting residential, commercial and industrial premises with round-the-clock monitoring." },
  { img: "it-networking.jpg", alt: "IT engineer checking network servers in a data center", title: "IT & Networking", text: "Robust networking and IT infrastructure for secure connectivity, scalability and reliable performance as your business grows." },
  { img: "power-lines.jpg", alt: "Electric power lines and perimeter infrastructure", title: "Electric Fencing & Automation", text: "Perimeter protection, automated gates and access control for residential, commercial, industrial and high-security sites." },
  { img: "jammer.png", alt: "Digital anti-drone jamming system module", title: "Jammer & Drone Technology", text: "Jammer and drone systems for surveillance, threat detection and controlled airspace at sensitive and critical sites." },
  { img: "connected-car.jpg", alt: "Connected car with vehicle tracking technology", title: "Vehicle Security & Tracking", text: "Real-time location tracking, theft prevention, route optimization and performance monitoring for fleets and personal vehicles." },
  { img: "electrician.jpg", alt: "Electrician working on a switchboard", title: "Lighting & Electrical", text: "Installation, upgrading and maintenance of indoor/outdoor lighting, power distribution and control systems." },
];

const SERVICES_BOTTOM = [
  { img: "construction.jpg", alt: "Construction site management and cost estimation", title: "Construction & Civil Works", text: "End-to-end construction and civil works: planning, design, structural work, renovations and site improvements." },
  { img: "service-1.jpeg", alt: "On-site technical support engineer", title: "Support Services", text: "On-site and remote technical support, issue resolution and regular system checks for everything we deliver." },
  { img: "service-4.jpeg", alt: "Maintenance and equipment support", title: "Maintenance Services", text: "Sourcing, supply and long-term support for products and equipment with preventive and corrective maintenance." },
];

export default function Home() {
  usePageMeta(
    "Home | SAFSS Tech",
    "SAFSS Tech: System Automation and Fort Security Services. Integrated security, automation, IT networking and infrastructure solutions across Pakistan."
  );

  return (
    <>
      <section className="hero">
        <div className="cinema-bg"><img src="/img/cctv-security-camera.jpg" alt="Advanced CCTV security camera monitoring a city skyline" /></div>
        <div className="cinema-scrim"></div>
        <HeroCanvas />
        <div className="container">
          <div className="reveal-left" data-anim style={{ maxWidth: 800 }}>
            <h1>Connected. Protected. <span>Secured.</span></h1>
            <p className="hero-lead">SAFSS Tech delivers integrated security, automation and IT infrastructure solutions for government, corporate, industrial and commercial clients across Pakistan, engineered for reliability, innovation and long-term value.</p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start Your Journey Today
                <ArrowIcon />
              </Link>
              <Link to="/services" className="btn btn-ghost">Explore Services</Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat"><b data-count="9" data-suffix="+">0</b><span>CORE SERVICE LINES</span></div>
              <div className="hero-stat"><b data-count="24" data-suffix="/7">0</b><span>MONITORING &amp; SUPPORT</span></div>
              <div className="hero-stat"><b data-count="6" data-suffix="+">0</b><span>INDUSTRY SECTORS SERVED</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="marquee">
          <div className="marquee-track">
            <span>GOVERNMENT &amp; PUBLIC SECTOR</span>
            <span>CORPORATE ENTERPRISES</span>
            <span>HOUSING SOCIETIES &amp; REAL ESTATE</span>
            <span>RETAIL &amp; COMMERCIAL</span>
            <span>INDUSTRIAL &amp; MANUFACTURING</span>
            <span>EDUCATION &amp; HEALTHCARE</span>
            <span>GOVERNMENT &amp; PUBLIC SECTOR</span>
            <span>CORPORATE ENTERPRISES</span>
            <span>HOUSING SOCIETIES &amp; REAL ESTATE</span>
            <span>RETAIL &amp; COMMERCIAL</span>
            <span>INDUSTRIAL &amp; MANUFACTURING</span>
            <span>EDUCATION &amp; HEALTHCARE</span>
          </div>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="section-head center reveal" data-anim>
            <h2>Elevate your business value through technology, automation &amp; security</h2>
            <p>From advanced surveillance and IT networking to electric fencing, drone technology, vehicle tracking and full-scale construction, one partner for every system.</p>
          </div>

          <div className="grid grid-3 stagger">
            {SERVICES_TOP.map((s, i) => (
              <div className="card reveal-flip" data-anim style={{ "--i": i }} key={s.title}>
                <div className="card-media"><img src={`/img/${s.img}`} alt={s.alt} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>

          <div className="divider-line"></div>

          <div className="grid grid-3 stagger">
            {SERVICES_BOTTOM.map((s, i) => (
              <div className="card reveal-flip" data-anim style={{ "--i": i }} key={s.title}>
                <div className="card-media"><img src={`/img/${s.img}`} alt={s.alt} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0, paddingBottom: 84 }}>
        <div className="container">
          <div className="section-head reveal" data-anim>
            <h2>Trusted across every sector that can't afford downtime</h2>
          </div>
          <div className="sector-grid stagger">
            {SECTORS.map((s, i) => (
              <div className="sector-card reveal-zoom" data-anim style={{ "--i": i }} key={s.label}>
                <img src={`/img/${s.img}`} alt={s.alt} />
                <span><SectorIcon s={s} />{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
