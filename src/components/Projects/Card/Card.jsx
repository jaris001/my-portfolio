import React from 'react'
import './Card.css'

const Card = ({ title, description, image }) => {
  return (
    <div className='project-card'>
      <div className='image-container'>
        <img src={image} />
      </div>
      <div className='details'>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <button>Coming Soon</button>
    </div>
  )
}

export default Card

