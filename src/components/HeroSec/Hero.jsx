import React from 'react'
import './Hero.css'
import myImage from '../../assets/image.jpg'

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>Hy! I Am Suleiman Musa</h1>
        <p>A Front-End Developer passionate about building clean, responsive,<br />
          and user-focused web applications.
        </p>
        <p>I love turning ideas into beautiful,
          functional interfaces using modern <br />  web
          technologies like React, JavaScript, HTML, and CSS.
          My goal is <br /> to craft experiences that are fast,
          accessible, and visually appealing
        </p>
        <button>Contact Me</button>
      </div>
      <div className="hero-image">
        <img src={myImage} alt="Hero" />
      </div>
    </div>
  )
}

export default Hero
