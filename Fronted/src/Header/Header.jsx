import React from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

export default function Header() {

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="left">
          <div className="logo">
            <div className="logo-badge"><NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            <p>E</p>
          </NavLink></div>
            <span className="brand"><NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            EliteStore
          </NavLink></span>
          </div>
        </div>

        <nav className="center">
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            About
          </NavLink>
          <NavLink to="/deals" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Deals
          </NavLink>
          <NavLink to="/footer" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Categories
          </NavLink>
        </nav>

        <div className="right">
          <div className="search">
            <input className="search-input" placeholder="Search products..." />
          </div>
          <button className="icon-btn" aria-label="cart">🛒</button>
          <button className="icon-btn" aria-label="account">👤</button>
        </div>
      </div>
    </header>
  );
}