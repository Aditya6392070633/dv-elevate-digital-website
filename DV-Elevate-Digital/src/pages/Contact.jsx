import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SendMailButton from "../components/SendMailButton";
import { formatEnquiry } from "../data/enquiry";
import PageHero from "../components/PageHero";
import { categories, services } from "../data/services";
import { site } from "../data/site";
import { useSEO } from "../hooks/useSEO";
const offerings = [
  ...new Set([
    ...categories.map((c) => c.title),
    "Website Development",
    "Custom School ERP Software",
    "Educational Book Design",
    "Graphic Design",
    "Other",
  ]),
];
const FAQs = [
  [
    "How long does a project take?",
    "A brochure website typically takes two to three weeks. An e-commerce or app build may take four to eight weeks, depending on the scope. We confirm milestones in your proposal.",
  ],
  [
    "Can we work together from the US or UK?",
    "Yes. Our team is based in Noida, India. Share your time zone and preferred meeting window so we can agree on call times, written updates and review dates.",
  ],
  [
    "What should I include in my brief?",
    "Share the audience, business goal, deadline and any existing brand or project assets. Let us know what domain, hosting or existing systems the project will need to work with.",
  ],
  [
    "What happens after launch?",
    "We offer maintenance plans covering updates, backups, monitoring and small content changes. We agree on the support scope with you before handover.",
  ],
];
export default function Contact() {
  useSEO({
    title: "Start a Project | DV Elevate Digital",
    description:
      "Discuss a website, school ERP, design or marketing project with our Noida team. Enquiries welcome from India, the US and the UK.",
    path: "/contact",
  });
  const [params] = useSearchParams();
  const requested = params.get("service");
  const requestedService = services.find((s) => s.title === requested)?.title;
  const choices =
    requestedService && !offerings.includes(requestedService)
      ? [requestedService, ...offerings]
      : offerings;
  const [service, setService] = useState(
    () => requestedService || (offerings.includes(requested) ? requested : ""),
  );
  useEffect(() => {
    setService(
      requestedService || (offerings.includes(requested) ? requested : ""),
    );
  }, [requested, requestedService]);
  const [brief, setBrief] = useState(null),
    [copied, setCopied] = useState(false);
  const [showMap, setShowMap] = useState(false);
  function prepare(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    setCopied(false);
    setBrief({ body: formatEnquiry(f), fields: f });
  }
  function reset() {
    if (brief) setBrief(null);
    setCopied(false);
  }
  return (
    <>
      <PageHero
        eyebrow="Contact the studio"
        title="Tell us what you have in mind."
        copy="Share your goals and your ideal timeline. Our Noida team welcomes project enquiries from India, the US and the UK."
        crumbs={[{ label: "Contact" }]}
      />
      <div className="container-x contact-layout section-pad">
        <form className="brief-form" onSubmit={prepare} onChange={reset}>
          <h2>Project enquiry</h2>
          <p>
            Prepare your brief, then send it by email or WhatsApp. Fields marked
            * are required.
          </p>
          <div className="field-pair">
            <label>
              Full name *
              <input name="name" required autoComplete="name" maxLength="100" />
            </label>
            <label>
              Email address *
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength="200"
              />
            </label>
          </div>
          <div className="field-pair">
            <label>
              Organisation
              <input
                name="company"
                autoComplete="organization"
                maxLength="150"
              />
            </label>
            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength="45"
              />
            </label>
          </div>
          <label>
            Service required *
            <select
              name="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">Choose a service</option>
              {choices.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <div className="field-pair">
            <label>
              Estimated budget
              <select name="budget">
                <option value="">Select if known</option>
                {[
                  "Under USD 250",
                  "USD 250–500",
                  "USD 500–1,000",
                  "USD 1,000–2,500",
                  "USD 2,500+",
                  "Please quote in GBP",
                  "Please quote in INR",
                  "Not sure yet",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Time zone
              <input
                name="timezone"
                placeholder="e.g. London or US Eastern"
                maxLength="80"
              />
            </label>
          </div>
          <label>
            Project details *
            <textarea
              name="message"
              required
              rows="5"
              maxLength="3000"
              placeholder="What would you like to build or improve?"
            />
          </label>
          <button type="submit" className="btn-primary">
            Prepare my enquiry
          </button>{" "}
          <Link className="form-privacy" to="/privacy-policy">
            Privacy policy
          </Link>
          {brief && (
            <section className="brief-ready" aria-live="polite">
              <h3>Your brief is ready</h3>
              <p>
                Send your brief directly to {site.email}, or share it on WhatsApp.
              </p>
              <div>
                <SendMailButton key={brief.body} fields={brief.fields} />
                <a
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(brief.body)}`}
                >
                  Open WhatsApp
                </a>
              </div>
              <label>
                Prepared brief
                <textarea
                  readOnly
                  rows="5"
                  value={brief.body}
                  onFocus={(e) => e.target.select()}
                />
              </label>
              <button
                type="button"
                className="underlink"
                onClick={async (e) => {
                  const field =
                    e.currentTarget.previousElementSibling.querySelector(
                      "textarea",
                    );
                  try {
                    await navigator.clipboard.writeText(brief.body);
                    setCopied(true);
                  } catch {
                    field.focus();
                    field.select();
                  }
                }}
              >
                {copied ? "Copied" : "Copy brief"}
              </button>
            </section>
          )}
        </form>
        <aside className="contact-aside">
          <span className="eyebrow">Direct contact</span>
          <h2>Talk to the team</h2>
          <p>We typically reply within one business day.</p>
          <dl>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
            <dt>Call or WhatsApp</dt>
            <dd>
              <a href={`tel:${site.phoneHref}`}>{site.phone}</a> ·{" "}
              <a href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a>
            </dd>
            <dt>Office</dt>
            <dd>
              {site.address}
              <br />
              <a
                href="https://www.google.com/maps/search/?api=1&query=Sector+63+Noida+Uttar+Pradesh"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
              </a>
            </dd>
          </dl>
          {showMap ? (
            <iframe
              title="Office location in Sector 63, Noida"
              src="https://www.google.com/maps?q=Sector%2063%2C%20Noida&output=embed"
              className="office-map"
              loading="lazy"
            />
          ) : (
            <button
              type="button"
              className="btn-outline mt-5"
              onClick={() => setShowMap(true)}
            >
              Load office map
            </button>
          )}
        </aside>
      </div>
      <section className="studio-section">
        <div className="container-x section-pad">
          <h2 className="section-title">Common questions</h2>
          <div className="faq-list">
            {FAQs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
