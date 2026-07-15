import React from "react";

function toEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) {
      let id = u.searchParams.get("v");
      if (!id && u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    return null;
  } catch {
    return null;
  }
}

export default function DemoModal({ project, onClose }) {
  if (!project) return null;
  const embed = project.video_url ? toEmbedUrl(project.video_url) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative z-10 bg-surface border border-border rounded-xl p-6 max-w-3xl w-full max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Hidio"
          className="absolute top-3 right-3 bg-surface-2 border border-border text-text rounded-md w-8 h-8 cursor-pointer"
        >
          ✕
        </button>
        <div className="[&_img]:w-full [&_img]:rounded-md [&_video]:w-full [&_video]:rounded-md [&_iframe]:w-full [&_iframe]:aspect-video [&_iframe]:rounded-md">
          {project.video_url ? (
            embed ? (
              <iframe src={embed} allowFullScreen allow="autoplay; encrypted-media" title={project.title} />
            ) : (
              <video src={project.video_url} controls autoPlay />
            )
          ) : project.image_url ? (
            <img src={project.image_url} alt={`Demo ${project.title}`} />
          ) : (
            <p className="text-muted">Tsy misy sary/video demo ho an'ity projet ity.</p>
          )}
          <h3 className="mt-4 font-mono text-lg">{project.title}</h3>
        </div>
      </div>
    </div>
  );
}
