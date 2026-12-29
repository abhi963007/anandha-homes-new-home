import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import InnerPage from "../components/InnerPage";
import PageHero from "../components/PageHero";
import { SITE } from "../data/site";
import { PAGE_META } from "../seo/meta";

const PROJECT_OPTIONS = ["The Legacy", "The Drizzle", "The Sky 49", "The Ozone Heights"];
const BHK_OPTIONS = ["2", "2.5", "3", "3.5"];
const BUDGET_OPTIONS = ["50 lacs – 80 lacs", "80 lacs – 1 cr", "1 cr – 1.5 cr"];
const MAP_SRC =
  "https://maps.google.com/maps?q=Dev%20n%20Dev%20Layout%2C%20Plot%20No.17%20%26%2018%2C%20beside%20Allu%20Studios%2C%20Kokapet%2C%20Hyderabad%20500075&t=m&z=15&output=embed&iwloc=near";
const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Ananda%20Homes%2C%20Dev%20n%20Dev%20Layout%2C%20Plot%20No.17%20%26%2018%2C%20beside%20Allu%20Studios%2C%20Kokapet%2C%20Hyderabad%20500075";
/* left-column photo: replace with a photo of the Kokapet office when one is available */
const VISUAL = {
  src: "/images/ananda-legacey-hd-evening.webp",
  alt: "The Legacy clubhouse and towers at dusk, Manikonda",
  caption: "The Legacy, Manikonda",
};
const IDLE_STATUS = "Your email app opens with the enquiry filled in, addressed to info@anandahomes.co.in.";

export default function Contact() {
  const { search } = useLocation();
  const formRef = useRef(null);
  const [status, setStatus] = useState(IDLE_STATUS);

  /* ?project=The%20Drizzle preselects that project */
  useEffect(() => {
    const select = formRef.current && formRef.current.elements.project;
    const wanted = new URLSearchParams(search).get("project");
    if (wanted && select) {
      Array.prototype.forEach.call(select.options, (opt) => {
        if (opt.value.toLowerCase() === wanted.toLowerCase()) select.value = opt.value;
      });
    }
  }, [search]);

  const onSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(formRef.current);
    const get = (key) => (data.get(key) || "").toString().trim();
    const lines = [
      "Name: " + get("first") + " " + get("last"),
      "Phone: " + get("code") + " " + get("phone"),
      "Email: " + get("email"),
      "Interested project: " + (get("project") || "-"),
      "BHK type: " + (get("bhk") || "-"),
      "Budget: " + (get("budget") || "-"),
      "",
      get("remarks"),
    ];
    const subject = "Enquiry from anandahomes website" + (get("project") ? " — " + get("project") : "");
    window.location.href =
      "mailto:info@anandahomes.co.in?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    setStatus("Opening your email app with the enquiry filled in…");
  };

  return (
    <InnerPage section="/contact" meta={PAGE_META.contact}>
      <PageHero
        title="Contact"
        sub="Let's talk about your next home"
        img="ananda-legacey-hd-gate.webp"
        alt="The Legacy entrance gate"
        vslug="contact"
      />
      <section className="ap_section">
        <div className="ap_container">
          <div className="ap_head ap_reveal">
            <div>
              <p className="ap_eyebrow">Get in touch</p>
              <h2 className="ap_h2">We'd love to hear from you.</h2>
            </div>
          </div>
        </div>
        <div className="ap_container ap_contact ap_contact--visual">
          <aside className="ap_visit ap_reveal" aria-label="Visit or contact us">
            <figure className="ap_visit-media">
              <img src={VISUAL.src} alt={VISUAL.alt} width="2000" height="1200" loading="lazy" />
              <figcaption>{VISUAL.caption}</figcaption>
            </figure>
            <ul className="ap_info ap_visit-info">
              <li className="ap_visit-wide">
                <small>Office</small>
                <address>
                  Dev n Dev Layout, Plot No. 17 &amp; 18, Beside Allu Studios, Kokapet, Hyderabad, Telangana 500075
                </address>
                <a className="ap_visit-link" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                  Get directions <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <small>Phone</small>
                <a href="tel:+917679777888">+91-7679777888</a>
              </li>
              <li>
                <small>Email</small>
                <a href="mailto:info@anandahomes.co.in">info@anandahomes.co.in</a>
              </li>
              <li className="ap_visit-wide">
                <small>Follow us</small>
                <div className="ap_socials">
                  {["Instagram", "Facebook", "YouTube"].map((name) => (
                    <a key={name} href={SITE.social[name]} target="_blank" rel="noopener noreferrer">
                      {name}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </aside>

          <form className="ap_form ap_reveal" id="enquiryForm" noValidate ref={formRef} onSubmit={onSubmit}>
            <div className="ap_field">
              <label htmlFor="first">First name</label>
              <input id="first" name="first" type="text" autoComplete="given-name" required />
            </div>
            <div className="ap_field">
              <label htmlFor="last">Last name</label>
              <input id="last" name="last" type="text" autoComplete="family-name" />
            </div>
            <div className="ap_field">
              <label htmlFor="phone">Phone number</label>
              <div style={{ display: "grid", gridTemplateColumns: "96px minmax(0,1fr)", gap: "8px" }}>
                <select id="code" name="code" aria-label="Country code">
                  <option>+91</option>
                  <option>+1</option>
                  <option>+44</option>
                </select>
                <input id="phone" name="phone" type="tel" autoComplete="tel-national" required />
              </div>
            </div>
            <div className="ap_field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="ap_field">
              <label htmlFor="project">Interested project</label>
              <select id="project" name="project" defaultValue="">
                <option value="">Select a project</option>
                {PROJECT_OPTIONS.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </div>
            <div className="ap_field">
              <label htmlFor="bhk">BHK type</label>
              <select id="bhk" name="bhk" defaultValue="">
                <option value="">Select BHK</option>
                {BHK_OPTIONS.map((x) => (
                  <option key={x} value={x}>
                    {x} BHK
                  </option>
                ))}
              </select>
            </div>
            <div className="ap_field ap_field--full">
              <label htmlFor="budget">Budget</label>
              <select id="budget" name="budget" defaultValue="">
                <option value="">Select a budget</option>
                {BUDGET_OPTIONS.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </div>
            <div className="ap_field ap_field--full">
              <label htmlFor="remarks">Remarks</label>
              <textarea id="remarks" name="remarks" rows={4}></textarea>
            </div>
            <div className="ap_form-foot">
              <button type="submit" className="ap_btn">
                Send enquiry <span aria-hidden="true">→</span>
              </button>
              <p id="enquiryStatus" role="status">
                {status}
              </p>
            </div>
          </form>
        </div>
      </section>

      <section className="ap_section ap_section--tight">
        <div className="ap_container">
          <div className="ap_map ap_reveal">
            <iframe
              title="Ananda Homes office, Kokapet, Hyderabad"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={MAP_SRC}
            ></iframe>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
