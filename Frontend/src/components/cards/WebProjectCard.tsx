import { Icon } from "@iconify/react";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  context: string;
  period: string;
  description: string;
  tech: string[];
  imageUrl: string;
  links: ProjectLink[];
}

interface Props {
  project: Project;
}

/* Designed placeholder for projects without a verified preview image:
   neutral material gradient + display initial, same radius/hairline
   system as real screenshots. Never a fake screenshot. */
function ProjectPlaceholder({ title }: { title: string }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-100 via-neutral-200 to-neutral-300"
    >
      <span className="cabinet text-6xl font-bold tracking-[-0.03em] text-neutral-900/70">
        {title.charAt(0)}
      </span>
    </div>
  );
}

export default function WebProjectCard({ project }: Props) {
  return (
    <article className="card-surface group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
        {project.imageUrl ? (
          <img
            alt={`${project.title} preview`}
            src={project.imageUrl}
            loading="lazy"
            decoding="async"
            width={800}
            height={500}
            className="h-full w-full object-cover transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <ProjectPlaceholder title={project.title} />
        )}
      </div>

      <div className="flex w-full grow flex-col p-6">
        <p className="meta-label mb-3">{project.period}</p>

        <h3 className="card-title mb-1.5">{project.title}</h3>
        <p className="mb-3 text-sm font-semibold tracking-[-0.01em] text-neutral-700">
          {project.context}
        </p>

        <p className="mb-6 grow text-[15px] leading-relaxed text-neutral-700">
          {project.description}
        </p>

        <ul aria-label="Technologies"className="mb-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech} className="chip-solid">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2.5">
          {project.links.map((link, index) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} ${link.label} (opens in a new tab)`}
              className={
                index === 0
                  ? "btn-primary min-h-11 px-5 py-2.5 text-sm"
                  : "pressable inline-flex min-h-11 items-center gap-1.5 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] text-neutral-900 shadow-[var(--shadow-soft)] hover:border-black/20"
              }
            >
              {link.label === "GitHub" && (
                <Icon icon="mdi:github"width="18"aria-hidden="true"/>
              )}
              {link.label}
              {link.label !== "GitHub" && (
                <Icon
                  icon="heroicons:arrow-up-right-20-solid"
                  width="16"
                  height="16"
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
