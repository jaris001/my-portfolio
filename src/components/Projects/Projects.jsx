import React from 'react'
import './Projects.css'
import Card from './Card/Card'
import projectImage1 from '../../assets/projects/project_1.png'

const Projects = () => {
  return (
    <div className='projects' id ='projects'>
      <h1> My Projects:</h1>
      <div className='project-cards'>
        <Card
          title={"Movie App"}
          description='A comprehensive movie application that allows users to browse films, watch trailers, and create watchlists with an intuitive interface and seamless user experience.'
          image={projectImage1} />
        <Card title={"Project 2"} 
          description='Description for Project 2' />
        <Card title={"Project 3"} 
          description='Description for Project 3' />
        <Card title={"Project 4"} 
          description='Description for Project 4' />
        <Card title={"Project 5"}  
          description='Description for Project 5' />
        <Card title={"Project 6"} 
          description='Description for Project 6' />
      </div>
    </div>
  )
}

export default Projects
