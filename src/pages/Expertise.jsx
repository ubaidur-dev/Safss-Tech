import CtaBand from "../components/CtaBand";
import { CheckIcon } from "../components/icons";
import usePageMeta from "../hooks/usePageMeta";

const EXPERTISE_LIST = [
  "Advanced security and surveillance systems",
  "IT networking and communication infrastructure",
  "Automation and access control solutions",
  "Electric fencing and perimeter security",
  "Vehicle security and tracking systems",
  "Jammer and drone technology solutions",
  "Lighting and electrical systems",
  "Construction and civil infrastructure works",
  "Trading, maintenance, and after-sales support",
];

const SECTORS = [
  { img: "sector-government.jpg", alt: "Government department building", label: "Government Departments & Public Sector Projects", path: "M3 21H21M4 21V8L12 3L20 8V21M9 21V14H15V21" },
  { img: "sector-corporate.jpg", alt: "Corporate organizations and enterprises", label: "Corporate Organizations & Enterprises", rect: true },
  { img: "sector-realestate.jpg", alt: "Housing society and real estate development", label: "Housing Societies & Real Estate Developers", path: "M3 11L12 4L21 11M5 10V20H19V10" },
  { img: "sector-banking.jpg", alt: "Retail and commercial business", label: "Retail & Commercial Businesses", path: "M3 9H21L19 20H5L3 9Z" },
  { img: "sector-industrial.jpg", alt: "Industrial and manufacturing facility", label: "Industrial & Manufacturing Facilities", path: "M3 21H21M5 21V11L10 8V21M10 21V5L14 3V21M14 21V13L19 11V21" },
  { img: "sector-education.jpg", alt: "Educational institution and healthcare center", label: "Educational Institutions & Healthcare Centers", path: "M12 3L20 7V12C20 17 16.5 20 12 21C7.5 20 4 17 4 12V7L12 3Z" },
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
  if (s.label === "Retail & Commercial Businesses") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d={s.path} />
        <path d="M8 9V5H16V9" />
      </svg>
    );
  }
  if (s.label === "Educational Institutions & Healthcare Centers") {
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

export default function Expertise() {
  usePageMeta(
    "Expertise | SAFSS Tech",
    "SAFSS Tech's areas of expertise: integrated security, surveillance, automation, IT networking, electric fencing, vehicle tracking, drone and jammer technology, and civil infrastructure."
  );

  return (
    <>
      <section className="page-hero">
        <div className="cinema-bg"><img src="/img/motor-controls.png" alt="Technician servicing automated industrial control panel" /></div>
        <div className="cinema-scrim"></div>
        <div className="container">
          <h1 style={{ maxWidth: 760 }}>Our expertise spans surveillance, IT, automation and civil infrastructure</h1>
          <p className="hero-lead" style={{ maxWidth: 640 }}>Our in-house teams design, install and support everything from CCTV and electric fencing to IT networking and civil works, built to run together as one system.</p>
        </div>
      </section>

      <section>
        <div className="container hero-grid" style={{ alignItems: "flex-start" }}>
          <div className="reveal-left" data-anim>
            <h2>Our key areas of expertise include:</h2>
            <ul className="list-check" style={{ marginTop: 28 }}>
              {EXPERTISE_LIST.map((item) => (
                <li key={item}><CheckIcon />{item}</li>
              ))}
            </ul>
          </div>
          <div className="reveal-right" data-anim>
            <div className="hero-visual" style={{ maxWidth: 480 }}>
              <div className="hero-media" style={{ aspectRatio: "1/1" }}>
                <img src="/img/it-networking.jpg" alt="Engineer integrating IT and networking systems" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0, paddingBottom: 84 }}>
        <div className="container">
          <div className="section-head center reveal" data-anim>
            <h2>A customer-focused approach built for long-term partnerships</h2>
            <p>Solutions tailored to operational needs, across every sector that depends on uptime and trust.</p>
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
