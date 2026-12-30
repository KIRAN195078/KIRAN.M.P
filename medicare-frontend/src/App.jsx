
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";
import Billing from "./pages/Billing";
import MedicalRecords from "./pages/MedicalRecords";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        <Sidebar />

        <main className="main-content">

          <header className="top-header">
            <h1>Hospital Management System</h1>
            <p>Welcome to MEDICARE</p>
          </header>

          <div className="page-content">
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/home" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/records" element={<MedicalRecords />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </div>

        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
