// dashboard/src/components/RequireAuth.js
import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL || "http://localhost:3002";
const FRONTEND = process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000";

export const AuthContext = createContext({
  user: null,
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export default function RequireAuth({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/auth/me`, { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("not logged in");
        return res.json();
      })
      .then((data) => setUser(data.user))
      .catch(() => {
        window.location.href = `${FRONTEND}/signup?mode=login`;
      })
      .finally(() => setLoading(false));
  }, []);

  const logout = async () => {
    try {
      await axios.post(`${API}/api/auth/logout`, {}, { withCredentials: true });
    } catch {
      // Ignore network errors if backend is offline
    }
    setUser(null);
    window.location.href = `${FRONTEND}/signup?mode=login`;
  };

  if (loading) return <p style={{ padding: "24px" }}>Loading...</p>;
  if (!user) return null; // redirecting

  return (
    <AuthContext.Provider value={{ user, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
