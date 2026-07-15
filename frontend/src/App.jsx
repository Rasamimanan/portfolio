import React from "react";
import { Routes, Route } from "react-router-dom";
import Portfolio from "./pages/Portfolio.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/admin/*" element={<AdminLayout />} />
    </Routes>
  );
}
