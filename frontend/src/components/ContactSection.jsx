import React, { useState } from "react";
import { sendContactMessage } from "../lib/api.js";

const INITIAL_FORM = { name: "", email: "", message: "" };
const inputClass =
  "bg-surface border border-border rounded-lg px-3.5 py-3 text-text font-sans text-[0.95rem] resize-y focus:outline focus:outline-2 focus:outline-accent focus:outline-offset-1 focus:border-accent";

export default function ContactSection({ profile }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const email = profile?.email || "rasamimananafreddy@gmail.com";

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      await sendContactMessage(form);
      setStatus({ type: "success", text: "✅ Voaray ny hafatrao. Hisy valiny tsy ho ela!" });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({ type: "error", text: "❌ Tsy voalefa ny hafatra. Andramo indray na alefaso mail mivantana." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="max-w-content mx-auto px-6 py-16" id="contact">
      <h2 className="font-mono text-2xl flex items-baseline gap-3 mb-1">
        <span className="text-accent text-base border border-border px-2 py-0.5 rounded-md">03</span> Contact
      </h2>
      <p className="text-muted mb-10 max-w-[60ch]">
        Liana amin'ny stage, asa, na fiaraha-miasa? Alefaso hafatra na alefaso mail mivantana.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10">
        <div className="bg-surface border border-border rounded-xl p-7 h-fit">
          <a href={`mailto:${email}`} className="flex flex-col gap-1.5 group">
            <span className="font-mono text-accent text-sm">// mail mivantana</span>
            <span className="text-lg font-semibold break-all group-hover:text-accent">{email}</span>
          </a>
          {profile?.phone && <div className="mt-4 text-muted text-sm">☎ {profile.phone}</div>}
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1.5 text-sm text-muted">
            Anarana
            <input
              type="text"
              name="name"
              required
              placeholder="Anaranao"
              value={form.name}
              onChange={handleChange}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-muted">
            Email
            <input
              type="email"
              name="email"
              required
              placeholder="email@ohatra.com"
              value={form.email}
              onChange={handleChange}
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-muted">
            Hafatra
            <textarea
              name="message"
              rows="5"
              required
              placeholder="Soraty eto ny hafatrao…"
              value={form.message}
              onChange={handleChange}
              className={inputClass}
            />
          </label>
          <button
            type="submit"
            disabled={sending}
            className="self-start inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg bg-accent text-[#0c1210] font-bold transition-transform hover:-translate-y-0.5 hover:bg-[#5adba0] disabled:opacity-60 disabled:pointer-events-none"
          >
            {sending ? "Alefa…" : "Alefaso ny hafatra"}
          </button>
          {status && (
            <p
              className={`font-mono text-sm min-h-[1.2rem] ${
                status.type === "success" ? "text-accent" : "text-danger"
              }`}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
