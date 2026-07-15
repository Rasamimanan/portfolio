import React, { useEffect, useState } from "react";
import { getMessages } from "../../lib/api.js";

export default function MessagesList() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getMessages()
      .then(setMessages)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-muted font-mono">Mbola miloadina…</p>;
  if (error) return <p className="font-mono text-sm text-danger">{error}</p>;
  if (messages.length === 0) return <p className="text-muted font-mono">Mbola tsy misy hafatra voaray.</p>;

  return (
    <div className="flex flex-col gap-3">
      {messages.map((msg) => (
        <div key={msg.id} className="bg-surface border border-border rounded-lg px-5 py-4">
          <div className="font-mono text-xs text-muted mb-1.5">
            <strong className="text-accent">{msg.name}</strong> — {msg.email} ·{" "}
            {new Date(msg.created_at).toLocaleString("fr-FR")}
          </div>
          <p className="m-0">{msg.message}</p>
        </div>
      ))}
    </div>
  );
}
