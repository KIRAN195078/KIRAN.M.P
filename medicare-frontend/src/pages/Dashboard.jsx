
import React from "react";
import "./Dashboard.css";

function Dashboard() {
  const stats = [
    {
      title: "Total Patients",
      value: "1,250",
      growth: "+12%",
      icon: "👥",
      color: "blue",
    },
    {
      title: "Total Doctors",
      value: "120",
      growth: "+5%",
      icon: "👨‍⚕️",
      color: "green",
    },
    {
      title: "Appointments",
      value: "540",
      growth: "+8%",
      icon: "📅",
      color: "purple",
    },
    {
      title: "Total Revenue",
      value: "₹12,50,000",
      growth: "+15%",
      icon: "₹",
      color: "orange",
    },
  ];

  const doctors = [
    {
      name: "Dr. Priya Sharma",
      department: "Cardiology",
      initials: "PS",
      status: "Available",
    },
    {
      name: "Dr. Rahul Verma",
      department: "Orthopedics",
      initials: "RV",
      status: "Available",
    },
    {
      name: "Dr. Sneha Iyer",
      department: "General Medicine",
      initials: "SI",
      status: "Busy",
    },
    {
      name: "Dr. Arjun Kumar",
      department: "Pediatrics",
      initials: "AK",
      status: "Available",
    },
  ];

  const appointments = [
    ["Kavya R", "Dr. Priya Sharma", "Dec 29, 2026 • 10:00 AM", "Confirmed"],
    ["Arun Kumar", "Dr. Rahul Verma", "Dec 29, 2026 • 11:30 AM", "Pending"],
    ["Meena S", "Dr. Sneha Iyer", "Dec 29, 2026 • 02:00 PM", "Confirmed"],
    ["Vishnu P", "Dr. Arjun Kumar", "Dec 29, 2026 • 03:30 PM", "Cancelled"],
    ["Divya T", "Dr. Priya Sharma", "Dec 29, 2026 • 04:00 PM", "Confirmed"],
  ];

  return (
    <div className="dashboard-page">

      {/* Header */}
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <div className="brand-logo">✚❤️</div>
          <div>
            <h1>MEDICARE</h1>
            <p>Hospital Management System</p>
          </div>
        </div>

        <div className="dashboard-heading">
          <span>〰</span>
          <h2>Admin Dashboard</h2>
        </div>

        <div className="header-actions">
          <div className="notification">
            🔔
            <span>3</span>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <span>Admin</span>
            <span>⌄</span>
          </div>
        </div>
      </header>

      <main className="dashboard-content">

        {/* Statistics Cards */}
        <section className="stats-grid">
          {stats.map((item, index) => (
            <div className={`stat-card ${item.color}`} key={index}>
              <div className="stat-icon">{item.icon}</div>

              <div className="stat-info">
                <h3>{item.title}</h3>
                <h2>{item.value}</h2>
                <p>↑ {item.growth}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Charts and Doctor Availability */}
        <section className="middle-grid">

          {/* Appointment Overview */}
          <div className="dashboard-card appointment-chart">
            <div className="card-heading">
              <h2>📊 Appointment Overview</h2>
              <select defaultValue="Last 6 Months">
                <option>Last 6 Months</option>
                <option>Last 3 Months</option>
                <option>This Year</option>
              </select>
            </div>

            <div className="line-chart">
              <div className="chart-y-labels">
                <span>400</span>
                <span>300</span>
                <span>200</span>
                <span>100</span>
                <span>0</span>
              </div>

              <div className="chart-area">
                <svg
                  viewBox="0 0 650 220"
                  preserveAspectRatio="none"
                  className="appointment-svg"
                >
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1681ed" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#1681ed" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {[20, 65, 110, 155, 200].map((y) => (
                    <line
                      key={y}
                      x1="25"
                      y1={y}
                      x2="635"
                      y2={y}
                      stroke="#dce7f4"
                      strokeWidth="1"
                    />
                  ))}

                  {[25, 147, 269, 391, 513, 635].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="20"
                      x2={x}
                      y2="200"
                      stroke="#dce7f4"
                      strokeWidth="1"
                    />
                  ))}

                  <polygon
                    points="25,165 147,137 269,120 391,105 513,87 635,65 635,200 25,200"
                    fill="url(#chartFill)"
                  />

                  <polyline
                    points="25,165 147,137 269,120 391,105 513,87 635,65"
                    fill="none"
                    stroke="#0879ed"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {[
                    [25, 165, "120"],
                    [147, 137, "180"],
                    [269, 120, "220"],
                    [391, 105, "250"],
                    [513, 87, "300"],
                    [635, 65, "340"],
                  ].map(([x, y, value]) => (
                    <g key={value}>
                      <circle cx={x} cy={y} r="6" fill="#0879ed" />
                      <text
                        x={x}
                        y={y - 13}
                        textAnchor="middle"
                        fill="#10477e"
                        fontSize="15"
                        fontWeight="bold"
                      >
                        {value}
                      </text>
                    </g>
                  ))}
                </svg>

                <div className="chart-months">
                  <span>Jul</span>
                  <span>Aug</span>
                  <span>Sep</span>
                  <span>Oct</span>
                  <span>Nov</span>
                  <span>Dec</span>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Statistics */}
          <div className="dashboard-card patient-statistics">
            <h2>◕ Patient Statistics</h2>

            <div className="patient-chart-content">
              <div className="donut-chart">
                <div className="donut-center">
                  <strong>1,250</strong>
                  <span>Total</span>
                </div>
              </div>

              <div className="chart-legend">
                <p><span className="legend-dot blue-dot"></span>New Patients <b>40%</b></p>
                <p><span className="legend-dot green-dot"></span>Returning Patients <b>35%</b></p>
                <p><span className="legend-dot purple-dot"></span>Appointments Pending <b>15%</b></p>
                <p><span className="legend-dot orange-dot"></span>Others <b>10%</b></p>
              </div>
            </div>
          </div>

          {/* Doctor Availability */}
          <div className="dashboard-card doctor-availability">
            <h2>🩺 Doctor Availability</h2>

            <div className="doctor-list">
              {doctors.map((doctor, index) => (
                <div className="doctor-item" key={index}>
                  <div className="doctor-avatar">{doctor.initials}</div>

                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <p>{doctor.department}</p>
                  </div>

                  <span className={`doctor-status ${doctor.status.toLowerCase()}`}>
                    {doctor.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </section>

        {/* Recent Appointments and Quick Access */}
        <section className="bottom-grid">

          {/* Recent Appointments */}
          <div className="dashboard-card recent-appointments">
            <h2>📅 Recent Appointments</h2>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Doctor Name</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {appointments.map((appointment, index) => (
                    <tr key={index}>
                      <td>{appointment[0]}</td>
                      <td>{appointment[1]}</td>
                      <td>{appointment[2]}</td>
                      <td>
                        <span className={`appointment-status ${appointment[3].toLowerCase()}`}>
                          {appointment[3]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Access */}
          <div className="dashboard-card quick-access">
            <h2>📊 Quick Access</h2>

            <div className="quick-grid">
              <div className="quick-card quick-blue">
                <span>👤+</span>
                <h3>Add<br />Patient</h3>
              </div>

              <div className="quick-card quick-green">
                <span>👨‍⚕️</span>
                <h3>Add<br />Doctor</h3>
              </div>

              <div className="quick-card quick-purple">
                <span>📅</span>
                <h3>Book<br />Appointment</h3>
              </div>

              <div className="quick-card quick-orange">
                <span>💳</span>
                <h3>Process<br />Payment</h3>
              </div>
            </div>
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="dashboard-footer">
        <span className="footer-heart">♥</span>
        <strong>MEDICARE – Hospital Management System</strong>
        <span className="footer-divider">|</span>
        <em>Better Care. Better Tomorrow.</em>
      </footer>

    </div>
  );
}

export default Dashboard;
