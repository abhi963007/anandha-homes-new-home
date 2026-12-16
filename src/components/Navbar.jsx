import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "../lib/gsap";

/* Primary pages: [route, label, key] — order matches the menu (Home → About → Projects …). */
const PILLS_LEFT = [
  ["/", "Home", "home"],
  ["/about", "About Us", "about"],
  ["/projects", "Projects", "projects"],
];
const PILLS_RIGHT = [
  ["/blog", "Blog", "blog"],
  ["/channel-partner", "Channel Partner", "channel-partner"],
  ["/contact", "Contact Us", "contact"],
];

const MENU_ARROW = (
  <span aria-hidden="true" className="menu_link-arrow">
    →
  </span>
);

function MenuLink({ index, to, label, current, onNavigate }) {
  const isCurrent = current && current === to;
  const props = isCurrent ? { "aria-current": "page" } : {};
  const className = "menu_link" + (isCurrent ? " w--current" : "");
  const inner = (
    <>
      <span className="menu_link-index">{index}</span>
      <span className="menu_link-label">{label}</span>
      {MENU_ARROW}
    </>
  );
  return to ? (
    <Link to={to} className={className} onClick={onNavigate} {...props}>
      {inner}
    </Link>
  ) : (
    <a href="#" className={className} onClick={onNavigate}>
      {inner}
    </a>
  );
}

/* Rough luminance (0..1) of a CSS colour string; null when transparent / unparsable. */
function colourLuma(str) {
  const nums = (str.match(/rgba?\(([^)]+)\)/g) || []).map((c) => c.match(/[\d.]+/g).map(Number));
  for (let i = nums.length - 1; i >= 0; i--) {
    const [r, g, b, a = 1] = nums[i];
    if (a > 0.5) return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return null;
}

/* Looks at what is painted behind the logo: returns "light" for a light backdrop, "dark" otherwise (photos count as dark). */
function backdropTone(logoEl) {
  if (!logoEl || typeof document.elementsFromPoint !== "function") return "dark";
  const r = logoEl.getBoundingClientRect();
  const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  for (const el of stack) {
    if (el.closest(".navbar")) continue;
    if (el.tagName === "IMG" || el.tagName === "VIDEO") return "dark";
    const cs = getComputedStyle(el);
    const luma = colourLuma(cs.backgroundColor) ?? (cs.backgroundImage.includes("gradient") ? colourLuma(cs.backgroundImage) : null);
    if (luma !== null) return luma > 0.55 ? "light" : "dark";
  }
  return "dark";
}

/**
 * Site navigation: floating pill bar + full-screen menu.
 * `section` is the top-level route the current page belongs to ("/", "/about", …).
 * Menu open/close state replaces the Webflow nav runtime and renders the same DOM/classes it produced.
 */
