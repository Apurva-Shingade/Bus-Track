import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";

const Dashboard = () => {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <Sidebar />

      {/* Right Side Content */}
      <div className="dashboard-content">

        <Routes>
          {/* Dashboard open झाल्यावर default Private Booking */}
          <Route
            path="/"
            element={<Navigate to="private-booking" replace />}
          />

          {/* आत्ता placeholder */}
          <Route
            path="private-booking"
            element={
              <div className="page-box">
                <h1>Private Booking</h1>
                <p>Private Booking Page will open here.</p>
              </div>
            }
          />

          <Route
            path="staff"
            element={
              <div className="page-box">
                <h1>Staff (Apurva)</h1>
                <p>Staff Page will open here.</p>
              </div>
            }
          />

        </Routes>

      </div>

    </div>
  );
};

export default Dashboard;