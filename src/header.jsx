import { useState } from 'react'
import './App.css'

function Header({ onMenuClick }) {
  return (
    <header className="app-header">
      <button
        className="menu-button"
        onClick={onMenuClick}
        aria-label="Toggle navigation"
        aria-expanded="false"
      >
        ☰
      </button>

      <h2>Application Name</h2>
    </header>
  );
}


export default Header;