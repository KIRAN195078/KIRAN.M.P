
import React, { useState } from "react";
import "./Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");
  const [qualification, setQualification] = useState("");

  const addDoctor = (e) => {
    e.preventDefault();

    const newDoctor = {
      id: Date.now(),
      name,
      department,
      phone,
      qualification
    };

    setDoctors([...doctors, newDoctor]);

    setName("");
    setDepartment("");
    setPhone("");
    setQualification("");
  };

  return (
    <div className="doctors-page">

      <h1>Doctor Management</h1>

      <h2>Add Doctor</h2>

      <form onSubmit={addDoctor}>

        <label>Doctor Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter doctor name"
          required
        />

        <label>Department</label>
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Enter department"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
          required
        />

        <label>Qualification</label>
        <input
          type="text"
          value={qualification}
          onChange={(e) => setQualification(e.target.value)}
          placeholder="Enter qualification"
          required
        />

        <button type="submit">Add Doctor</button>

      </form>

      <h2>Doctor Details</h2>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Doctor Name</th>
            <th>Department</th>
            <th>Phone Number</th>
            <th>Qualification</th>
          </tr>
        </thead>

        <tbody>
          {doctors.length === 0 ? (
            <tr>
              <td colSpan="5">No doctor records available</td>
            </tr>
          ) : (
            doctors.map((doctor, index) => (
              <tr key={doctor.id}>
                <td>{index + 1}</td>
                <td>{doctor.name}</td>
                <td>{doctor.department}</td>
                <td>{doctor.phone}</td>
                <td>{doctor.qualification}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Doctors;
