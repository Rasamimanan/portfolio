import React, { useState } from "react";
import { getToken, clearToken } from "../../lib/api.js";
import AdminLogin from "./AdminLogin.jsx";
import AdminDashboard from "./AdminDashboard.jsx";

export default function AdminLayout() {
  const [token, setTokenState] = useState(getToken());

  const handleLogout = () => {
    clearToken();
    setTokenState(null);
  };

  if (!token) {
    return <AdminLogin onLoggedIn={() => setTokenState(getToken())} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}
