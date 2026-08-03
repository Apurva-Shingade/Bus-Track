import React from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom'; 

import logo from '../assets/Images/BusLogo.svg'; 

const Navbars = () => {
  const location = useLocation();

  return (
    <Navbar sticky="top" className="admin-navbar-dark shadow-sm">
      <Container fluid className="px-4 d-flex align-items-center justify-content-between">
        
        {/* Admin Branding */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center m-0 gap-3">
          <img src={logo} alt="Bus Track Logo" height="35" className="m-0" />
          <span className="font-poppins text-light">
            ADMIN PORTAL
          </span>
        </Navbar.Brand>

        {/* Admin Navigation Links */}
        <Nav className="d-flex flex-row align-items-center gap-2 font-poppins mx-auto">
          <Link 
            to="/" 
            className={`admin-nav-link ${(location.pathname === '/' || location.pathname === '/admin-dashboard') ? 'active' : ''}`}
          >
            System Overview
          </Link>
          <Link 
            to="/manage-routes" 
            className={`admin-nav-link ${location.pathname === '/manage-routes' ? 'active' : ''}`}
          >
            Manage Routes
          </Link>
          {/* New Contact Messages Link */}
          <Link 
            to="/admin-contact" 
            className={`admin-nav-link ${location.pathname === '/admin-contact' ? 'active' : ''}`}
          >
            Messages
          </Link>


          <Link
  to="/private-buses"
  className={`admin-nav-link ${
    location.pathname === "/private-buses" ? "active" : ""
  }`}
>
  Private Buses
</Link>
        </Nav>

        {/* Admin Profile Pill */}
        <div className="d-flex align-items-center font-inter">
          <Link to="/login" className="d-flex align-items-center gap-2 px-2 py-1 font-poppins text-085 fw-bold rounded-pill admin-profile-pill shadow-sm text-decoration-none">
            <span className="rounded-circle d-inline-flex align-items-center justify-content-center admin-avatar-circle bg-danger text-white">
              A
            </span>
            <span className="text-dark">System Admin</span>
          </Link>
        </div>

      </Container>
    </Navbar>
  );
};

export default Navbars;