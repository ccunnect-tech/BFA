import { useState } from "react";
import { Section } from "./Section";
import { ProjectCard } from "./ProjectCard";
import { TechFilter } from "./TechFilter";

// This component lets the visitor filter the projects by technology, and shows the cards.
// The projects come in as a prop: App loaded them from public/data/portfolio.json.
export function Projects({ projects }) {
  // React topic: State. One piece of state: which technology is selected.
  const [selectedTech, setSelectedTech] = useState("All");

  // React topic: Derived values. These are worked out from state on every render.
  // We do NOT keep them in extra state: they can never get out of date this way.
  const allTechs = ["All", ...new Set(projects.flatMap((project) => project.technologies ?? []))];
  const visibleProjects =
    selectedTech === "All"
      ? projects
      : projects.filter((project) => project.technologies?.includes(selectedTech));

  return (
    <Section id="projects" title="Projects" note={`Showing ${visibleProjects.length} of ${projects.length}`}>
      {/* React topic: Passing a function as a prop. setSelectedTech goes down as onSelect. */}
      <TechFilter options={allTechs} selected={selectedTech} onSelect={setSelectedTech} />
      <div className="project-grid">
        {/* React topic: Lists. The id from the data is the best key. */}
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            description={project.description}
            technologies={project.technologies}
            url={project.url}
          />
        ))}
      </div>
    </Section>
  );
}
