import React, { useEffect, useState } from "react";
import { getProfile } from "../lib/api.js";
import Topbar from "../components/Topbar.jsx";
import Hero from "../components/Hero.jsx";
import Projects from "../components/Projects.jsx";
import CvSection from "../components/CvSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import Footer from "../components/Footer.jsx";

export default function Portfolio() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="noise-overlay" aria-hidden="true"></div>
      <Topbar />
      <main>
        <Hero profile={profile} loading={loading} error={error} />
        <Projects />
        <CvSection profile={profile} />
        <ContactSection profile={profile} />
      </main>
      <Footer />
    </>
  );
}
