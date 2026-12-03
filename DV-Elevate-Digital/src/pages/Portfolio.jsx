import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import ProjectCard from "../components/ProjectCard";
import ProjectDialog from "../components/ProjectDialog";
import Publication from "../components/Publication";
import { portfolio, matchesProjectCategory } from "../data/portfolio";
import { concepts } from "../data/studio";
import { useSEO } from "../hooks/useSEO";
const clientTypes = [
  "All",
  ...new Set(
    portfolio.flatMap((p) => [
      p.category,
      ...(p.related || []).map((r) => r.category),
    ]),
  ),
];
const conceptTypes = [
  "All concepts",
  ...new Set(concepts.map((p) => p.category)),
];
function Filters({ options, active, onChange, label }) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map((value) => (
        <button
          key={value}
          aria-pressed={active === value}
          onClick={() => onChange(value)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
export default function Portfolio() {
  useSEO({
    title: "Portfolio & Design Concepts | DV Elevate Digital",
    description:
      "Explore client websites and six studio concepts for schools, publishers and education campaigns.",
    path: "/portfolio",
  });
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#concepts")
      document.getElementById("concepts")?.scrollIntoView();
  }, [hash]);
  const [active, setActive] = useState("All"),
    [kind, setKind] = useState("All concepts"),
    [selected, select] = useState(null);
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our work, in detail."
        copy="Explore client websites across sectors, then browse education and publishing concepts from the studio."
        crumbs={[{ label: "Portfolio" }]}
      />
      <section className="container-x section-pad">
        <h2 className="section-title">Client projects</h2>
        <Filters
          options={clientTypes}
          active={active}
          onChange={setActive}
          label="Client project category"
        />
        <div className="project-grid">
          {portfolio
            .filter(
              (p) => active === "All" || matchesProjectCategory(p, active),
            )
            .map((p) => (
              <ProjectCard key={p.slug} project={p} onOpen={select} />
            ))}
        </div>
      </section>
      <section id="concepts" className="studio-section">
        <div className="container-x section-pad">
          <span className="eyebrow">Studio concepts</span>
          <h2 className="section-title">Education &amp; publishing</h2>
          <p className="section-intro">
            Six illustrative project concepts from the ManishTech Solutions
            portfolio explore school workflows, learning materials and campaign
            design.
          </p>
          <Filters
            options={conceptTypes}
            active={kind}
            onChange={setKind}
            label="Concept category"
          />
          <div className="concept-grid">
            {concepts
              .filter((c) => kind === "All concepts" || kind === c.category)
              .map((c) => (
                <article className="concept-card" key={c.id}>
                  {c.id === "workbook" && (
                    <div className="concept-art">
                      <Publication />
                    </div>
                  )}
                  <small>{c.category} · Demo concept</small>
                  <h3>{c.title}</h3>
                  <p>{c.summary}</p>
                  <footer>{c.tools}</footer>
                </article>
              ))}
          </div>
          <Link className="btn-primary mt-8" to="/contact">
            Discuss a project
          </Link>
        </div>
      </section>
      {selected && (
        <ProjectDialog project={selected} onClose={() => select(null)} />
      )}
    </>
  );
}
