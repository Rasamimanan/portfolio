import React from "react";

export default function CvSection({ profile }) {
  const cvUrl = profile?.cv_url || "";

  return (
    <section className="bg-bg-alt" id="cv">
      <div className="max-w-content mx-auto px-6 py-16">
        <h2 className="font-mono text-2xl flex items-baseline gap-3 mb-1">
          <span className="text-accent text-base border border-border px-2 py-0.5 rounded-md">02</span> Curriculum
          Vitae
        </h2>
        <p className="text-muted mb-10 max-w-[60ch]">
          CV mifanaraka amin'ny fomba professionnel, azo alaina amin'ny format PDF.
        </p>

        <div className="flex items-center gap-6 bg-surface border border-border rounded-xl p-7 flex-wrap">
          <div className="text-4xl">📄</div>
          <div className="flex-1 min-w-[200px]">
            <h3 className="m-0 mb-1 font-mono text-base">cv.pdf</h3>
            <p className="m-0 text-muted text-sm">
              {cvUrl
                ? "Kitiho eto ambany raha te-hijery na hampidina ny CV feno."
                : "Mbola tsy nampidirina ny CV. Averina tsy ho ela."}
            </p>
          </div>
          <a
            href={cvUrl || "#"}
            target={cvUrl ? "_blank" : undefined}
            rel="noopener"
            className={`inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg bg-accent text-[#0c1210] font-bold transition-transform hover:-translate-y-0.5 hover:bg-[#5adba0] ${
              !cvUrl ? "opacity-40 pointer-events-none" : ""
            }`}
          >
            Jereo / Alao ny CV
          </a>
        </div>
      </div>
    </section>
  );
}
