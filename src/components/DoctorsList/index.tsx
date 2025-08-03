import React, { useState } from 'react'
import './index.css'

interface Doctor {
  id: number
  name: string
  specialization: string
  imageUrl: string
  experience: number
  location: string
}

const initialDoctorsList: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Neha Sharma',
    specialization: 'Cardiologist',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/doctor-img.png',
    experience: 12,
    location: 'Hyderabad',
  },
  {
    id: 2,
    name: 'Dr. Sameer Rao',
    specialization: 'Dermatologist',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/doctor-img.png',
    experience: 8,
    location: 'Bangalore',
  },
  {
    id: 3,
    name: 'Dr. Ayesha Khan',
    specialization: 'Orthopedic',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/doctor-img.png',
    experience: 10,
    location: 'Chennai',
  },
  {
    id: 4,
    name: 'Dr. Rajeev Menon',
    specialization: 'Neurologist',
    imageUrl: 'https://assets.ccbp.in/frontend/react-js/doctor-img.png',
    experience: 15,
    location: 'Mumbai',
  },
]

const DoctorsList = () => {
  const [searchInput, setSearchInput] = useState('')
  const [filteredDoctors, setFilteredDoctors] = useState(initialDoctorsList)

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = event.target.value.toLowerCase()
    setSearchInput(userInput)
    const filtered = initialDoctorsList.filter(doctor =>
      doctor.name.toLowerCase().includes(userInput),
    )
    setFilteredDoctors(filtered)
  }

  return (
    <div className="doctors-list-container">
      <h1 className="heading">Doctors Available</h1>
      <input
        type="search"
        placeholder="Search Doctor by Name"
        value={searchInput}
        onChange={handleSearch}
        className="search-input"
      />
      <ul className="doctors-list">
        {filteredDoctors.map(doctor => (
          <li className="doctor-card" key={doctor.id}>
            <img
              src={doctor.imageUrl}
              alt={doctor.name}
              className="doctor-image"
            />
            <div className="doctor-details">
              <h2 className="doctor-name">{doctor.name}</h2>
              <p className="doctor-specialization">{doctor.specialization}</p>
              <p className="doctor-experience">
                Experience: {doctor.experience}+ years
              </p>
              <p className="doctor-location">Location: {doctor.location}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DoctorsList
