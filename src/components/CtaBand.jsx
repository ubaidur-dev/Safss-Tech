import { Link } from "react-router-dom";
import { ArrowIcon, WhatsAppIcon, CallIcon } from "./icons";

export default function CtaBand({ variant = "default" }) {
  return (
    <section style={{ padding: 0 }}>
      <div className="cta-band cta-band-full reveal" data-anim>
        <h2>Move ahead toward business success today</h2>
        <p>
          We design, install and support the security, automation and IT systems
          <br className="cta-break-mobile" /> your business runs on.<br />
          Reach out and let's get started.
        </p>
        <div className="cta-actions">
          {variant === "contact" ? (
            <>
              <a href="https://wa.me/923362219184" className="btn btn-primary">
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <a href="tel:+923362219184" className="btn btn-ghost">
                <CallIcon />
                Call Us Now
              </a>
            </>
          ) : (
            <>
              <Link to="/contact" className="btn btn-primary">
                Start Your Journey Today
                <ArrowIcon />
              </Link>
              <a href="https://wa.me/923362219184" className="btn btn-ghost">
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
