import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const links = ["home", "about", "experience", "projects", "services", "skills", "contact"];

const Header = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <header className={open ? "header open" : "header"}>
      <Link to="/" className="logo" onClick={() => setOpen(false)}>A<span>G</span></Link>
      <nav id="main-menu">
        {links.map((l, i) => (
          <Link key={l} data-nav={l} style={{ "--i": i }} to={l === "home" ? "/" : `/${l}`} onClick={() => setOpen(false)}>{l}</Link>
        ))}
      </nav>
      <Link to="/contact" className="btn primary" onClick={() => setOpen(false)}>Let's Talk →</Link>
      <button type="button" className="menu-toggle" onClick={() => setOpen(!open)}
        aria-expanded={open} aria-controls="main-menu" aria-label={open ? "Close menu" : "Open menu"}>
        <span /><span /><span />
      </button>
    </header>
  );
};

export default Header;
