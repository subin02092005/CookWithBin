import React from "react";

function Header() {
  return (
    <header className="header">
      <h1>CookWithBin</h1>
      <nav>
        <ul className="header">
            <li><a href="/">Home</a></li>
            <li><a href="/recipes">Favorite</a></li>
            <li><a href="/about">About</a></li>
        </ul>
      </nav>
    </header>
  );
}
export default Header;