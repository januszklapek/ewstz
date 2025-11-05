import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
function Navigation() {
  return (
  <div className="navigation">
    <h1>
      Oliwier Walasiński
    </h1>
    <nav className="navigation__row-reverse">
      <ul className="navigation__row">
        <li>
          <Link to="/">Linki</Link>
        </li>
        <li>
          <Link to="/o_mnie">O mnie</Link>
        </li>
        <li>
          <Link to="/moje_hobby">Hobby</Link>
        </li>
      </ul>
    </nav>
  </div>
  );
}
export default Navigation;