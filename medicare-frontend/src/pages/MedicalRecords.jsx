
import React, { useState } from "react";
import "./MedicalRecords.css";

function MedicalRecords() {
  const [records, setRecords] = useState([
    {
      id: "MR001",
      patient: "Arun Kumar",
      doctor: "Dr. Rajesh",
      date: "2026-12-20",
      type: "Consultation",
      diagnosis: "General Checkup",
      status: "Completed",
    },
    {
      id: "MR002",
      patient: "Priya Sharma",
      doctor: "Dr. Meena",
      date: "2026-12-21",
      type: "Laboratory",
      diagnosis: "Blood Test",
      status: "Pending",
    },
    {
      id: "MR003",
      patient: "Rahul Kumar",
      doctor: "Dr. Anand",
      date: "2026-12-22",
      type: "Prescription",
      diagnosis: "Fever",
      status: "Completed",
    },
    {
      id: "MR004",
      patient: "Sneha Devi",
      doctor: "Dr. Priya",
      date: "2026-12-23",
      type: "Radiology",
      diagnosis: "X-Ray Examination",
      status: "Completed",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const initialForm = {
    patient: "",
    doctor: "",
    date: "",
    type: "Consultation",
    diagnosis: "",
    status: "Pending",
  };

  const [formData, setFormData] = useState(initialForm);

  const completedCount = records.filter(
    (record) => record.status === "Completed"
  ).length;

  const pendingCount = records.filter(
    (record) => record.status === "Pending"
  ).length;

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.patient.toLowerCase().includes(search.toLowerCase()) ||
      record.id.toLowerCase().includes(search.toLowerCase()) ||
      record.doctor.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || record.type === filter;

    return matchesSearch && matchesFilter;
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setRecords(
        records.map((record) =>
          record.id === editingId
            ? { ...formData, id: editingId }
            : record
        )
      );
    } else {
      const newRecord = {
        ...formData,
        id: "MR" + String(Date.now()).slice(-6),
      };

      setRecords([...records, newRecord]);
    }

    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const editRecord = (record) => {
    setFormData({
      patient: record.patient,
      doctor: record.doctor,
      date: record.date,
      type: record.type,
      diagnosis: record.diagnosis,
      status: record.status,
    });

    setEditingId(record.id);
    setShowForm(true);
  };

  const deleteRecord = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setRecords(records.filter((record) => record.id !== id));
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialForm);
  };

  const printRecord = (record) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the record.");
      return;
    }

    printWindow.document.write(`
      <html>
        <head>
          <title>Medical Record - ${record.id}</title>
          <style>
            body { font-family: Arial; padding: 30px; color: #263247; }
            h1 { color: #2563eb; }
            p { padding: 10px; border-bottom: 1px solid #ddd; }
          </style>
        </head>
        <body>
          <h1>MEDICARE HOSPITAL</h1>
          <h2>Medical Record</h2>
          <p><b>Record ID:</b> ${record.id}</p>
          <p><b>Patient:</b> ${record.patient}</p>
          <p><b>Doctor:</b> ${record.doctor}</p>
          <p><b>Date:</b> ${record.date}</p>
          <p><b>Record Type:</b> ${record.type}</p>
          <p><b>Diagnosis:</b> ${record.diagnosis}</p>
          <p><b>Status:</b> ${record.status}</p>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="medical-records-page">

      {/* Page Header */}
      <div className="records-header">
        <div>
          <h1>Medical Records</h1>
          <p>Manage and monitor patient medical information</p>
        </div>

        <button
          className="add-record-btn"
          onClick={() => setShowForm(true)}
        >
          + Add New Record
        </button>
      </div>

      {/* Summary Cards */}
      <div className="records-stats">

        <div className="record-stat-card">
          <div className="record-stat-icon blue-icon">▤</div>
          <div>
            <p>Total Records</p>
            <h2>{records.length}</h2>
            <span>All medical records</span>
          </div>
        </div>

        <div className="record-stat-card">
          <div className="record-stat-icon green-icon">✓</div>
          <div>
            <p>Completed Records</p>
            <h2>{completedCount}</h2>
            <span>Successfully completed</span>
          </div>
        </div>

        <div className="record-stat-card">
          <div className="record-stat-icon orange-icon">◷</div>
          <div>
            <p>Pending Records</p>
            <h2>{pendingCount}</h2>
            <span>Awaiting completion</span>
          </div>
        </div>

        <div className="record-stat-card">
          <div className="record-stat-icon purple-icon">♙</div>
          <div>
            <p>Patient Records</p>
            <h2>{new Set(records.map((r) => r.patient)).size}</h2>
            <span>Unique patients</span>
          </div>
        </div>

      </div>

      {/* Add / Edit Record Form */}
      {showForm && (
        <div className="record-form-container">
          <div className="record-form-heading">
            <h2>{editingId ? "Edit Medical Record" : "Add New Medical Record"}</h2>

            <button onClick={closeForm} className="form-close-btn">
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="record-form">

            <div className="record-input-group">
              <label>Patient Name</label>
              <input
                type="text"
                name="patient"
                placeholder="Enter patient name"
                value={formData.patient}
                onChange={handleChange}
                required
              />
            </div>

            <div className="record-input-group">
              <label>Doctor Name</label>
              <input
                type="text"
                name="doctor"
                placeholder="Enter doctor name"
                value={formData.doctor}
                onChange={handleChange}
                required
              />
            </div>

            <div className="record-input-group">
              <label>Record Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="record-input-group">
              <label>Record Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option>Consultation</option>
                <option>Laboratory</option>
                <option>Prescription</option>
                <option>Radiology</option>
                <option>Discharge Summary</option>
              </select>
            </div>

            <div className="record-input-group">
              <label>Diagnosis / Description</label>
              <input
                type="text"
                name="diagnosis"
                placeholder="Enter diagnosis or description"
                value={formData.diagnosis}
                onChange={handleChange}
                required
              />
            </div>

            <div className="record-input-group">
              <label>Record Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="record-form-actions">
              <button type="submit" className="save-record-btn">
                {editingId ? "Update Record" : "Save Record"}
              </button>

              <button
                type="button"
                className="cancel-record-btn"
                onClick={closeForm}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Records Table */}
      <div className="records-table-section">

        <div className="records-table-heading">
          <div>
            <h2>Patient Medical History</h2>
            <p>View and manage patient health records</p>
          </div>

          <div className="records-filters">
            <input
              type="text"
              placeholder="Search patient or record ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Record Types</option>
              <option value="Consultation">Consultation</option>
              <option value="Laboratory">Laboratory</option>
              <option value="Prescription">Prescription</option>
              <option value="Radiology">Radiology</option>
              <option value="Discharge Summary">Discharge Summary</option>
            </select>
          </div>
        </div>

        <div className="records-table-wrapper">
          <table className="records-table">

            <thead>
              <tr>
                <th>Record ID</th>
                <th>Patient Name</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Record Type</th>
                <th>Diagnosis</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id}>

                  <td className="record-id">{record.id}</td>

                  <td className="patient-name">
                    {record.patient}
                  </td>

                  <td>{record.doctor}</td>

                  <td>{record.date}</td>

                  <td>
                    <span className="record-type">
                      {record.type}
                    </span>
                  </td>

                  <td>{record.diagnosis}</td>

                  <td>
                    <span className={`record-status ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </td>

                  <td className="record-actions">

                    <button
                      className="record-view-btn"
                      onClick={() => setSelectedRecord(record)}
                    >
                      View
                    </button>

                    <button
                      className="record-edit-btn"
                      onClick={() => editRecord(record)}
                    >
                      Edit
                    </button>

                    <button
                      className="record-delete-btn"
                      onClick={() => deleteRecord(record.id)}
                    >
                      ✕
                    </button>

                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan="8" className="empty-records">
                    No medical records found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      {/* Record Details Modal */}
      {selectedRecord && (
        <div className="record-modal-overlay">
          <div className="record-modal">

            <button
              className="record-modal-close"
              onClick={() => setSelectedRecord(null)}
            >
              ✕
            </button>

            <h2>Medical Record Details</h2>
            <p><strong>Record ID:</strong> {selectedRecord.id}</p>
            <p><strong>Patient Name:</strong> {selectedRecord.patient}</p>
            <p><strong>Doctor:</strong> {selectedRecord.doctor}</p>
            <p><strong>Date:</strong> {selectedRecord.date}</p>
            <p><strong>Record Type:</strong> {selectedRecord.type}</p>
            <p><strong>Diagnosis:</strong> {selectedRecord.diagnosis}</p>
            <p><strong>Status:</strong> {selectedRecord.status}</p>

            <div className="record-modal-actions">
              <button
                className="print-record-btn"
                onClick={() => printRecord(selectedRecord)}
              >
                Print Record
              </button>

              <button
                className="close-record-btn"
                onClick={() => setSelectedRecord(null)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default MedicalRecords;
