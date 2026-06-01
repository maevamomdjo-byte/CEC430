import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {

  return (
    <div className="sidebar bg-dark text-white p-4">
      <h5 className="mb-4">Menu</h5>
      <nav className="nav flex-column">
        <Link to="/" className="nav-link text-white">
          🏠 Home
        </Link>
        <Link to="/about" className="nav-link text-white">
          ℹ️ About
        </Link>
        <Link to="/contact" className="nav-link text-white">
          📧 Contact
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;