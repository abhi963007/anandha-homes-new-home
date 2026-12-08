import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import Cta from "../components/Cta";
import ProjectCard from "../components/ProjectCard";
import { ONGOING } from "../data/projects";
import { CP_BENEFITS, CP_FAQS, CP_REQUIREMENTS, CP_STEPS } from "../data/channelPartner";
import { PAGE_META } from "../seo/meta";

const PARTNER_TYPES = ["Individual agent", "Brokerage firm / agency", "Real estate consultant", "Other"];
const IDLE_STATUS = "Your email app opens with the application filled in, addressed to info@anandahomes.co.in.";

export default function ChannelPartner() {
  const formRef = useRef(null);
  const [status, setStatus] = useState(IDLE_STATUS);
  const [openFaq, setOpenFaq] = useState(0);

  const onSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(formRef.current);
    const get = (key) => (data.get(key) || "").toString().trim();
    const lines = [
      "Name: " + get("name"),
      "Firm / agency: " + (get("firm") || "-"),
      "Partner type: " + (get("type") || "-"),
      "Phone: " + get("code") + " " + get("phone"),
      "Email: " + get("email"),
      "TS-RERA agent registration no.: " + get("rera"),
      "City / areas of operation: " + (get("area") || "-"),
      "",
      get("remarks"),
    ];
    window.location.href =
      "mailto:info@anandahomes.co.in?subject=" +
      encodeURIComponent("Channel partner application — " + (get("firm") || get("name"))) +
      "&body=" +
      encodeURIComponent(lines.join("\n"));
    setStatus("Opening your email app with the application filled in…");
  };

  return (
    <InnerPage section="/channel-partner" meta={PAGE_META.channelPartner}>
      <PageHero
        title="Channel Partner"
        sub="Grow with Ananda Homes — premium gated communities in West Hyderabad"
        img="ananda-drizzle-lake-dusk.webp"
        alt="The Drizzle lakeside community by Ananda Homes at dusk"
        vslug="channel-partner"
        actions={
          <div className="ap_hero-actions">
            <a href="#apply" className="ap_btn ap_btn--light">
              Apply to partner <span aria-hidden="true">→</span>
            </a>
          </div>
        }
      />

      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">Partner programme</p>
              <h2 className="ap_h2">A partnership built on trust, transparency and timely payouts.</h2>
            </div>
            <p className="ap_lead">
              Since 2007, Ananda Homes has built luxury apartments and gated communities across Hyderabad. Our channel partners are an extended part of our sales
              family: we give them RERA-compliant inventory, clear lead rules and a responsive team, so they can serve their clients with confidence.
            </p>
          </div>
          <div className="ap_metrics ap_reveal" role="list" aria-label="Ananda Homes at a glance">
            {[
              ["17+", "Years of experience"],
              ["20+", "Completed projects"],
              ["2,500+", "Happy families"],
              ["100%", "TS-RERA compliant"],
            ].map(([v, l]) => (
              <div className="ap_metric" role="listitem" key={l}>
                <span className="ap_metric-value">{v}</span>
                <span className="ap_metric-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ap_section ap_section--sand">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">Why partner with us</p>
              <h2 className="ap_h2">What you get as an Ananda Homes channel partner.</h2>
            </div>
          </div>
          <div className="ap_cards">
            {CP_BENEFITS.map((b, i) => (
              <article className="ap_card ap_reveal" key={b.title}>
                <span className="ap_card-index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">Projects you can offer</p>
              <h2 className="ap_h2">Ongoing communities open for partners.</h2>
            </div>
            <p className="ap_lead">
              Your agreement names the projects you are empanelled for. Explore each community in detail to prepare for client conversations.
            </p>
          </div>
          <div className="ap_grid">
            {ONGOING.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="ap_section ap_section--sand" id="how-it-works">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">How it works</p>
              <h2 className="ap_h2">From application to brokerage in four steps.</h2>
            </div>
          </div>
          <div className="ap_cards">
            {CP_STEPS.map((s, i) => (
              <article className="ap_card ap_reveal" key={s.title}>
                <span className="ap_card-index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">Eligibility</p>
              <h2 className="ap_h2">What we need from you.</h2>
            </div>
            <p className="ap_lead">
              Real estate agents who facilitate sales in a registered project must hold a RERA agent registration. Keep these ready for a quick empanelment.
            </p>
          </div>
          <ul className="ap_checklist ap_reveal">
            {CP_REQUIREMENTS.map((r) => (
              <li key={r}>
                <span aria-hidden="true">✓</span>
                {r}
              </li>
            ))}
          </ul>
          <p className="ap_checklist-note ap_reveal">
            Commission rates and payout timelines are project-specific and are shared with you during empanelment, not on this page.
          </p>
        </div>
      </section>

      <section className="ap_section ap_section--sand" id="apply">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">Apply</p>
              <h2 className="ap_h2">Become a channel partner.</h2>
            </div>
            <p className="ap_lead">Tell us about your business. Our team will verify your details and get back to you with the next steps.</p>
          </div>
        </div>
        <div className="ap_container ap_contact ap_contact--fill">
          <div className="ap_reveal">
            <ul className="ap_info">
              <li>
                <small>Partner desk</small>
                <a href="mailto:info@anandahomes.co.in?subject=Channel%20partner%20enquiry">info@anandahomes.co.in</a>
              </li>
              <li>
                <small>Phone</small>
                <a href="tel:+917679777888">+91-7679777888</a>
              </li>
              <li>
                <small>Office</small>
                Dev n Dev Layout, Plot No. 17 &amp; 18,
                <br />
                Beside Allu Studios, Kokapet,
                <br />
                Hyderabad, Telangana 500075
              </li>
            </ul>
          </div>
          <form className="ap_form ap_reveal" id="partnerForm" noValidate ref={formRef} onSubmit={onSubmit}>
            <div className="ap_field">
              <label htmlFor="cp-name">Full name</label>
              <input id="cp-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="ap_field">
              <label htmlFor="cp-firm">Firm / agency name</label>
              <input id="cp-firm" name="firm" type="text" autoComplete="organization" />
            </div>
            <div className="ap_field">
              <label htmlFor="cp-phone">Phone number</label>
              <div style={{ display: "grid", gridTemplateColumns: "96px minmax(0,1fr)", gap: "8px" }}>
                <select id="cp-code" name="code" aria-label="Country code">
                  <option>+91</option>
                  <option>+1</option>
                  <option>+44</option>
                </select>
                <input id="cp-phone" name="phone" type="tel" autoComplete="tel-national" required />
              </div>
            </div>
            <div className="ap_field">
              <label htmlFor="cp-email">Email</label>
              <input id="cp-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="ap_field">
              <label htmlFor="cp-type">Partner type</label>
              <select id="cp-type" name="type" defaultValue="">
                <option value="">Select type</option>
                {PARTNER_TYPES.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </div>
            <div className="ap_field">
              <label htmlFor="cp-rera">TS-RERA agent registration no.</label>
              <input id="cp-rera" name="rera" type="text" required />
            </div>
            <div className="ap_field ap_field--full">
              <label htmlFor="cp-area">City / areas of operation</label>
              <input id="cp-area" name="area" type="text" />
            </div>
            <div className="ap_field ap_field--full">
              <label htmlFor="cp-remarks">About your business</label>
              <textarea id="cp-remarks" name="remarks" rows={4}></textarea>
            </div>
            <div className="ap_form-foot">
              <button type="submit" className="ap_btn">
                Send application <span aria-hidden="true">→</span>
              </button>
              <p role="status">{status}</p>
            </div>
          </form>
        </div>
      </section>

      <section className="ap_section" id="faq">
        <div className="ap_container ap_faq">
          <div className="ap_faq-aside ap_reveal">
            <p className="ap_eyebrow">Questions</p>
            <h2 className="ap_h2">Channel partner FAQs.</h2>
            <p className="ap_lead">
              Everything partners ask before joining. Need something else? <Link to="/contact">Talk to our team</Link>.
            </p>
          </div>
          <div className="ap_faq-list ap_reveal">
            {CP_FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div className={"ap_faq-item" + (isOpen ? " is-open" : "")} key={f.q}>
                  <h3>
                    <button type="button" id={`cp-faq-q${i}`} aria-expanded={isOpen} aria-controls={`cp-faq-a${i}`} onClick={() => setOpenFaq(isOpen ? -1 : i)}>
                      <span className="ap_faq-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="ap_faq-q">{f.q}</span>
                      <span className="ap_faq-icon" aria-hidden="true"></span>
                    </button>
                  </h3>
                  <div className="ap_faq-panel" id={`cp-faq-a${i}`} role="region" aria-labelledby={`cp-faq-q${i}`}>
                    <div>
                      <p>{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Cta
        title="Let's grow together."
        text="Join the Ananda Homes partner network and offer your clients homes built on trust since 2007."
        primary={["Apply to partner", "/channel-partner#apply"]}
        secondary={["View projects", "/projects"]}
      />
    </InnerPage>
  );
}
