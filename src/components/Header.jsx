import { useState } from 'react';
import ThemeToggle from './ThemeToggle'

const Header = ({ darkMode, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">
            <h2>Abdullah Shakeel</h2>
          </div>
          
          {/* Desktop Theme Toggle */}
          <div className="theme-toggle-desktop">
            <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
          </div>
          
          {/* Hamburger Menu Button */}
          <button 
            className={`hamburger ${isMenuOpen ? 'hamburger--active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`nav-links ${isMenuOpen ? 'nav-links--active' : ''}`}>
            <li><a href="#home" onClick={closeMenu}>Home</a></li>
            <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
            <li><a href="#certifications" onClick={closeMenu}>Certifications</a></li>
            <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
            <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
            <li className="theme-toggle-mobile">
              <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header