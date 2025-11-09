import ThemeToggle from './ThemeToggle'

const Header = ({ darkMode, toggleTheme }) => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">
            <h2>Abdullah Shakeel</h2>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#certifications">Certifications</a></li>
            <li><a href="#projects">projects</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header