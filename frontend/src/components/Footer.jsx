// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="text-center px-6 pt-8 pb-12 text-muted font-mono text-xs">
      <p>© {new Date().getFullYear()} — Natao tamin'ny fitiavana 🇲🇬 · React + Vite + Tailwind · Node.js + Neon + Render</p>
      <Link
        to="/admin"
        className="inline-block mt-2 text-muted/40 hover:text-muted transition-colors"
        aria-label="Admin"
      >
        •
      </Link>
    </footer>
  );
}