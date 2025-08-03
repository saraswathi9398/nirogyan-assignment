import React from 'react'
import { useNavigate } from 'react-router-dom'
import './index.css'

const Landing = () => {
  const navigate = useNavigate()

  return (
    <div className="landing-container">
      <h1 className="landing-heading">Welcome to MediBook</h1>
      <p className="landing-description">
        Book appointments with the best doctors near you.
      </p>
      <button className="view-doctors-btn" onClick={() => navigate('/doctors')}>
        View Doctors
      </button>
    </div>
  )
}

export default Landing

