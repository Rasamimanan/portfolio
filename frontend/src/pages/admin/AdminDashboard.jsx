import React, { useState } from "react";
import ProfileForm from "./ProfileForm.jsx";
import ProjectsManager from "./ProjectsManager.jsx";
import MessagesList from "./MessagesList.jsx";

const TABS = [
  { id: "profile", label: "profile", ext: ".js" },
  { id: "projects", label: "projects", ext: ".js" },
  { id: "messages", label: "messages", ext: ".js" },
];

export default function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div>
      <header className="sticky top-0 z-20 flex items-center gap-6 bg-bg-alt border-b border-border px-4 sm:px-6 py-3">
        <div className="flex items-center gap-2 font-mono text-xs text-muted shrink-0">
          <span className="w-2.5 h-2.5 rounded-full inline-block bg-danger"></span>
          <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#f2c05a]"></span>
          <span className="w-2.5 h-2.5 rounded-full inline-block bg-accent"></span>
          <span className="ml-2 hidden sm:inline">~/portfolio/admin</span>
        </div>
        <nav className="flex gap-1 flex-1 overflow-x-auto font-mono text-sm">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-t-md border whitespace-nowrap transition-colors bg-transparent cursor-pointer ${
                activeTab === tab.id
                  ? "text-accent bg-bg border-border border-b-bg"
                  : "text-muted border-transparent hover:text-text hover:bg-surface"
              }`}
            >
              {tab.label}
              <span className="text-accent-2/70">{tab.ext}</span>
            </button>
          ))}
        </nav>
        <button
          onClick={onLogout}
          className="font-mono text-sm px-4 py-2 rounded-lg border border-border text-text hover:border-accent hover:text-accent"
        >
          Mivoaka
        </button>
      </header>

      <main className="max-w-content mx-auto px-6 py-12">
        {activeTab === "profile" && (
          <section className="flex flex-col gap-6">
            <h2 className="font-mono text-2xl flex items-baseline gap-3">
              <span className="text-accent text-base border border-border px-2 py-0.5 rounded-md">01</span> Profile
              &amp; CV
            </h2>
            <ProfileForm />
          </section>
        )}

        {activeTab === "projects" && (
          <section className="flex flex-col gap-6">
            <h2 className="font-mono text-2xl flex items-baseline gap-3">
              <span className="text-accent text-base border border-border px-2 py-0.5 rounded-md">02</span> Projets
            </h2>
            <ProjectsManager />
          </section>
        )}

        {activeTab === "messages" && (
          <section className="flex flex-col gap-6">
            <h2 className="font-mono text-2xl flex items-baseline gap-3">
              <span className="text-accent text-base border border-border px-2 py-0.5 rounded-md">03</span> Hafatra
              voaray
            </h2>
            <MessagesList />
          </section>
        )}
      </main>
    </div>
  );
}
