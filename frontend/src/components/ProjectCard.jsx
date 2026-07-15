import React from "react";

export default function ProjectCard({ project, onOpenDemo }) {
  const techs = (project.technologies || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <article className="bg-surface border border-border rounded-xl overflow-hidden flex flex-col transition-all hover:border-accent hover:-translate-y-1">
      <button
        className="relative border-0 p-0 m-0 w-full aspect-[16/10] bg-surface-2 cursor-pointer overflow-hidden"
        onClick={() => onOpenDemo(project)}
        aria-label="Jereo ny demo"
      >
        {project.image_url ? (
          <img
            src={project.image_url}
            alt={`Demo ${project.title}`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-border text-4xl">◆</div>
        )}
        {project.video_url && (
          <span className="absolute bottom-2.5 right-2.5 bg-black/65 text-accent font-mono text-xs px-2.5 py-1 rounded-full">
            ▶ Video
          </span>
        )}
      </button>

      <div className="p-5 flex flex-col gap-2.5 flex-1">
        <h3 className="m-0 font-mono text-base">{project.title}</h3>
        <p className="m-0 text-muted text-sm flex-1">{project.description}</p>
        {techs.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {techs.map((t) => (
              <span
                key={t}
                className="font-mono text-[0.72rem] bg-accent-soft text-accent px-2.5 py-0.5 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-4 mt-1">
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener"
              className="font-mono text-[0.82rem] text-accent-2 hover:underline"
            >
              Live demo →
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener"
              className="font-mono text-[0.82rem] text-accent-2 hover:underline"
            >
              Code source →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
