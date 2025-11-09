import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Certifications from './components/Certifications'
import Skills from './components/Skills'
import Projects from './components/Project'
import ContactFooter from './components/ContactFooter'


function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true)
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const toggleTheme = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className="App">
      <Header darkMode={darkMode} toggleTheme={toggleTheme} />
      <Hero />
      <Skills />
      <Certifications />
      <Projects/>
      <ContactFooter/>
    </div>
  )
}

export default App