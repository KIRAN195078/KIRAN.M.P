
import React, { useState } from "react";
import "./Appointments.css";

const doctors = [
  {
    id: 1,
    name: "Dr. Ralph Edwards",
    specialty: "Dermatologist",
    fee: 20,
    experience: "10+ years",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    about: "Experienced dermatologist specializing in skin health and treatment.",
    skills: ["General Dermatology", "Skin Allergy Treatment", "Acne & Scarring Care"],
    rating: 5,
  },
  {
    id: 2,
    name: "Dr. Ronald Richards",
    specialty: "Neurologist",
    fee: 20,
    experience: "8+ years",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    about: "Specialist in neurological health and nervous system disorders.",
    skills: ["Neurology", "Headache Treatment", "Nerve Disorders"],
    rating: 5,
  },
  {
    id: 3,
    name: "Dr. Albert Boje",
    specialty: "Dentist",
    fee: 20,
    experience: "7+ years",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    about: "Dental care specialist providing preventive and restorative treatments.",
    skills: ["Dental Care", "Oral Surgery", "Root Canal"],
    rating: 5,
  },
  {
    id: 4,
    name: "Dr. Floyd Miles",
    specialty: "Neurologist",
    fee: 20,
    experience: "9+ years",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
    about: "Provides consultation and care for neurological conditions.",
    skills: ["Neurology", "Brain Health", "Nerve Care"],
    rating: 5,
  },
  {
    id: 5,
    name: "Dr. Leslie Alexander",
    specialty: "Psychiatrist",
    fee: 20,
    experience: "6+ years",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    about: "Mental wellness specialist providing professional consultations.",
    skills: ["Psychiatry", "Mental Wellness", "Counselling"],
    rating: 5,
  },
  {
    id: 6,
    name: "Prof. Brooklyn Crean",
    specialty: "General Physician",
    fee: 30,
    experience: "15+ years",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    about: "Experienced general physician providing primary healthcare.",
    skills: ["General Medicine", "Primary Care", "Health Checkups"],
    rating: 5,
  },
  {
    id: 7,
    name: "Dr. Courtney Henry",
    specialty: "Cardiologist",
    fee: 20,
    experience: "12+ years",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    about: "Heart specialist providing cardiac consultations.",
    skills: ["Cardiology", "Heart Health", "Cardiac Care"],
    rating: 5,
  },
  {
    id: 8,
    name: "Prof. Eleanor Pena",
    specialty: "Psychiatrist",
    fee: 32,
    experience: "11+ years",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    about: "Specialist in mental health and psychological wellness.",
    skills: ["Psychiatry", "Counselling", "Mental Health"],
    rating: 5,
  },
  {
    id: 9,
    name: "Dr. Chieko Chute",
    specialty: "General Physician",
    fee: 25,
    experience: "8+ years",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    about: "Provides general medical consultations and healthcare.",
    skills: ["General Medicine", "Preventive Care", "Consultation"],
    rating: 5,
  },
  {
    id: 10,
    name: "Dr. Tyra Dhillon",
    specialty: "Pediatrician",
    fee: 28,
    experience: "9+ years",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    about: "Specialist in children's health and pediatric care.",
    skills: ["Pediatrics", "Child Health", "Preventive Care"],
    rating: 5,
  },
];

const timeSlots = [
  "08:00 AM", "09:00 AM",
  "10:00 AM", "11:00 AM",
  "12:30 PM", "01:30 PM",
  "02:30 PM", "03:30 PM",
  "04:30 PM", "05:30 PM",
];

const days = [
  "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
];

