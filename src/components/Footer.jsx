import { Link } from "react-router-dom";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, CallIcon, MailIcon, PinIcon, BackTopIcon } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <img
                className="brand-mark"
                src="/img/logo-nowtag.png"
                alt="SAFSS Tech logo"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
            <p>System Automation and Fort Security Services. Security, automation, IT networking and civil infrastructure solutions across Pakistan, based in Karachi.</p>
            <div className="social-row">
              <a href="https://facebook.com" aria-label="Facebook"><FacebookIcon /></a>
              <a href="https://instagram.com" aria-label="Instagram"><InstagramIcon /></a>
              <a href="https://wa.me/923362219184" aria-label="WhatsApp"><WhatsAppIcon /></a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/expertise">Expertise</Link></li>
              <li><Link to="/brand-partners">Partners</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul className="footer-contact">
              <li><a href="tel:+923362219184"><CallIcon className="" />+92 336 221 9184</a></li>
              <li><a href="mailto:info@safsstech.com"><MailIcon />info@safsstech.com</a></li>
              <li><span className="footer-address" style={{ color: "#9fb2c4", fontSize: ".92rem" }}><PinIcon />Office 4, Society Apartments Building, Off Kashmir Road, PECHS Block 2, Karachi, Pakistan</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom-bar">
        <div className="container footer-bottom">
          <span>&copy; <span>{year}</span> SAFSS Tech. All Rights Reserved.</span>
          <div className="back-top" aria-label="Back to top" onClick={scrollTop}>
            <BackTopIcon />
          </div>
        </div>
      </div>
    </footer>
  );
}
