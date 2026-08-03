import React from 'react';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom'; 
import logo from '../assets/Images/Bus-track-logo.svg'; 

const Navbars = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <Navbar sticky="top" data-bs-theme="dark" className="navbar-main py-0 shadow-sm">
      <Container fluid className="px-4 d-flex align-items-center justify-content-between">
        
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center m-0">
          <img
            src={logo}
            alt="Bus Track Logo"
            height="45" 
            className="m-0"
          />
        </Navbar.Brand>

        <Nav className="d-flex flex-row align-items-center gap-4 font-poppins">
          <Nav.Link as={Link} to="/" className="nav-link-custom px-0 position-relative">
            Home
            {location.pathname === '/' && (
              <div className="position-absolute start-0 end-0 bg-danger nav-active-indicator" />
            )}
          </Nav.Link>
          
          <Nav.Link as={Link} to="/routes" className="nav-link-secondary px-0 position-relative">
            Routes
            {location.pathname === '/routes' && (
              <div className="position-absolute start-0 end-0 bg-danger nav-active-indicator" />
            )}
          </Nav.Link>
          
          <Nav.Link as={Link} to="/book-bus" className="nav-link-secondary px-0 position-relative">
            Book Bus
            {(location.pathname === '/book-bus' || location.pathname === '/checkout' || location.pathname === '/private-buses') && (
              <div className="position-absolute start-0 end-0 bg-danger nav-active-indicator" />
            )}
          </Nav.Link>
          
          <Nav.Link as={Link} to="/track" className="nav-link-secondary px-0 position-relative">
            Track
            {(location.pathname === '/track' || location.pathname === '/live-tracker' || location.pathname === '/tracker-govt' || location.pathname === '/tracker-private') && (
              <div className="position-absolute start-0 end-0 bg-danger nav-active-indicator" />
            )}
          </Nav.Link>

          {/* 👉 NEW CONTACT LINK */}
          <Nav.Link as={Link} to="/contact" className="nav-link-secondary px-0 position-relative">
            Contact
            {location.pathname === '/contact' && (
              <div className="position-absolute start-0 end-0 bg-danger nav-active-indicator" />
            )}
          </Nav.Link>
        </Nav>

        <div className="d-flex align-items-center gap-3 font-inter">
          {isHomePage ? (
            <>
              <Button 
                as={Link}
                to="/signup"
                variant="outline-dark" 
                
                className="px-4 py-2 font-poppins text-090 fw-bold border-secondary text-light rounded-3" 
              >
                Sign Up
              </Button>
              <Button 
                as={Link}
                to="/login"
                className="btn-custom-red px-4 py-2 font-poppins text-090 rounded-3 border-0 shadow-sm" 
              >
                Login
              </Button>
            </>
          ) : (
            <Link 
              to="/account"
              className="d-flex align-items-center gap-2 px-3 py-1 font-poppins text-085 fw-bold border border-secondary text-light text-decoration-none rounded-pill nav-profile-link" 
            >
              <span className="bg-danger rounded-circle d-inline-flex align-items-center justify-content-center text-white nav-profile-avatar">
                G
              </span>
              Gaurav 
            </Link>
          )}
        </div>

      </Container>
    </Navbar>
  );
};

export default Navbars;