function Appointments() {
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0]);
  const [selectedDate, setSelectedDate] = useState(4);
  const [selectedTime, setSelectedTime] = useState("");
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [concerns, setConcerns] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookings, setBookings] = useState([]);

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      selectedFilter === "All" ||
      doctor.specialty === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      setBookingMessage("Please select an appointment date and time.");
      return;
    }

    const newBooking = {
      id: Date.now(),
      doctor: selectedDoctor.name,
      date: `June ${selectedDate}, 2025`,
      time: selectedTime,
      concerns: concerns,
    };

    setBookings((prev) => [...prev, newBooking]);

    setBookingMessage(
      `Appointment request created for ${selectedDoctor.name} on June ${selectedDate} at ${selectedTime}.`
    );

    setSelectedTime("");
    setConcerns("");
  };

  return (
    <div className="booking-app">

      {/* Sidebar */}
      <aside className="booking-sidebar">
        <div className="booking-logo">✳</div>
        <p className="menu-label">Menu</p>

        <nav className="booking-nav">
          <a href="/dashboard" title="Dashboard">▦</a>
          <a href="/patients" title="Patients">♙</a>
          <a href="/appointments" className="active" title="Appointments">▣</a>
          <a href="/doctors" title="Doctors">♧</a>
          <a href="/billing" title="Billing">▤</a>
          <a href="/records" title="Medical Records">▧</a>
        </nav>

        <div className="booking-sidebar-bottom">
          <a href="/dashboard" title="Settings">⚙</a>
          <a href="/dashboard" title="Help">ⓘ</a>
        </div>
      </aside>

      {/* Main page */}
      <main className="booking-main">

        {/* Header */}
        <header className="booking-header">
          <h1>Appointment</h1>

          <div className="booking-header-right">
            <button type="button" className="header-icon">♧</button>
            <button type="button" className="header-icon">☀</button>
            <button type="button" className="header-icon">☾</button>

            <div className="header-user">
              <div className="user-avatar">K</div>
              <div>
                <strong>Kiran</strong>
                <small>Administrator</small>
              </div>
            </div>
          </div>
        </header>

        {/* Three columns */}
        <div className="booking-layout">

          {/* LEFT: Calendar and booking */}
          <section className="calendar-panel">

            <h2>Booking Appointment</h2>

            <div className="calendar-month">
              <h3>June 2025</h3>
              <div className="calendar-arrows">
                <button type="button" disabled>‹</button>
                <button type="button" disabled>›</button>
              </div>
            </div>

            <div className="calendar-grid">

              {days.map((day) => (
                <span className="calendar-day-name" key={day}>
                  {day}
                </span>
              ))}

              {Array.from({ length: 35 }, (_, index) => {
                const date = index - 1;

                if (date < 1 || date > 30) {
                  return <span key={index} className="empty-date"></span>;
                }

                return (
                  <button
                    type="button"
                    key={index}
                    className={`calendar-date ${
                      selectedDate === date ? "date-selected" : ""
                    } ${index % 7 === 0 ? "sunday" : ""}`}
                    onClick={() => {
                      setSelectedDate(date);
                      setSelectedTime("");
                      setBookingMessage("");
                    }}
                  >
                    {date}
                  </button>
                );
              })}
            </div>

            <div className="selected-date-heading">
              Wed, {selectedDate} June 2025
            </div>

            <div className="time-grid">
              {timeSlots.map((time) => (
                <button
                  type="button"
                  key={time}
                  className={`time-slot ${
                    selectedTime === time ? "time-selected" : ""
                  }`}
                  onClick={() => {
                    setSelectedTime(time);
                    setBookingMessage("");
                  }}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="patient-concerns">
              <label>Patient Concerns</label>
              <textarea
                placeholder="Describe your health concerns and symptoms..."
                value={concerns}
                onChange={(e) => setConcerns(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="confirm-booking"
              onClick={handleBooking}
            >
              Confirm Booking
            </button>

            {bookingMessage && (
              <p className="booking-message">{bookingMessage}</p>
            )}

          </section>

          {/* CENTER: Doctor list */}
          <section className="doctor-list-section">

            <div className="doctor-list-heading">
              <h2>Doctor List</h2>

              <div className="doctor-search">
                <input
                  type="text"
                  placeholder="Search Doctor"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <span>⌕</span>
              </div>

              <select
                className="doctor-filter"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
              >
                <option value="All">All Doctors</option>
                <option value="Dermatologist">Dermatologist</option>
                <option value="Neurologist">Neurologist</option>
                <option value="Dentist">Dentist</option>
                <option value="Psychiatrist">Psychiatrist</option>
                <option value="Cardiologist">Cardiologist</option>
                <option value="General Physician">General Physician</option>
                <option value="Pediatrician">Pediatrician</option>
              </select>
            </div>

            <div className="doctor-grid">

              {filteredDoctors.map((doctor) => (
                <article className="doctor-card" key={doctor.id}>

                  <div className="doctor-card-info">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="doctor-photo"
                    />

                    <div className="doctor-description">
                      <h3>{doctor.name}</h3>
                      <p>♙ &nbsp;{doctor.specialty}</p>
                      <p>◇ &nbsp;${doctor.fee}/hour</p>
                    </div>
                  </div>

                  <div className="doctor-card-buttons">
                    <button
                      type="button"
                      className="book-now"
                      onClick={() => {
                        setSelectedDoctor(doctor);
                        setBookingMessage(
                          `${doctor.name} selected. Choose a date and time to book.`
                        );
                      }}
                    >
                      Book Now
                    </button>

                    <button
                      type="button"
                      className="doctor-detail-button"
                      onClick={() => setSelectedDoctor(doctor)}
                    >
                      Detail
                    </button>

                    <button
                      type="button"
                      className="message-doctor"
                      title="Doctor information"
                      onClick={() => setSelectedDoctor(doctor)}
                    >
                      ▤
                    </button>
                  </div>

                </article>
              ))}

              {filteredDoctors.length === 0 && (
                <p className="no-doctors">No doctors found.</p>
              )}

            </div>
          </section>

          {/* RIGHT: Doctor details */}
          <aside className="doctor-detail-panel">

            <h2>Detail Doctor</h2>

            <img
              src={selectedDoctor.image}
              alt={selectedDoctor.name}
              className="detail-doctor-photo"
            />

            <h2 className="detail-doctor-name">
              {selectedDoctor.name}
            </h2>

            <div className="detail-doctor-info">
              <span>♙ {selectedDoctor.specialty}</span>
              <span>◇ ${selectedDoctor.fee}/hour</span>
            </div>

            <div className="doctor-detail-section">
              <h3>🎓 Experience</h3>
              <p>
                {selectedDoctor.experience} of clinical experience.
                {selectedDoctor.about}
              </p>
            </div>

            <div className="doctor-detail-section">
              <h3>♧ Speciality</h3>

              <ul>
                {selectedDoctor.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="doctor-detail-section">
              <h3>Reviews</h3>

              <div className="doctor-review">
                <div className="review-stars">★★★★★</div>
                <p>
                  "The doctor was professional, caring and helpful.
                  The consultation experience was excellent."
                </p>
                <small>Patient feedback · Sample review</small>
              </div>
            </div>

            <button
              type="button"
              className="detail-book-button"
              onClick={handleBooking}
            >
              Book Appointment
            </button>

          </aside>

        </div>

        {/* Booking list */}
        {bookings.length > 0 && (
          <section className="my-bookings">
            <h2>My Booking Requests</h2>

            {bookings.map((booking) => (
              <div className="my-booking-item" key={booking.id}>
                <strong>{booking.doctor}</strong>
                <span>{booking.date}</span>
                <span>{booking.time}</span>
                <span className="request-status">Request Created</span>
              </div>
            ))}
          </section>
        )}

        <footer className="booking-footer">
          © 2026 MEDICARE Hospital Management System
        </footer>

      </main>
    </div>
  );
}

export default Appointments;
