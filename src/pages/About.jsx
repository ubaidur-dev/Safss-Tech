import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import { ArrowIcon } from "../components/icons";
import usePageMeta from "../hooks/usePageMeta";
import { BRAND_LOGOS } from "../data/brandLogos";

const VALUES = [
  { num: "01", title: "Integrity", text: "Upholding transparency and ethical standards in all operations." },
  { num: "02", title: "Quality", text: "Delivering excellence through reliable and durable solutions." },
  { num: "03", title: "Innovation", text: "Continuously improving through the adoption of emerging technologies." },
  { num: "04", title: "Customer Focus", text: "Building lasting relationships through responsive service and satisfaction." },
  { num: "05", title: "Professionalism", text: "Maintaining a commitment to reliability, safety, and technical precision." },
];

export default function About() {
  usePageMeta(
    "About | SAFSS Tech",
    "About SAFSS Tech: System Automation and Fort Security Services, a Karachi based technology and infrastructure solutions provider."
  );

  return (
    <>
      <section className="page-hero">
        <div className="cinema-bg"><img src="/img/construction.jpg" alt="SAFSS Tech construction and infrastructure project site" /></div>
        <div className="cinema-scrim"></div>
        <div className="container">
          <h1 style={{ maxWidth: 760 }}>Elevate your business value through technology, automation &amp; security innovation</h1>
          <p className="hero-lead" style={{ maxWidth: 640 }}>SAFSS Tech is a Karachi-based team delivering security systems, automation, IT networking and civil infrastructure work for government, corporate and industrial clients across Pakistan.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="hero-grid" style={{ alignItems: "center" }}>
            <div className="reveal-left" data-anim>
              <h2>Built on reliability, engineered for growth</h2>
              <p>System Automation and Fort Security Services (SAFSS) is a Karachi based technology and infrastructure solutions provider specializing in integrated security, automation, and IT systems.</p>
              <p>Since its inception, SAFSS has been committed to delivering innovative, reliable, and cost-effective solutions tailored to meet the diverse needs of corporate, government, industrial, and commercial clients across Pakistan.</p>
              <p>Our team is passionate about building robust solutions that solve real-world problems and empower our customers to succeed.</p>
              <div className="hero-actions">
                <Link to="/contact" className="btn btn-primary">
                  Start Your Journey Today
                  <ArrowIcon />
                </Link>
              </div>
            </div>
            <div className="reveal-right" data-anim>
              <div className="about-portrait">
                <div className="about-media"><img src="/img/about-engineer.jpg" alt="SAFSS Tech engineer managing IT and network infrastructure" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="stat-band">
          <div className="container">
            <div className="counter-wrap reveal" data-anim>
              <div className="counter-item"><b data-count="9" data-suffix="+">0</b><span>Service Lines</span></div>
              <div className="counter-item"><b data-count="6" data-suffix="+">0</b><span>Sectors Served</span></div>
              <div className="counter-item"><b data-count="24" data-suffix="/7">0</b><span>Support &amp; Monitoring</span></div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-2 stagger">
            <div className="card reveal-zoom" data-anim style={{ "--i": 0 }}>
              <div className="icon-plain"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 2L4 14H12L11 22L20 10H12L13 2Z" /></svg></div>
              <h3>Our Mission</h3>
              <p>To deliver high-quality and innovative technology solutions that ensure safety, connectivity, and operational efficiency for our clients, while maintaining the highest standards of professionalism, integrity, and customer satisfaction.</p>
            </div>
            <div className="card reveal-zoom" data-anim style={{ "--i": 1 }}>
              <div className="icon-plain"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M2 12S5 5 12 5 22 12 22 12 19 19 12 19 2 12 2 12Z" /></svg></div>
              <h3>Our Vision</h3>
              <p>To be recognized as a leading technology and infrastructure solutions provider in Pakistan, setting benchmarks for excellence in automation, security, and IT innovation.</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head reveal" data-anim>
            <h2>Our core values</h2>
          </div>
          <div className="reveal" data-anim>
            {VALUES.map((v) => (
              <div className="value-item" key={v.num}>
                <span className="value-num">{v.num}</span>
                <div><h3>{v.title}</h3><p style={{ margin: 0 }}>{v.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0, paddingBottom: 84 }}>
        <div className="container">
          <div className="section-head center reveal" data-anim>
            <h2>The people behind the network</h2>
          </div>
          <div className="grid grid-2 stagger" style={{ maxWidth: 920, margin: "0 auto", gap: 40 }}>
            <div className="card team-card reveal-flip" data-anim style={{ "--i": 0 }}>
              <div className="team-avatar"><img src="/img/team-male.jpg" alt="Osama Khan" /></div>
              <h4>Osama Khan</h4>
              <span>DIRECTOR | SALES &amp; MARKETING</span>
              <p className="team-bio">Connecting clients across Pakistan with tailored security and automation solutions.</p>
              <p style={{ margin: 0 }}><a href="tel:+923362219184">+92 336 221 9184</a></p>
            </div>
            <div className="card team-card reveal-flip" data-anim style={{ "--i": 1 }}>
              <div className="team-avatar"><img src="/img/team-female.jpg" alt="Sam Awan" /></div>
              <h4>Sam Awan</h4>
              <span>SENIOR PROJECT MANAGER</span>
              <p className="team-bio">Leading security installations and project delivery from planning to handover.</p>
              <p style={{ margin: 0 }}><a href="tel:+923302476709">+92 330 247 6709</a></p>
            </div>
          </div>
        </div>
      </section>

      <div className="strip strip-gap">
        <div className="marquee marquee-light">
          <div className="marquee-track logo-marquee-track">
            {BRAND_LOGOS.concat(BRAND_LOGOS).map((b, i) => (
              <img key={`${b.slug}-${i}`} src={`/img/brands/${b.slug}.${b.svg ? "svg" : "png"}`} alt={`${b.name} logo`} loading="lazy" />
            ))}
          </div>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
