import React, { useEffect, useState } from "react";
import { getProjects } from "../lib/api.js";
import ProjectCard from "./ProjectCard.jsx";
import DemoModal from "./DemoModal.jsx";

export default function Projects() {
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState(null);
  const [activeDemo, setActiveDemo] = useState(null);

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section className="max-w-content mx-auto px-6 py-16" id="projects">
      <h2 className="font-mono text-2xl flex items-baseline gap-3 mb-1">
        <span className="text-accent text-base border border-border px-2 py-0.5 rounded-md">01</span> Projets
      </h2>
      <p className="text-muted mb-10 max-w-[60ch]">
        Ireto ny sasany amin'ny projet efa nataoko. Kitiho ny sary/video mba hijerena ny demo.
      </p>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        {error && <p className="text-muted font-mono">Tsy afaka naka ny projet amin'izao fotoana izao.</p>}

        {!error && projects === null && (
          <>
            <div className="h-[280px] rounded-xl border border-border bg-[linear-gradient(100deg,#1e2529_30%,#232b30_50%,#1e2529_70%)] bg-[length:200%_100%] animate-shimmer"></div>
            <div className="h-[280px] rounded-xl border border-border bg-[linear-gradient(100deg,#1e2529_30%,#232b30_50%,#1e2529_70%)] bg-[length:200%_100%] animate-shimmer"></div>
            <div className="h-[280px] rounded-xl border border-border bg-[linear-gradient(100deg,#1e2529_30%,#232b30_50%,#1e2529_70%)] bg-[length:200%_100%] animate-shimmer"></div>
          </>
        )}

        {!error && projects?.length === 0 && (
          <p className="text-muted font-mono">Mbola tsy misy projet nampidirina. Averina tsy ho ela.</p>
        )}

        {!error &&
          projects?.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenDemo={setActiveDemo} />
          ))}
      </div>

      {activeDemo && <DemoModal project={activeDemo} onClose={() => setActiveDemo(null)} />}
    </section>
  );
}
