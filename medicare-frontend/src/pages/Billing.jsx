
import React, { useState } from "react";
import "./Billing.css";

function Billing() {
  const [bills, setBills] = useState([
    {
      id: "INV001",
      patient: "Arun Kumar",
      doctor: "Dr. Rajesh",
      date: "2026-12-20",
      amount: 5000,
      method: "UPI",
      status: "Paid",
    },
    {
      id: "INV002",
      patient: "Priya Sharma",
      doctor: "Dr. Meena",
      date: "2026-12-21",
      amount: 3500,
      method: "Card",
      status: "Pending",
    },
    {
      id: "INV003",
      patient: "Rahul Kumar",
      doctor: "Dr. Anand",
      date: "2026-12-22",
      amount: 7200,
      method: "Cash",
      status: "Paid",
    },
    {
      id: "INV004",
      patient: "Sneha Devi",
      doctor: "Dr. Priya",
      date: "2026-12-23",
      amount: 2500,
      method: "UPI",
      status: "Overdue",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    amount: "",
    method: "UPI",
    status: "Pending",
  });

  const totalRevenue = bills
    .filter((bill) => bill.status === "Paid")
    .reduce((sum, bill) => sum + bill.amount, 0);

  const pendingAmount = bills
    .filter((bill) => bill.status === "Pending")
    .reduce((sum, bill) => sum + bill.amount, 0);

  const overdueAmount = bills
    .filter((bill) => bill.status === "Overdue")
    .reduce((sum, bill) => sum + bill.amount, 0);

  const filteredBills = bills.filter((bill) => {
    const matchesSearch =
      bill.patient.toLowerCase().includes(search.toLowerCase()) ||
      bill.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || bill.status === filter;

    return matchesSearch && matchesFilter;
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addBill = (e) => {
    e.preventDefault();

    const newBill = {
      ...formData,
      id: "INV" + String(Date.now()).slice(-6),
      amount: Number(formData.amount),
    };

    setBills([...bills, newBill]);

    setFormData({
      patient: "",
      doctor: "",
      date: "",
      amount: "",
      method: "UPI",
      status: "Pending",
    });

    setShowForm(false);
  };

  const deleteBill = (id) => {
    if (window.confirm("Are you sure you want to delete this bill?")) {
      setBills(bills.filter((bill) => bill.id !== id));
    }
  };

  const markAsPaid = (id) => {
    setBills(
      bills.map((bill) =>
        bill.id === id ? { ...bill, status: "Paid" } : bill
      )
    );
  };

  return (
    <div className="billing-page">

      {/* Header */}
      <div className="billing-header">
        <div>
          <h1>Billing & Payment</h1>
          <p>Manage patient invoices and payment records</p>
        </div>

        <button
          className="add-bill-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Create New Bill
        </button>
      </div>

      {/* Summary Cards */}
      <div className="billing-stats">

        <div className="billing-card revenue-card">
          <div className="billing-icon">₹</div>
          <div>
            <p>Total Revenue</p>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
            <span>Collected payments</span>
          </div>
        </div>

        <div className="billing-card pending-card">
          <div className="billing-icon">◷</div>
          <div>
            <p>Pending Payments</p>
            <h2>₹{pendingAmount.toLocaleString("en-IN")}</h2>
            <span>Awaiting payment</span>
          </div>
        </div>

        <div className="billing-card overdue-card">
          <div className="billing-icon">!</div>
          <div>
            <p>Overdue Payments</p>
            <h2>₹{overdueAmount.toLocaleString("en-IN")}</h2>
            <span>Payments overdue</span>
          </div>
        </div>

        <div className="billing-card invoice-card">
          <div className="billing-icon">▤</div>
          <div>
            <p>Total Invoices</p>
            <h2>{bills.length}</h2>
            <span>Generated invoices</span>
          </div>
        </div>

      </div>

      {/* Create Bill Form */}
      {showForm && (
        <div className="billing-form-container">
          <h2>Create New Bill</h2>

          <form onSubmit={addBill} className="billing-form">

            <input
              name="patient"
              placeholder="Patient Name"
              value={formData.patient}
              onChange={handleChange}
              required
            />

            <input
              name="doctor"
              placeholder="Doctor Name"
              value={formData.doctor}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="amount"
              placeholder="Amount (₹)"
              min="1"
              value={formData.amount}
              onChange={handleChange}
              required
            />

            <select
              name="method"
              value={formData.method}
              onChange={handleChange}
            >
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Cash">Cash</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
              <option value="Overdue">Overdue</option>
            </select>

            <div className="form-actions">
              <button type="submit" className="save-bill-btn">
                Save Bill
              </button>

              <button
                type="button"
                className="cancel-bill-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Invoice Table */}
      <div className="billing-table-section">

        <div className="table-heading">
          <div>
            <h2>Recent Transactions</h2>
            <p>View and manage all patient invoices</p>
          </div>

          <div className="billing-filters">
            <input
              type="text"
              placeholder="Search patient or invoice..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Payments</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>

        <div className="billing-table-wrapper">
          <table className="billing-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Patient Name</th>
                <th>Doctor</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredBills.map((bill) => (
                <tr key={bill.id}>
                  <td className="invoice-id">{bill.id}</td>
                  <td>{bill.patient}</td>
                  <td>{bill.doctor}</td>
                  <td>{bill.date}</td>
                  <td className="amount">
                    ₹{bill.amount.toLocaleString("en-IN")}
                  </td>
                  <td>{bill.method}</td>
                  <td>
                    <span className={`payment-status ${bill.status.toLowerCase()}`}>
                      {bill.status}
                    </span>
                  </td>

                  <td className="action-buttons">
                    <button
                      className="view-btn"
                      onClick={() => setSelectedBill(bill)}
                      title="View bill"
                    >
                      View
                    </button>

                    {bill.status !== "Paid" && (
                      <button
                        className="paid-btn"
                        onClick={() => markAsPaid(bill.id)}
                        title="Mark as paid"
                      >
                        Paid
                      </button>
                    )}

                    <button
                      className="delete-btn"
                      onClick={() => deleteBill(bill.id)}
                      title="Delete bill"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}

              {filteredBills.length === 0 && (
                <tr>
                  <td colSpan="8" className="no-bills">
                    No billing records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* Bill Details */}
      {selectedBill && (
        <div className="bill-modal-overlay">
          <div className="bill-modal">
            <button
              className="modal-close"
              onClick={() => setSelectedBill(null)}
            >
              ✕
            </button>

            <h2>Invoice Details</h2>
            <p><strong>Invoice ID:</strong> {selectedBill.id}</p>
            <p><strong>Patient:</strong> {selectedBill.patient}</p>
            <p><strong>Doctor:</strong> {selectedBill.doctor}</p>
            <p><strong>Date:</strong> {selectedBill.date}</p>
            <p><strong>Amount:</strong> ₹{selectedBill.amount.toLocaleString("en-IN")}</p>
            <p><strong>Payment Method:</strong> {selectedBill.method}</p>
            <p><strong>Status:</strong> {selectedBill.status}</p>

            <button
              className="save-bill-btn"
              onClick={() => setSelectedBill(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Billing;
