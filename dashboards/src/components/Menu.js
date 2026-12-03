import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "./RequireAuth";

const MENU_ITEMS = [
  { label: "Dashboard", path: "/" },
  { label: "Orders", path: "/orders" },
  { label: "Holdings", path: "/holdings" },
  { label: "Positions", path: "/positions" },
  { label: "Funds", path: "/funds" },
  { label: "Apps", path: "/apps" },
];

const getInitials = (name = "") => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ZU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Menu = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileRef = useRef(null);

  const getInitialIndex = (pathname) => {
    const idx = MENU_ITEMS.findIndex((item) => item.path === pathname);
    return idx >= 0 ? idx : 0;
  };

  const [selectedMenu, setSelectedMenu] = useState(() =>
    getInitialIndex(location.pathname)
  );

  useEffect(() => {
    setSelectedMenu(getInitialIndex(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
    setIsProfileDropdownOpen(false);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const displayName = user?.name || "USERID";
  const displayEmail = user?.email || "";
  const initials = getInitials(user?.name);

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <Link to="/" onClick={() => handleMenuClick(0)}>
        <img src="logo (1).png" alt="Kite Logo" style={{ width: "50px" }} />
      </Link>
      <div className="menus">
        <ul>
          {MENU_ITEMS.map((item, index) => (
            <li key={item.path}>
              <Link
                style={{ textDecoration: "none" }}
                to={item.path}
                onClick={() => handleMenuClick(index)}
              >
                <p
                  className={selectedMenu === index ? activeMenuClass : menuClass}
                >
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <hr />
        <div className="profile-wrapper" ref={profileRef}>
          <button
            type="button"
            className="profile profile-btn"
            onClick={handleProfileClick}
            aria-expanded={isProfileDropdownOpen}
            aria-haspopup="true"
          >
            <div className="avatar">{initials}</div>
            <p className="username">{displayName}</p>
          </button>

          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-header">
                <strong>{displayName}</strong>
                {displayEmail && <span>{displayEmail}</span>}
              </div>
              <Link
                to="/orders"
                className="profile-dropdown-item"
                onClick={() => handleMenuClick(1)}
              >
                Orders
              </Link>
              <Link
                to="/holdings"
                className="profile-dropdown-item"
                onClick={() => handleMenuClick(2)}
              >
                Holdings
              </Link>
              <Link
                to="/funds"
                className="profile-dropdown-item"
                onClick={() => handleMenuClick(4)}
              >
                Funds
              </Link>
              <a
                href={
                  process.env.REACT_APP_FRONTEND_URL || "http://localhost:3000"
                }
                className="profile-dropdown-item"
              >
                Main Website
              </a>
              <button
                type="button"
                className="profile-dropdown-item logout-btn"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
