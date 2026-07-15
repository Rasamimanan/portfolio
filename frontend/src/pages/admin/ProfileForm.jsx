import React, { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../../lib/api.js";

const EMPTY = {
  full_name: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  photo_url: "",
  cv_url: "",
  github_url: "",
  linkedin_url: "",
  bio: "",
};

const inputClass =
  "bg-surface border border-border rounded-lg px-3.5 py-2.5 text-text font-sans text-[0.92rem] resize-y";
const labelClass = "flex flex-col gap-1.5 text-sm text-muted";

export default function ProfileForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile()
      .then((data) => data && setForm({ ...EMPTY, ...data }))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await updateProfile(form);
      setStatus({ type: "success", text: "✅ Voatahiry ny fiovana." });
    } catch (err) {
      setStatus({ type: "error", text: `❌ ${err.message}` });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-muted font-mono">Mbola miloadina…</p>;

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={labelClass}>
          Anarana feno
          <input type="text" name="full_name" value={form.full_name} onChange={handleChange} required className={inputClass} />
        </label>
        <label className={labelClass}>
          Titre (ohatra: Développeur Full-Stack)
          <input type="text" name="title" value={form.title} onChange={handleChange} required className={inputClass} />
        </label>
        <label className={labelClass}>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required className={inputClass} />
        </label>
        <label className={labelClass}>
          Telefaona
          <input type="text" name="phone" value={form.phone} onChange={handleChange} className={inputClass} />
        </label>
        <label className={labelClass}>
          Toerana
          <input type="text" name="location" value={form.location} onChange={handleChange} className={inputClass} />
        </label>
        <label className={labelClass}>
          Rohin'ny sary (photo_url)
          <input type="url" name="photo_url" value={form.photo_url} onChange={handleChange} placeholder="https://…" className={inputClass} />
        </label>
        <label className={labelClass}>
          Rohin'ny CV (PDF) — cv_url
          <input type="url" name="cv_url" value={form.cv_url} onChange={handleChange} placeholder="https://…/cv.pdf" className={inputClass} />
        </label>
        <label className={labelClass}>
          GitHub
          <input type="url" name="github_url" value={form.github_url} onChange={handleChange} placeholder="https://github.com/…" className={inputClass} />
        </label>
        <label className={labelClass}>
          LinkedIn
          <input type="url" name="linkedin_url" value={form.linkedin_url} onChange={handleChange} placeholder="https://linkedin.com/in/…" className={inputClass} />
        </label>
      </div>
      <label className={labelClass}>
        Bio fohy
        <textarea name="bio" rows="4" value={form.bio} onChange={handleChange} required className={inputClass} />
      </label>
      <button
        type="submit"
        disabled={saving}
        className="self-start inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg bg-accent text-[#0c1210] font-bold transition-transform hover:-translate-y-0.5 hover:bg-[#5adba0] disabled:opacity-60"
      >
        {saving ? "Mitahiry…" : "Tehirizo ny fiovana"}
      </button>
      {status && (
        <p className={`font-mono text-sm ${status.type === "success" ? "text-accent" : "text-danger"}`}>
          {status.text}
        </p>
      )}
    </form>
  );
}
