import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { processSteps } from "../data/studio";
import { site } from "../data/site";
import { useSEO } from "../hooks/useSEO";

const legal = {
  privacy: {
    name: "Privacy Policy",
    body: [
      [
        "Project enquiries",
        "The project form prepares a brief in your browser. Selecting Send mail sends your brief through our website to our Gmail inbox. You can also choose to share it on WhatsApp. The website does not save form submissions to a database.",
      ],
      [
        "How your details are used",
        "We use the details you send to respond, discuss your project and manage the relationship. We do not sell personal information. We keep correspondence as reasonably necessary for those purposes and applicable obligations.",
      ],
      [
        "External services",
        "Loading the office map connects to Google Maps. Opening WhatsApp, an email provider or a map link connects to the service you choose. Those providers handle information under their own policies. The hosting provider may process technical request information to deliver the website.",
      ],
      [
        "Your choices",
        "You can ask us about information you have shared, request a correction or ask us to remove it. Use the email address below to reach the team.",
      ],
    ],
  },
  terms: {
    name: "Terms of Service",
    body: [
      [
        "Website information",
        "This website describes our development, design and digital services. Scope, pricing and timelines are confirmed individually in writing.",
      ],
      [
        "Portfolio material",
        "The portfolio identifies illustrative concepts separately from client projects. Client-owned material is displayed with permission. Ownership of third-party material remains with its respective owner.",
      ],
      [
        "Project agreements",
        "Work begins once both parties agree in writing on deliverables, fees, payment milestones, revisions, responsibilities and the timeline.",
      ],
      [
        "External links",
        "External services maintain their own content and policies. Please refer to the relevant provider when using those services.",
      ],
    ],
  },
};
export default function StudioInfo({ page }) {
  const process = page === "process";
  const title = process ? "Our working process" : legal[page].name;
  const desc = process
    ? "From your first brief to launch, handover and support."
    : "Information about using the DV Elevate Digital website.";
  useSEO({
    title: `${title} | DV Elevate Digital`,
    description: desc,
    path: page === "privacy" ? "/privacy-policy" : `/${page}`,
  });
  return (
    <>
      <PageHero
        eyebrow={process ? "How we work" : "Website information"}
        title={title}
        copy={desc}
        crumbs={[{ label: title }]}
      />
      <section className="container-x section-pad">
        <div className="reading-list">
          {(process ? processSteps : legal[page].body).map(
            ([heading, copy], i) => (
              <article key={heading}>
                {process && (
                  <span className="step-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <div>
                  <h2>{heading}</h2>
                  <p>{copy}</p>
                </div>
              </article>
            ),
          )}
          {process ? (
            <Link to="/contact" className="btn-primary">
              Discuss your brief
            </Link>
          ) : (
            <p>
              Contact DV Elevate Digital at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
