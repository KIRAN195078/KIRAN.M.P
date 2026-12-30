
import React from "react";
import "./DashboardCards.css";

function DashboardCards() {
  const cards = [
    { title: "Total Patients", value: "120", icon: "👥" },
    { title: "Total Doctors", value: "25", icon: "👨‍⚕️" },
    { title: "Appointments", value: "45", icon: "📅" },
    { title: "Total Revenue", value: "₹50,000", icon: "💰" },
  ];

  return (
    <div className="dashboard-cards">
      {cards.map((card) => (
        <div className="dashboard-card" key={card.title}>
          <span className="card-icon">{card.icon}</span>
          <h3>{card.title}</h3>
          <h2>{card.value}</h2>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
