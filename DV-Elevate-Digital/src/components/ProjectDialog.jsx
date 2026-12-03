import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import SiteImage from "./SiteImage";
export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    dialog.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      className="project-dialog"
      ref={ref}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div className="dialog-content">
        <header>
          <div>
            <small>{project.category}</small>
            <h2 id="project-title">{project.name}</h2>
          </div>
          <button autoFocus onClick={onClose} aria-label="Close project">
            ×
          </button>
        </header>
        <p>{project.summary}</p>
        <p className="project-url">{project.url}</p>
        {project.related?.map((page) => (
          <section className="related-deliverable" key={page.url}>
            <small>{page.category}</small>
            <h3>{page.name}</h3>
            <p>{page.summary}</p>
            <p className="project-url">{page.url}</p>
          </section>
        ))}
        <div className="dialog-links">
          <Link className="btn-primary" to="/contact">
            Discuss a similar project
          </Link>
          <a href={project.image} target="_blank" rel="noreferrer">
            Open full-size image
          </a>
        </div>
        <SiteImage
          src={project.image}
          alt={`Full website design for ${project.name}`}
          loading="eager"
        />
      </div>
    </dialog>
  );
}
