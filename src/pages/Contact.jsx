import { useRef, useState } from "react";
import CtaBand from "../components/CtaBand";
import { ArrowIcon, CallIcon, WhatsAppIcon, MailIcon } from "../components/icons";
import usePageMeta from "../hooks/usePageMeta";
import { BRAND_LOGOS } from "../data/brandLogos";

export default function Contact() {
  usePageMeta(
    "Contact | SAFSS Tech",
    "Get in touch with SAFSS Tech: call, WhatsApp or email us, or send a message about your security, automation or IT project."
  );

  const formRef = useRef(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const timeoutRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    setShowSuccess(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setShowSuccess(false), 6000);
    formRef.current.reset();
  }

  return (
    <>
      <section className="page-hero">
        <div className="cinema-bg"><img src="/img/connected-car.jpg" alt="Connected vehicle tracking technology interface" /></div>
        <div className="cinema-scrim"></div>
        <div className="container">
          <h1 style={{ maxWidth: 760 }}>Get in touch</h1>
          <p className="hero-lead" style={{ maxWidth: 640 }}>Reach out to our Karachi team to discuss security, automation, IT networking or infrastructure requirements for your business, anywhere in Pakistan.</p>
        </div>
      </section>

      <div className="strip">
        <div className="marquee">
          <div className="marquee-track logo-marquee-track">
            {BRAND_LOGOS.concat(BRAND_LOGOS).map((b, i) => (
              <img key={`${b.slug}-${i}`} src={`/img/brands/${b.slug}.${b.svg ? "svg" : "png"}`} alt={`${b.name} logo`} loading="lazy" />
            ))}
          </div>
        </div>
      </div>

      <section>
        <div className="container contact-grid">
          <div className="reveal-left" data-anim>
            <div className="card">
              <h3 style={{ marginBottom: 22 }}>Send us a message</h3>
              <form id="contact-form" ref={formRef} onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="f-name">Full Name</label>
                  <input id="f-name" type="text" required placeholder="Your full name" />
                </div>
                <div className="form-field">
                  <label htmlFor="f-email">Email Address</label>
                  <input id="f-email" type="email" required placeholder="you@company.com" />
                </div>
                <div className="form-field">
                  <label htmlFor="f-phone">Phone Number</label>
                  <input id="f-phone" type="tel" required placeholder="+92 3XX XXX XXXX" />
                </div>
                <div className="form-field">
                  <label htmlFor="f-subject">Subject</label>
                  <input id="f-subject" type="text" required placeholder="What can we help with?" />
                </div>
                <div className="form-field">
                  <label htmlFor="f-message">Message</label>
                  <textarea id="f-message" required placeholder="Tell us about your project..."></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Send Your Message
                  <ArrowIcon />
                </button>
                <div className={`form-success${showSuccess ? " show" : ""}`}>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 13L9 17L19 7" /></svg>
                  Thanks! Your message is ready. We'll reply shortly, or reach us directly on WhatsApp.
                </div>
                <p className="form-note">This form doesn't send automatically from this preview. For an immediate response, use WhatsApp, call, or email us directly.</p>
              </form>
            </div>
          </div>

          <div className="reveal-right" data-anim>
            <div className="card" style={{ marginBottom: 22 }}>
              <div className="contact-card">
                <div className="card-icon"><CallIcon className="" /></div>
                <div>
                  <h4>Call Us</h4>
                  <a href="tel:+923362219184">+92 336 221 9184</a>
                </div>
              </div>
              <div className="contact-card">
                <div className="card-icon"><WhatsAppIcon className="" /></div>
                <div>
                  <h4>WhatsApp</h4>
                  <a href="https://wa.me/923362219184">+92 336 221 9184</a>
                </div>
              </div>
              <div className="contact-card">
                <div className="card-icon"><MailIcon /></div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:info@safsstech.com">info@safsstech.com</a>
                </div>
              </div>
              <div className="contact-card">
                <div className="card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22C12 22 20 16 20 10C20 5.6 16.4 2 12 2C7.6 2 4 5.6 4 10C4 16 12 22 12 22Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4>Location</h4>
                  <span>Office 4, Meezanine Floor, Society Apartments Building, Off Kashmir Road, PECHS Block 2, Karachi, 75400, Pakistan</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginTop: 8, marginBottom: 26 }}>Talk to our team directly</h3>
              <div className="contact-card">
                <div className="team-avatar" style={{ width: 64, height: 64, margin: 0, flexShrink: 0 }}>
                  <img src="/img/team-male.jpg" alt="Osama Khan" />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: "1.08rem" }}>Osama Khan</h4>
                  <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: ".8rem", letterSpacing: ".03em", color: "var(--text-dim)", display: "block", marginBottom: 6 }}>DIRECTOR | SALES &amp; MARKETING</span>
                  <a href="tel:+923362219184" className="contact-phone-link" style={{ fontSize: ".96rem" }}>+92 336 221 9184</a>
                </div>
              </div>
              <div className="contact-card">
                <div className="team-avatar" style={{ width: 64, height: 64, margin: 0, flexShrink: 0 }}>
                  <img src="/img/team-female.jpg" alt="Sam Awan" />
                </div>
                <div style={{ flex: 1 }}>
                 <h4 style={{ fontSize: "1.08rem" }}>Sam Awan</h4>
                  <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: ".8rem", letterSpacing: ".03em", color: "var(--text-dim)", display: "block", marginBottom: 6 }}>SENIOR PROJECT MANAGER</span>
                  <a href="tel:+923302476709" className="contact-phone-link" style={{ fontSize: ".96rem" }}>+92 330 247 6709</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "0 0 84px" }}>
        <div className="map-frame reveal" data-anim>
          <iframe
            src="https://www.google.com/maps?q=Society+Flats,+Kashmir+Road,+Karachi,+Pakistan&z=18&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            title="SAFSS Tech location map — Society Apartments Building, Off Kashmir Road, PECHS Block 2, Karachi, Pakistan"
          ></iframe>
        </div>
      </section>

      <CtaBand variant="contact" />
    </>
  );
}
