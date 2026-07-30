import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">

      <div className="sidebar-header">
        <h2>Admin</h2>
      </div>

      <ul className="sidebar-menu">

        <li className={location.pathname === "/dashboard/private-booking" ? "active" : ""}>
          <Link to="/dashboard/private-booking">
            <span className="icon">🚌</span>
            <span>Private Booking</span>
          </Link>
        </li>

        <li className={location.pathname === "/dashboard/staff" ? "active" : ""}>
          <Link to="/dashboard/staff">
            <span className="icon">👨‍💼</span>
            <span>Staff (Approval)</span>
          </Link>
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;