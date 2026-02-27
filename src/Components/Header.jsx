import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h2>MyPortfolio</h2>
      </div>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <button className="hire-btn">Contact Me</button>
    </header>
  );
}

export default Header;