import React from 'react'
import NavBar from './components/NavBar/NavBar'
import Hero from './components/HeroSec/Hero'
import About from './components/About/About'
import Projects from './components/Projects/Projects'

const App = () => {
  return (
    <div className='container'>
      <NavBar />
      <Hero />
      <About />
      <Projects />
    </div>
  )
}

export default App
