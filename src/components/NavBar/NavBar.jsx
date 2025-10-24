import React from 'react'
import { useState } from 'react';
import './NavBar.css'
import logo from '../../assets/myLogo.png';

const NavBar = () => {

  const [activeLink, setActiveLink] = useState('home');

  const handleLinkClick = (link) => {
    setActiveLink(link);
  };

  return (
    <nav className="navbar">
      <div className="left-section">
        <img src={logo} alt="Logo" />
      </div>
      <div className='middle-section'>
        <a href="/" 
          className={activeLink === 'home' ? 'active' : ''} 
          onClick={() => handleLinkClick('home')}>Home</a>
        <a href="#about" 
          className={activeLink === 'about' ? 'active' : ''} 
          onClick={() => handleLinkClick('about')}>About</a>
        <a href="#projects" 
          className={activeLink === 'projects' ? 'active' : ''} 
          onClick={() => handleLinkClick('projects')}>Projects</a>
      </div>
      <div className="right-section">
        <button>Hire Me</button>
      </div>
    </nav>
  )
}

export default NavBar
