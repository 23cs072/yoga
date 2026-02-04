import { NavLink } from "react-router-dom";
import "./Navbar.css";

export const Navbar = () => {
  return (
    <header className="navbar">
      <h2 className="logo">Peace Yoga </h2>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/classes">Yoga Classes</NavLink>
        <NavLink to="/meditation">Meditation</NavLink>
        <NavLink to="/contact">Contact Us</NavLink>
        <NavLink to="/register" className="register-btn"> Registration</NavLink>
        <NavLink to="table">Table</NavLink>
      </nav>
    </header>
  )
}
