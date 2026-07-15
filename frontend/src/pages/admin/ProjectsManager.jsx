import React, { useEffect, useState } from "react";
import { getProjects, createProject, updateProject, deleteProject } from "../../lib/api.js";

const EMPTY = {
  title: "",
  technologies: "",
  image_url: "",
  video_url: "",
  demo_url: "",
  github_url: "",
  order_index: 0,
  description: "",
};

const inputClass =
  "bg-surface border border-border rounded-lg px-3.5 py-2.5 text-text font-sans text-[0.92rem] resize-y";
const labelClass = "flex flex-col gap-1.5 text-sm text-muted";

export default function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState(null);
  const [formOpen, setFormOpen] = useState(false);

  const refresh = () => getProjects().then(setProjects);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const startEdit = (project) => {
    setEditingId(project.id);
    setForm({ ...EMPTY, ...project });
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setForm(EMPTY);
    setEditingId(null);
    setFormOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    try {
      if (editingId) {
        await updateProject(editingId, form);
        setStatus({ type: "success", text: "✅ Voaova ny projet." });
      } else {
        await createProject(form);
        setStatus({ type: "success", text: "✅ Voampiditra ny projet vaovao." });
      }
      resetForm();
      refresh();
    } catch (err) {
      setStatus({ type: "error", text: `❌ ${err.message}` });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Hofafana tokoa ve ity projet ity?")) return;
    try {
      await deleteProject(id);
      refresh();
    } catch (err) {
      setStatus({ type: "error", text: `❌ ${err.message}` });
    }
  };

  return (
    <>
      <div className="bg-surface border border-border rounded-xl p-5">
        <button
          type="button"
          onClick={() => setFormOpen((o) => !o)}
          className="inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg bg-accent text-[#0c1210] font-bold transition-transform hover:-translate-y-0.5 hover:bg-[#5adba0]"
        >
          {formOpen ? "Hidio ny formulaire" : "+ Ampio projet vaovao"}
        </button>

        {formOpen && (
          <form className="flex flex-col gap-4 mt-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className={labelClass}>
                Anaran'ny projet
                <input type="text" name="title" value={form.title} onChange={handleChange} required className={inputClass} />
              </label>
              <label className={labelClass}>
                Teknolojia (misaraka faingotra: React, Node.js…)
                <input type="text" name="technologies" value={form.technologies} onChange={handleChange} className={inputClass} />
              </label>
              <label className={labelClass}>
                Rohin'ny sary demo
                <input type="url" name="image_url" value={form.image_url} onChange={handleChange} placeholder="https://…" className={inputClass} />
              </label>
              <label className={labelClass}>
                Rohin'ny video demo (Youtube na URL mivantana)
                <input type="url" name="video_url" value={form.video_url} onChange={handleChange} placeholder="https://…" className={inputClass} />
              </label>
              <label className={labelClass}>
                Rohin'ny demo (live)
                <input type="url" name="demo_url" value={form.demo_url} onChange={handleChange} placeholder="https://…" className={inputClass} />
              </label>
              <label className={labelClass}>
                Rohin'ny code source
                <input type="url" name="github_url" value={form.github_url} onChange={handleChange} placeholder="https://github.com/…" className={inputClass} />
              </label>
              <label className={labelClass}>
                Filaharana (order_index, isa)
                <input type="number" name="order_index" value={form.order_index} onChange={handleChange} className={inputClass} />
              </label>
            </div>
            <label className={labelClass}>
              Famaritana
              <textarea name="description" rows="3" value={form.description} onChange={handleChange} className={inputClass} />
            </label>
            <div className="flex gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg bg-accent text-[#0c1210] font-bold transition-transform hover:-translate-y-0.5 hover:bg-[#5adba0]"
              >
                {editingId ? "Tehirizo ny fanovana" : "Tehirizo ny projet"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg border border-border text-text hover:border-accent hover:text-accent"
              >
                Ajanony
              </button>
            </div>
            {status && (
              <p className={`font-mono text-sm ${status.type === "success" ? "text-accent" : "text-danger"}`}>
                {status.text}
              </p>
            )}
          </form>
        )}
      </div>

      <div className="flex flex-col gap-3 mt-4">
        {loading && <p className="text-muted font-mono">Mbola miloadina…</p>}
        {!loading && projects.length === 0 && <p className="text-muted font-mono">Mbola tsy misy projet.</p>}
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex items-center gap-4 bg-surface border border-border rounded-lg px-5 py-3.5 flex-wrap"
          >
            <span className="font-mono flex-1 min-w-[160px]">{project.title}</span>
            <div className="flex gap-2.5">
              <button
                onClick={() => startEdit(project)}
                className="font-mono text-xs border border-border text-text rounded-md px-2.5 py-1.5 hover:border-accent hover:text-accent"
              >
                Ovay
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="font-mono text-xs border border-border text-text rounded-md px-2.5 py-1.5 hover:border-danger hover:text-danger"
              >
                Fafao
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
