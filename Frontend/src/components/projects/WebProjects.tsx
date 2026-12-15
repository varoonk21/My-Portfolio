import ProjectCard from "../cards/WebProjectCard";
import projects from "../../data/projects.json";

/* Curated featured projects (Section B): content is verified by hand,
   so the grid renders instantly and offline — no GitHub API fetch,
   no dead homepage links. */
export default function WebProjects() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
