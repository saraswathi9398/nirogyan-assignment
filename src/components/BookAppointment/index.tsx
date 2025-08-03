import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import './index.css'

const BookAppointment = () => {
  const { id } = useParams()
  const [form, setForm] = useState({ name: '', email: '', datetime: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="book-appointment-container">
      <h1>Book Appointment with Doctor ID: {id}</h1>
      {!submitted ? (
        <form className="appointment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={handleChange}
          />
          <input
            type="datetime-local"
            name="datetime"
            required
            value={form.datetime}
            onChange={handleChange}
          />
          <button type="submit">Book</button>
        </form>
      ) : (
        <p className="confirmation-msg">
          Appointment booked successfully! Doctor ID: {id}
        </p>
      )}
    </div>
  )
}

export default BookAppointment

