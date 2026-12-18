import CtaBand from "../components/CtaBand";
import usePageMeta from "../hooks/usePageMeta";

const SERVICES = [
  { img: "cctv-security-camera.jpg", alt: "CCTV security camera", title: "Security Solutions", text: "We provide advanced security and surveillance systems designed to protect residential, commercial, and industrial premises. Our solutions enhance safety, deter threats, and ensure round-the-clock monitoring with real-time alerts.", i: 0 },
  { img: "it-networking.jpg", alt: "IT engineer checking network servers", title: "IT & Networking", text: "We design and implement robust networking and IT infrastructure: structured cabling, network setup, system integration and ongoing support, built for secure connectivity, scalability and reliable performance.", i: 1 },
  { img: "power-lines.jpg", alt: "Perimeter power infrastructure", title: "Electric Fencing & Automation", text: "Electric fencing and automation for perimeter protection, automated gates, and access control, built for residential, commercial, industrial and high-security sites alike.", i: 2 },
  { img: "jammer.png", alt: "Anti-drone jamming system", title: "Jammer & Drone Technology", text: "Jammer and drone systems for surveillance, threat detection and controlled airspace, aimed at sensitive sites including industrial, government and critical infrastructure, fully compliant with applicable laws and standards.", i: 0 },
  { img: "connected-car.jpg", alt: "Connected car with GPS tracking", title: "Vehicle Security & Tracking", text: "Vehicle security and fleet tracking for personal and commercial vehicles: real-time location tracking, theft prevention, route optimization and performance monitoring.", i: 1 },
  { img: "electrician.jpg", alt: "Electrician servicing a switchboard", title: "Lighting & Electrical Solutions", text: "Installation, upgrading and maintenance of electrical infrastructure, including indoor and outdoor lighting, power distribution and control systems, with energy efficiency and safety standards at the core.", i: 2 },
  { img: "construction.jpg", alt: "Construction management and cost estimation", title: "Construction & Civil Works", text: "End-to-end construction and civil works, from planning and design through delivery: structural work, renovations, infrastructure and site improvements.", i: 0 },
  { img: "service-1.jpeg", alt: "Technical support engineer", title: "Support Services", text: "On-site and remote technical support, issue resolution, regular system checks and troubleshooting for every system we deliver.", i: 1 },
  { img: "service-4.jpeg", alt: "Equipment maintenance service", title: "Maintenance Services", text: "Sourcing, supply and long-term support for products and equipment, with preventive and corrective maintenance and lasting after-sales partnerships.", i: 2 },
];

const PROCESS = [
  { num: "01", title: "Assess", text: "We survey the site and define the risk, scope and infrastructure needs." },
  { num: "02", title: "Design", text: "A tailored system architecture is engineered around your operations." },
  { num: "03", title: "Deploy", text: "Certified technicians install, integrate and test every component." },
  { num: "04", title: "Support", text: "Ongoing monitoring, maintenance and rapid-response support." },
];

export default function Services() {
  usePageMeta(
    "Services | SAFSS Tech",
    "SAFSS Tech services: security & surveillance, IT networking, electric fencing & automation, drone & jammer technology, vehicle tracking, lighting, construction, support and maintenance."
  );

  return (
    <>
      <section className="page-hero">
        <div className="cinema-bg"><img src="/img/jammer.png" alt="Anti-drone jamming and surveillance system against open sky" /></div>
        <div className="cinema-scrim"></div>
        <div className="container">
          <h1 style={{ maxWidth: 760 }}>We offer a wide range of specialized solutions designed to meet your security, technology, and infrastructure needs.</h1>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid grid-3 stagger">
            {SERVICES.map((s) => (
              <div className="card reveal-flip" data-anim style={{ "--i": s.i }} key={s.title}>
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
          <div className="process-grid card reveal-zoom" data-anim style={{ padding: 0 }}>
            {PROCESS.map((p) => (
              <div className="process-step" key={p.num}>
                <span className="num">{p.num}</span>
                <h3 style={{ fontSize: "1.05rem" }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: ".88rem" }}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
