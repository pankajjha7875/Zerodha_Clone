import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Navbar() {
  const [user, setUser] = useState(null);
  const apiUrl = (
    process.env.REACT_APP_API_URL || "http://localhost:3002"
  ).replace(/\/+$/, "");
  const dashboardUrl = (
    process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001"
  ).replace(/\/+$/, "");

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    axios
      .get(`${apiUrl}/api/auth/me`, {
        withCredentials: true,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      .then((res) => setUser(res.data?.user || null))
      .catch(() => setUser(null));
  }, [apiUrl]);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${apiUrl}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch {
      // Ignore errors
    }
    localStorage.removeItem("auth_token");
    setUser(null);
  };

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom bg-white sticky-top"
      style={{ backgroundColor: "#FFF" }}
    >
      <div className="container p-2">
        <Link className="navbar-brand" to="/">
          <img
            src="media/images/logo (1).svg"
            style={{ width: "25%" }}
            alt="Zerodha Logo"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <div className="d-flex ms-auto">
            <ul className="navbar-nav mb-lg-0 align-items-center">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/signup">
                  {user ? user.name : "Signup"}
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/product">
                  Product
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/pricing">
                  Pricing
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/support">
                  Support
                </Link>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link active text-primary fw-medium"
                  href={
                    user && localStorage.getItem("auth_token")
                      ? `${dashboardUrl}/#token=${encodeURIComponent(
                          localStorage.getItem("auth_token")
                        )}`
                      : dashboardUrl
                  }
                >
                  Kite
                </a>
              </li>
              {user && (
                <li className="nav-item">
                  <button
                    type="button"
                    className="btn btn-link nav-link text-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
