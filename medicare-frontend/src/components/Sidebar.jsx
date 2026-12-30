
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Hospital Homepage", path: "/home", icon: "🏥" },
    { name: "Admin Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Patient Registration", path: "/patients", icon: "👥" },
    { name: "Doctor Management", path: "/doctors", icon: "👨‍⚕️" },
    { name: "Appointment Booking", path: "/appointments", icon: "📅" },
    { name: "Billing and Payment", path: "/billing", icon: "💳" },
    { name: "Medical Records", path: "/records", icon: "📋" },
  ];

  return (
    <aside className="sidebar">
      <h1 className="sidebar-logo">MEDICARE</h1>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        MAIN MENU
        <span>{menuOpen ? "▲" : "▼"}</span>
      </button>

      {menuOpen && (
        <nav className="sidebar-links">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <span className="menu-icon">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>
      )}
    </aside>
  );
}

export default Sidebar;
