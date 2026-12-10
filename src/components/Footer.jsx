import { Link, useLocation } from "react-router-dom";

export default function Footer() {
  const { pathname } = useLocation();
  const toTop = (e) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo(0, 0);
    }
  };
  return (
    <>
      <footer className="ah_footer">
        <div className="ah_footer-inner">
          <div className="ah_footer-grid">
            <div className="ah_footer-brand">
              <Link aria-label="Ananda Homes" to="/" onClick={toTop} className="ah_footer-logo-link">
                <img src="/images/ananda-logo-white.webp" alt="Ananda Homes" width="176" height="144" loading="lazy" className="ah_footer-logo" />
              </Link>
              <p className="ah_footer-address">
                Dev n Dev Layout, Plot No. 17 & 18,
                <br />
                Beside Allu Studios, Kokapet,
                <br />
                Hyderabad, Telangana 500075
              </p>
            </div>
            <div className="ah_footer-col">
              <h3 className="ah_footer-heading">
                Page
              </h3>
              <ul role="list" className="ah_footer-list">
                <li>
                  <Link className="ah_footer-link" to="/about">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link className="ah_footer-link" to="/projects">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link className="ah_footer-link" to="/channel-partner">
                    Channel Partner
                  </Link>
                </li>
                <li>
                  <Link className="ah_footer-link" to="/faq">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link className="ah_footer-link" to="/contact">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="ah_footer-col">
              <h3 className="ah_footer-heading">
                Quick Links
              </h3>
              <ul role="list" className="ah_footer-list">
                <li>
                  <a href="https://thelegacey.com/" target="_blank" rel="noopener noreferrer" className="ah_footer-link">
                    The Legacey
                  </a>
                </li>
                <li>
                  <a href="https://thedrizzle.in/" target="_blank" rel="noopener noreferrer" className="ah_footer-link">
                    The Drizzle
                  </a>
                </li>
                <li>
                  <a href="https://thesky49tellapur.com/" target="_blank" rel="noopener noreferrer" className="ah_footer-link">
                    The Sky 49
                  </a>
                </li>
                {/* Hidden per client request – restore to show Blogs & Updates in the footer
                <li>
                  <Link className="ah_footer-link" to="/blog">
                    Blogs & Updates
                  </Link>
                </li>
                */}
              </ul>
            </div>
            <div className="ah_footer-col ah_footer-newsletter">
              <h3 className="ah_footer-heading">
                Our Newsletter
              </h3>
              <p className="ah_footer-news-desc">
                Stay updated with the latest news, offers, and insights from us. Sign up now!
              </p>
              <div className="ah_footer-contact">
                <a href="tel:+917679777888" className="ah_footer-contact-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  {" "}
                  <span>
                    +91-7679777888
                  </span>
                </a>
                {" "}
                <a href="mailto:info@anandahomes.co.in" className="ah_footer-contact-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-10 7L2 7" />
                  </svg>
                  {" "}
                  <span>
                    info@anandahomes.co.in
                  </span>
                </a>
              </div>
              <form className="ah_footer-form">
                <input type="email" name="email" required placeholder="Enter your email" aria-label="Email address" className="ah_footer-input" />
                <button type="submit" className="ah_footer-submit">
                  Sign Up
                </button>
              </form>
            </div>
          </div>
          <div className="ah_footer-bottom">
            <div className="ah_footer-legal">
              <Link className="ah_footer-bottom-link" to="/terms">
                Terms & Conditions
              </Link>
              {" "}
              <Link className="ah_footer-bottom-link" to="/privacy">
                Privacy Policy
              </Link>
            </div>
            <p className="ah_footer-copy">
              © 2026 Copyrights by Ananda Homes. All rights reserved.
            </p>
            <div className="ah_footer-socials">
              <a href="https://www.facebook.com/AnandaHomesHyderabad/" target="_blank" rel="noopener noreferrer" className="ah_footer-bottom-link">
                Facebook
              </a>
              {" "}
              <a href="https://www.instagram.com/ananda_homes_hyderabad/" target="_blank" rel="noopener noreferrer" className="ah_footer-bottom-link">
                Instagram
              </a>
              {" "}
              <a href="https://www.youtube.com/@Anandahomesofficial" target="_blank" rel="noopener noreferrer" className="ah_footer-bottom-link">
                YouTube
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
