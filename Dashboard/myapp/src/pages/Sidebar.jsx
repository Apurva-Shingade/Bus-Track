import React from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/Images/BusLogo.svg";

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar bg-dark text-white vh-100 p-3 position-fixed shadow" style={{ width: '250px', zIndex: 1000, top: 0, left: 0 }}>
      <div className="sidebar-header mb-4 mt-3 d-flex align-items-center gap-3 px-2">
        <img src={logo} alt="Bus Track Logo" height="40" className="bg-light rounded-circle p-1" />
        <h4 className="font-poppins text-white m-0 fw-bolder">ADMIN</h4>
      </div>

      <ul className="nav flex-column sidebar-menu gap-2 font-poppins">
        <li className="nav-item">
          <Link 
            to="/" 
            className={`nav-link text-white rounded d-flex align-items-center gap-3 px-3 py-2 ${location.pathname === '/' || location.pathname === '/admin-dashboard' ? 'bg-danger shadow-sm' : ''}`}
          >
            <span className="icon fs-5">📊</span>
            <span>System Overview</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link 
            to="/manage-routes" 
            className={`nav-link text-white rounded d-flex align-items-center gap-3 px-3 py-2 ${location.pathname === '/manage-routes' ? 'bg-danger shadow-sm' : ''}`}
          >
            <span className="icon fs-5">🗺️</span>
            <span>Manage Routes</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link 
            to="/admin-contact" 
            className={`nav-link text-white rounded d-flex align-items-center gap-3 px-3 py-2 ${location.pathname === '/admin-contact' ? 'bg-danger shadow-sm' : ''}`}
          >
            <span className="icon fs-5">✉️</span>
            <span>Messages</span>
          </Link>
        </li>

        <li className="nav-item">
          <Link 
            to="/dashboard/private-booking" 
            className={`nav-link text-white rounded d-flex align-items-center gap-3 px-3 py-2 ${location.pathname === '/dashboard/private-booking' ? 'bg-danger shadow-sm' : ''}`}
          >
            <span className="icon fs-5">🚌</span>
            <span>Private Booking</span>
          </Link>
        </li>

        {/* <li className="nav-item">
          <Link 
            to="/dashboard/staff" 
            className={`nav-link text-white rounded d-flex align-items-center gap-3 px-3 py-2 ${location.pathname === '/dashboard/staff' ? 'bg-danger shadow-sm' : ''}`}
          >
            <span className="icon fs-5">👨‍💼</span>
            <span>Staff (Approval)</span>
          </Link>
        </li> */}
      </ul>

      {/* Admin Profile Pill at bottom */}
      <div className="position-absolute bottom-0 start-0 w-100 p-3">
        <div className="d-flex align-items-center bg-secondary bg-opacity-25 p-2 rounded gap-2 mb-2">
          <span className="rounded-circle d-flex align-items-center justify-content-center bg-danger text-white fw-bold" style={{width: '32px', height: '32px'}}>
            A
          </span>
          <div>
            <div className="font-poppins text-085 fw-bold text-white lh-1">System Admin</div>
            <div className="font-inter text-070 text-white-50">Online</div>
          </div>
        </div>
        <button 
          className="btn btn-outline-danger w-100 font-poppins d-flex align-items-center justify-content-center gap-2 py-2"
          onClick={() => {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminId');
            localStorage.removeItem('role');
            window.location.href = 'http://localhost:5173/logout';
          }}
        >
          <span className="icon fs-6">🚪</span>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;