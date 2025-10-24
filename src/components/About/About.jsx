import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className='about' id='about'>
      <h1>About Me:</h1>
      <div className="content">
        <p>I’m a Front-End Developer with a strong passion 
          for creating clean, responsive, and user-friendly
           web applications. Beyond coding, I focus on crafting
           experiences that are visually appealing, fast, and accessible.
        </p>
        <hr />
        <p>I work with modern web technologies like <span className='highlight'> React, 
          JavaScript, HTML, and CSS, </span>turning ideas 
          into functional interfaces. My goal is to deliver 
          high-quality applications that not only look good 
          but also provide smooth and engaging interactions.
        </p>
        <hr />
        <p>I enjoy problem-solving, collaborating with others, 
          and continuously 
          learning new tools and techniques to enhance my craft.
        </p>
      </div>
      <button>Viwe Projects</button>
    </div>
  )
}

export default About
