// This component renders one project.
// React topic: Props. The parent decides WHAT to show; this card decides HOW it looks.
// React topic: Default props. If a project has no technologies, we use an empty list.
export function ProjectCard({ name, description, technologies = [], url }) {
  return (
    <article className="project-card">
      <h3>{name}</h3>
      <p>{description}</p>
      {technologies.length > 0 && (
        <p className="project-technologies">{technologies.join(" · ")}</p>
      )}
      {/* Show the link only when the project has one. */}
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          View {name}
        </a>
      )}
    </article>
  );
}
