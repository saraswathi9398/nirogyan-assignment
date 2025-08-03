import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './index.css'

interface Doctor {
  id: number
  name: string
  specialization: string
  profileImage?: string
  availability: string
  bio: string
}

const DoctorProfile = () => {
  const { id } = useParams<{ id: string }>()
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch('/doctors.json')
      .then(res => {
        if (!res.ok) throw new Error('Network error')
        return res.json()
      })
      .then(data => {
        const found = data.find((doc: Doctor) => doc.id === Number(id))
        if (!found) setError('Doctor not found')
        setDoctor(found)
      })
      .catch(() => setError('Failed to load doctor data'))
  }, [id])

  if (error) return <p>{error}</p>
  if (!doctor) return <p>Loading...</p>

  return (
    <div className="doctor-profile-container">
      <img
        src={doctor.profileImage || '/default-profile.png'}
        alt={doctor.name}
        className="profile-img"
      />
      <h2>{doctor.name}</h2>
      <p>{doctor.specialization}</p>
      <p>{doctor.bio}</p>
      <p>Availability: {doctor.availability}</p>
      <button
        className="book-btn"
        onClick={() => navigate(`/book/${doctor.id}`)}
      >
        Book Appointment
      </button>
    </div>
  )
}

export default DoctorProfile