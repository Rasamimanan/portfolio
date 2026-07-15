import React from "react";

export default function Hero({ profile, loading, error }) {
  const name = profile?.full_name || "…";
  const title = profile?.title || "…";
  const location = profile?.location || "Madagasikara";
  const bio = error
    ? "Tsy afaka mifandray amin'ny backend amin'izao fotoana izao. Andramo indray afaka kelikely."
    : profile?.bio || (loading ? "Mbola miloadina ny mombamomba…" : "");
  const cvUrl = profile?.cv_url || "";

  return (
    <section
      className="max-w-content mx-auto px-6 pt-14 sm:pt-20 pb-20 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center"
      id="about"
    >
      <div className="bg-surface border border-border rounded-xl overflow-hidden flex font-mono text-sm shadow-editor">
        <div
          className="flex flex-col items-end px-3 py-6 text-gutter bg-surface-2 border-r border-border select-none"
          aria-hidden="true"
        >
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <span key={n} className="leading-[1.9rem] text-xs">
              {n}
            </span>
          ))}
        </div>
        <div className="p-5 sm:p-6 overflow-x-auto">
          <pre className="m-0 leading-[1.9rem] whitespace-pre">
            <span className="text-accent-2">const</span> <span className="text-text">developer</span> = {"{"}
            {"\n  "}
            <span className="text-prop">name</span>: <span className="text-accent">"{name}"</span>,{"\n  "}
            <span className="text-prop">role</span>: <span className="text-accent">"{title}"</span>,{"\n  "}
            <span className="text-prop">base</span>: <span className="text-accent">"{location}"</span>,{"\n  "}
            <span className="text-prop">status</span>: <span className="text-accent">"disponible"</span>
            <span className="animate-blink text-accent">▍</span>
            {"\n"}
            {"}"};
          </pre>
        </div>
      </div>

      <div className="flex flex-col items-start gap-4">
        <p className="font-mono text-accent text-sm m-0">// développeur informatique</p>
        <h1 className="font-mono text-[clamp(2rem,4vw,2.8rem)] font-extrabold m-0 tracking-tight">
          {name === "…" ? "Mbola miloadina…" : name}
        </h1>
        <p className="text-muted text-[1.05rem] max-w-[40ch] m-0">{bio}</p>
        <div className="flex gap-3 flex-wrap mt-2">
          <a
            href="#projects"
            className="inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg bg-accent text-[#0c1210] font-bold transition-transform hover:-translate-y-0.5 hover:bg-[#5adba0]"
          >
            Jereo ny projet
          </a>
          <a
            href={cvUrl || "#cv"}
            target={cvUrl ? "_blank" : undefined}
            rel="noopener"
            className={`inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg border border-border text-text transition-transform hover:-translate-y-0.5 hover:border-accent hover:text-accent ${
              !cvUrl ? "opacity-40 pointer-events-none" : ""
            }`}
          >
            Alao ny CV
          </a>
        </div>
        <div className="flex gap-4 mt-2">
          {profile?.github_url && (
            <a
              href={profile.github_url}
              target="_blank"
              rel="noopener"
              className="font-mono text-sm text-muted border-b border-border pb-0.5 hover:text-accent hover:border-accent"
            >
              GitHub
            </a>
          )}
          {profile?.linkedin_url && (
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener"
              className="font-mono text-sm text-muted border-b border-border pb-0.5 hover:text-accent hover:border-accent"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
