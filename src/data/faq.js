import { COMPLETED, ONGOING } from "./projects";
import { SITE } from "./site";

/* Answers use only facts already published on this site (About, project pages, Contact). */
export const FAQS = [
  {
    q: "What is Ananda Homes?",
    a: "Ananda Homes is a Hyderabad-based real estate developer established in 2007. It has delivered 20+ projects for 2,500+ happy customers and builds luxury apartments and gated communities in West Hyderabad, including Manikonda, Narsingi and Tellapur.",
  },
  {
    q: "Where is the Ananda Homes office?",
    a: `The Ananda Homes office is at ${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region} ${SITE.address.postalCode}. You can call ${SITE.phone} or email ${SITE.email}.`,
  },
  {
    q: "What are the ongoing projects by Ananda Homes?",
    a: `Ananda Homes' ongoing communities are ${ONGOING.map((p) => `${p.name} (${p.loc})`).join(", ")}. The Legacey is an 18.1-acre G+22 community with 2, 2.5 and 3 BHK homes in Manikonda; The Drizzle is a 9.38-acre lakeside gated community in Alkapoor Township; The Sky 49 offers 3 and 4 BHK sky residences across G+49 floors at Osman Nagar, Tellapur.`,
  },
  {
    q: "Which Ananda Homes projects are completed or ready to move?",
    a: `Completed and ready-to-move Ananda Homes communities include ${COMPLETED.slice(0, 6)
      .map((p) => p.name)
      .join(", ")} and more. See the Projects page for the full list of ${COMPLETED.length} completed communities.`,
  },
  {
    q: "Are Ananda Homes projects RERA registered?",
    a: "Ananda Homes states that all its projects are TS-RERA compliant. For example, The Drizzle is registered under TS-RERA P02400004975.",
  },
  {
    q: "What home sizes does Ananda Homes offer?",
    a: "The Legacey offers 2, 2.5 and 3 BHK homes, and The Sky 49 offers 3 and 4 BHK residences. The enquiry form lets you choose 2, 2.5, 3 or 3.5 BHK so the team can share what is available.",
  },
  {
    q: "How can I book a site visit with Ananda Homes?",
    a: `Use the enquiry form on the Contact page, call ${SITE.phone}, or email ${SITE.email}. Share the project, BHK type and budget you are interested in and the team will arrange a visit.`,
  },
  {
    q: "Why do buyers consider Manikonda for a home?",
    a: "Ananda Homes' market notes point to metro connectivity, quick access to IT hubs such as Gachibowli, HITEC City and the Financial District, a growing luxury housing segment and greener developments. Read the Blog for the full articles; figures there are indicative, not guarantees.",
  },
];
