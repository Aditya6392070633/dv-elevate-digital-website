import SiteImage from "./SiteImage";
export default function ProjectCard({ project, onOpen }) {
  return (
    <button
      type="button"
      className="project-card"
      onClick={() => onOpen(project)}
    >
      <SiteImage
        src={project.image.replace(".webp", "-overview.webp")}
        alt={`Full-page overview of ${project.name}`}
      />
      <span className="project-caption">
        <span>
          <small>{project.category}</small>
          <strong>{project.name}</strong>
        </span>
        <span className="inspect" aria-hidden="true">
          ＋
        </span>
      </span>
    </button>
  );
}