export default function Navbar({ section }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /* Home page only: logo + Menu stay in the corners at all times; the page-link pill is a separate centred bar
     that appears once the hero (scroll video + runway) is behind us. */
  const split = section === "/";
  const [pastHero, setPastHero] = useState(false);
  /* colour of whatever sits behind the logo: "dark" backdrop → light logo, "light" backdrop → dark logo */
  const [logoTone, setLogoTone] = useState("dark");
  const logoRef = useRef(null);
  const panelRef = useRef(null);
  const overlayRef = useRef(null);
  const [overlayHeight, setOverlayHeight] = useState(0);

  /* compact pill once the page is scrolled */
  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 40);
      const over = document.querySelector(".home_over");
      const past = over ? over.getBoundingClientRect().top <= 80 : window.scrollY > 40;
      setPastHero(past);
      setLogoTone(past ? backdropTone(logoRef.current) : "dark");
      ticking = false;
    };
    update();
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* close the menu after every navigation (a full page load used to do this) */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  const onNavigate = useCallback(
    (e) => {
      setOpen(false);
      if (e.currentTarget.getAttribute("href") === "/" && pathname === "/") {
        e.preventDefault();
        window.scrollTo(0, 0);
      }
    },
    [pathname],
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  /* the menu panel is revealed with a staggered rise */
  useEffect(() => {
    if (!open) return undefined;
    setOverlayHeight(document.documentElement.scrollHeight);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !panelRef.current) return undefined;
    const targets = panelRef.current.querySelectorAll(
      ".menu_eyebrow, .menu_link, .menu_feature, .menu_details, .menu_actions, .menu_footer",
    );
    gsap.killTweensOf(targets);
    const tween = gsap.fromTo(
      targets,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.48,
        stagger: 0.045,
        ease: "power3.out",
        delay: 0.12,
        clearProps: "transform,opacity",
      },
    );
    return () => tween.kill();
  }, [open]);

  const pill = ([to, label, key]) =>
    to ? (
      <Link key={label} to={to} className="nav_pill-link" onClick={to === "/" ? onNavigate : undefined}>
        {label}
      </Link>
    ) : (
      <a key={label} href="#" className="nav_pill-link">
        {label}
      </a>
    );

  const panel = (
    <nav
      ref={panelRef}
      role="navigation"
      aria-label="Main"
      className="nav_panel w-nav-menu"
      {...(open ? { "data-nav-menu-open": "" } : {})}
      style={open ? { transition: "all, transform 700ms cubic-bezier(1, 0, 0, 1)", transform: "translateY(0px)" } : undefined}
    >
      <div id="menu" className="menu">
        <div className="menu_shell">
          <div className="menu_grid">
            <div className="menu_nav">
              <p className="label menu_eyebrow">Navigation</p>
              <div className="menu_links">
                <MenuLink index="01" to="/" label="Home" current={section} onNavigate={onNavigate} />
                <MenuLink index="02" to="/about" label="About Us" current={section} onNavigate={onNavigate} />
                <MenuLink index="03" to="/projects" label="Projects" current={section} onNavigate={onNavigate} />
            <div className="menu_sublinks" style={{ display: "flex", flexWrap: "wrap", gap: "8px", padding: "4px 0 10px 36px" }}>
              <Link className="menu_mail" style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", opacity: ".82" }} to="/projects#ongoing">
                Ongoing
              </Link>
              {" "}
              <span aria-hidden="true" style={{ opacity: ".35" }}>
                ·
              </span>
              {" "}
              <Link className="menu_mail" style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", opacity: ".82" }} to="/projects#completed">
                Completed
              </Link>
              {" "}
              <span aria-hidden="true" style={{ opacity: ".35" }}>
                ·
              </span>
              {" "}
              <a href="https://anandahomes.co.in" target="_blank" rel="noopener noreferrer" className="menu_mail" style={{ fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase", opacity: ".82" }}>
                Upcoming ↗
              </a>
            </div>
                <MenuLink index="04" to="/blog" label="Blog & Updates" current={section} onNavigate={onNavigate} />
                <MenuLink index="05" to="/channel-partner" label="Channel Partner" current={section} onNavigate={onNavigate} />
                <MenuLink index="06" to="/contact" label="Contact Us" current={section} onNavigate={onNavigate} />
              </div>
            </div>
            <div className="menu_aside">
              <Link className="menu_feature" to="/projects">
                <img src="/images/ananda-legacey-3.webp" loading="lazy" alt="The Legacy by Ananda Homes in Manikonda, Hyderabad" className="menu_feature-img" />
                <div className="menu_feature-overlay">
                  <span className="label menu_feature-tag">
                    Flagship Community
                  </span>
                  <p className="menu_feature-title">
                    The Legacy · Manikonda
                  </p>
                  <p className="menu_feature-meta">
                    18.1 Acres · G+22 · 2, 2.5 & 3 BHK
                  </p>
                </div>
              </Link>
              <div className="menu_details">
                <div className="menu_office">
                  <p className="label menu_office-label">
                    Kokapet Office
                  </p>
                  <p className="menu_text">
                    Dev n Dev Layout, Plot No.17 & 18
                    <br />
                    Beside Allu Studios, Hyderabad 500075
                  </p>
                </div>
                <div className="menu_office">
                  <p className="label menu_office-label">
                    Flagship
                  </p>
                  <p className="menu_text">
                    The Legacy, Manikonda
                    <br />
                    The Sky 49, Osman Nagar / Tellapur
                  </p>
                </div>
              </div>
              <div className="menu_actions">
                <Link className="menu_cta" to="/contact">
                  <span>
                    Schedule a visit
                  </span>
                  {" "}
                  <span aria-hidden="true">
                    →
                  </span>
                </Link>
                {" "}
                <a href="https://anandahomes.co.in" target="_blank" rel="noopener noreferrer" className="menu_mail">
                  anandahomes.co.in ↗
                </a>
              </div>
            </div>
          </div>
          <div className="menu_footer label">
            <div className="menu_socials">
              <a href="https://www.facebook.com/AnandaHomesHyderabad/" target="_blank" rel="noopener noreferrer" className="menu_mail">
                Facebook
              </a>
              {" "}
              <a href="https://www.instagram.com/ananda_homes_hyderabad/" target="_blank" rel="noopener noreferrer" className="menu_mail">
                Instagram
              </a>
              {" "}
              <a href="https://www.youtube.com/@Anandahomesofficial" target="_blank" rel="noopener noreferrer" className="menu_mail">
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="navbar">
      <div
        data-animation="default"
        data-collapse="all"
        data-duration="700"
        data-easing="ease-in-out-expo"
        data-easing2="ease-in-out-expo"
        role="banner"
        className="nav_native w-nav"
      >
        <div aria-hidden="true" className="nav_backing">
          <div className="nav_backing-pill"></div>
          <div className="nav_backing-pill is-menu"></div>
        </div>
        <header
          role="none"
          className={
            "nav" +
            (split ? " is-split" + (pastHero ? " is-split-scrolled" : "") + (logoTone === "light" ? " is-logo-dark" : "") : scrolled ? " is-scrolled" : "") +
            (open ? " is-menu-open" : "")
          }
        >
          {!split && <div className="nav_pill-links nav_pill-links--left">{PILLS_LEFT.map(pill)}</div>}
          <Link
            aria-label="Ananda Homes"
            ref={logoRef}
            to="/"
            onClick={onNavigate}
            className={"nav_logo w-inline-block" + (section === "/" ? " w--current" : "")}
            {...(section === "/" ? { "aria-current": "page" } : {})}
          >
            <img src="/images/ananda-logo-white.webp" alt="Ananda Homes" width="176" height="144" className="nav_logo-svg nav_logo-img nav_logo-img--light" />
            <img src="/images/ananda-logo-dark.webp" alt="" aria-hidden="true" width="176" height="144" className="nav_logo-svg nav_logo-img nav_logo-img--dark" />
          </Link>
          {!split && <div className="nav_pill-links nav_pill-links--right">{PILLS_RIGHT.map(pill)}</div>}
          <div
            className={"nav_menu-button is-native w-nav-button" + (open ? " w--open" : "")}
            aria-label="menu"
            role="button"
            tabIndex={0}
            aria-controls="w-nav-overlay-0"
            aria-haspopup="menu"
            aria-expanded={open}
            style={{ WebkitUserSelect: "text" }}
            onClick={toggle}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle();
              }
            }}
          >
            <div className="nav_menu-inner">
              <span className="nav_menu-label">
                <span className="nav_menu-text is-open">Menu</span>
                <span aria-hidden="true" className="nav_menu-text is-close">
                  Close
                </span>
              </span>
              <span aria-hidden="true" className="nav_menu-icon"></span>
            </div>
          </div>
        </header>
        {split && (
          <nav
            aria-label="Pages"
            className={"nav_centerpill" + (pastHero && !open ? " is-visible" : "")}
            inert={!(pastHero && !open)}
          >
            {/* same layout as the original scrolled navbar: 3 links · logo · 3 links */}
            <div className="nav_centerpill-links">
              {PILLS_LEFT.map(([to, label]) => (
                <Link key={label} to={to} className="nav_pill-link" onClick={to === "/" ? onNavigate : undefined}>
                  {label}
                </Link>
              ))}
            </div>
            <Link to="/" aria-label="Ananda Homes" className="nav_centerpill-logo" onClick={onNavigate}>
              <img src="/images/ananda-logo-dark.webp" alt="" width="176" height="144" />
            </Link>
            <div className="nav_centerpill-links">
              {PILLS_RIGHT.map(([to, label]) => (
                <Link key={label} to={to} className="nav_pill-link">
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        )}
        {!open && panel}
        <div
          ref={overlayRef}
          className="w-nav-overlay"
          data-wf-ignore=""
          id="w-nav-overlay-0"
          style={open ? { height: overlayHeight, display: "block" } : { display: "none" }}
        >
          {open && panel}
        </div>
      </div>
    </div>
  );
}
