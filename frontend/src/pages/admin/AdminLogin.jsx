import React, { useState } from "react";
import { login, setToken } from "../../lib/api.js";

export default function AdminLogin({ onLoggedIn }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { token } = await login(password);
      setToken(token);
      onLoggedIn();
    } catch (err) {
      setError("Tsy mety ny mot de passe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-surface border border-border rounded-xl p-10 max-w-[420px] w-full flex flex-col gap-4"
      >
        <p className="font-mono text-accent text-sm m-0">// admin access</p>
        <h1 className="font-mono text-2xl m-0">Fidirana Admin</h1>
        <p className="text-muted max-w-[60ch]">
          Ampidiro ny mot de passe admin (ADMIN_PASSWORD) mba hanovana ny votoatin'ny portfolio.
        </p>
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="bg-bg border border-border rounded-lg px-3.5 py-3 text-text text-[0.95rem]"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center font-mono text-sm px-5 py-3 rounded-lg bg-accent text-[#0c1210] font-bold transition-transform hover:-translate-y-0.5 hover:bg-[#5adba0] disabled:opacity-60"
        >
          {loading ? "Mandeha…" : "Miditra"}
        </button>
        {error && <p className="font-mono text-sm text-danger">{error}</p>}
      </form>
    </section>
  );
}
