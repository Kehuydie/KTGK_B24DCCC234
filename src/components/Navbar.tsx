import React from "react";
import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="nav-left">
          <Link to="/" className="logo">BlogManager</Link>
          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Trang chủ</NavLink>
            <NavLink to="/posts/create" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Viết bài</NavLink>
          </nav>
        </div>

        <div className="nav-right">
          <Link to="/posts/create" className="btn">+ Viết bài mới</Link>
        </div>
      </div>
    </header>
  );
}
