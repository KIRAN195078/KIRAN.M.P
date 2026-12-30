
import React, { useState } from "react";
import "./Patients.css";

function Patients() {
  const [patients, setPatients] = useState([]);

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    bloodGroup: "",
    address: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setPatients([...patients, { ...form, id: Date.now() }]);

    setForm({
      name: "",
      age: "",
      gender: "",
      phone: "",
      email: "",
      bloodGroup: "",
      address: ""
    });
  };

  return (
    <div className="patients-page">

      <div className="patients-header">
        <div>
          <h1>Patient Registration</h1>
          <p>Register and manage hospital patients</p>
        </div>
        <span className="patient-icon">👥</span>
      </div>

      <div className="patient-form-card">
        <h2>+ Add New Patient</h2>

        <form onSubmit={handleSubmit}>

          <div className="patient-form-grid">

            <div className="patient-field">
              <label>Patient Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter patient name"
                required
              />
            </div>

            <div className="patient-field">
              <label>Age</label>
              <input
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter age"
                min="0"
                required
              />
            </div>

            <div className="patient-field">
              <label>Gender</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div className="patient-field">
              <label>Phone Number</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="patient-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
              />
            </div>

            <div className="patient-field">
              <label>Blood Group</label>
              <select
                name="bloodGroup"
                value={form.bloodGroup}
                onChange={handleChange}
              >
                <option value="">Select Blood Group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
            </div>

            <div className="patient-field full-width">
              <label>Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter patient address"
                rows="3"
              />
            </div>

          </div>

          <button type="submit" className="patient-submit">
            + Register Patient
          </button>

        </form>
      </div>

      <div className="patient-table-card">
        <h2>Patient Details</h2>

        <div className="patient-table-wrapper">
          <table className="patient-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone Number</th>
                <th>Email</th>
                <th>Blood Group</th>
              </tr>
            </thead>

            <tbody>
              {patients.length > 0 ? (
                patients.map((patient) => (
                  <tr key={patient.id}>
                    <td>{patient.name}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.phone}</td>
                    <td>{patient.email}</td>
                    <td>{patient.bloodGroup}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-patients">
                    No patient records available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Patients;
