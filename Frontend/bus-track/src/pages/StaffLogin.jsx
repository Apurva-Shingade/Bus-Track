import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import staff from "../assets/Images/staff.svg";
import explore from "../assets/Images/explore.svg";
import clock from "../assets/Images/clock.svg";
import crowd from "../assets/Images/crowd.svg";

import '../index.css';

const StaffLogin = () => {

     const navigate = useNavigate();
     
     const [staffId, setStaffId] = useState("");
     const [password, setPassword] = useState("");

     const handleLogin = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/staff/login",
      {
        staffId,
        password,
      }
    );

    alert(res.data.message);

    navigate("/staff-portal");
  } catch (error) {
    alert(error.response?.data?.message || "Login Failed");
  }
};
  return (
    <Container fluid className="user-login-page p-0">
      <Row className="g-0 min-vh-100 w-100">

        <Col lg={5} className="login-left-panel d-none d-lg-flex flex-column align-items-center justify-content-center p-5 border-end">
          <div className="text-center mb-5">
            <div className="login-logo-circle mx-auto d-flex align-items-center justify-content-center mb-3 border">
              <img src={staff} alt="Staff Portal" className="icon-circle-md p-1 icon-lg-60" />
            </div>
            <h2 className="welcome-title mt-4 font-poppins fw-bolder">Staff Portal</h2>
            <p className="login-subtitle font-inter">Manage routes, schedules & passengers</p>
          </div>

          <div className="w-100 feature-container">
            <Card className="feature-card mb-3 border-0 shadow-sm p-2">
              <Card.Body className="d-flex align-items-center">
                <div className="feature-icon bg-light rounded-circle p-2 me-3 d-flex align-items-center justify-content-center">
                  <img src={explore} alt="Route Management" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="feature-title font-poppins text-dark m-0 fw-bold">Route Management</h6>
                  <small className="feature-description font-inter text-secondary">Update and manage bus routes</small>
                </div>
              </Card.Body>
            </Card>

            <Card className="feature-card mb-3 border-0 shadow-sm p-2">
              <Card.Body className="d-flex align-items-center">
                <div className="feature-icon bg-light rounded-circle p-2 me-3 d-flex align-items-center justify-content-center">
                  <img src={clock} alt="Schedule Control" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="feature-title font-poppins text-dark m-0 fw-bold">Schedule Control</h6>
                  <small className="feature-description font-inter text-secondary">Set and modify bus schedules</small>
                </div>
              </Card.Body>
            </Card>

            <Card className="feature-card border-0 shadow-sm p-2">
              <Card.Body className="d-flex align-items-center">
                <div className="feature-icon bg-light rounded-circle p-2 me-3 d-flex align-items-center justify-content-center">
                  <img src={crowd} alt="Passenger Tracking" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="feature-title font-poppins text-dark m-0 fw-bold">Passenger Tracking</h6>
                  <small className="feature-description font-inter text-secondary">Monitor ridership and capacity</small>
                </div>
              </Card.Body>
            </Card>
          </div>
        </Col>

        <Col lg={7} xs={12} className="d-flex align-items-center justify-content-center p-4 p-lg-5">
          <div className="login-form-container bg-white p-5 rounded-4 shadow-sm border-0 max-w-450">
            <div className="text-center mb-4">
              <h2 className="sign-in-title font-poppins fs-2 fw-bolder">Staff Sign In</h2>
              <p className="sign-in-subtitle font-inter text-secondary">Access the staff management portal</p>
            </div>

            <div className="d-flex p-1 mb-4 role-toggle font-poppins bg-light rounded-3">
              <Link to="/login" className="role-link inactive-role text-secondary py-2 text-center w-100 text-decoration-none fw-bold">
                User
              </Link>
              <div className="role-link active-role bg-dark text-white rounded-3 py-2 text-center w-100 fw-bold cursor-pointer">
                Staff
              </div>
              <Link to="/admin-login" className="role-link inactive-role text-secondary py-2 text-center w-100 text-decoration-none fw-bold">
                Admin
              </Link>
            </div>

            <Form>
              <Form.Group className="mb-4">
                <Form.Label className="font-poppins text-075 fw-bold text-secondary">STAFF ID</Form.Label>
                <Form.Control
  type="text"
  placeholder="Enter your staff ID (e.g. BT-2024-001)"
  value={staffId}
  onChange={(e) => setStaffId(e.target.value)}
  className="border shadow-none py-2 px-3 font-inter w-100 rounded-3"
/>
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label className="font-poppins text-075 fw-bold text-secondary">PASSWORD</Form.Label>
                <div className="d-flex align-items-center border rounded-3 overflow-hidden px-2">
                  <Form.Control
  type="password"
  placeholder="••••••••••••"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="border-0 shadow-none py-2 px-2 font-inter w-100"
/>
                  <Button variant="link" className="text-secondary text-decoration-none font-poppins text-085 fw-bold p-0 pe-2">
                    Show
                  </Button>
                </div>
              </Form.Group>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <Form.Check type="checkbox" label="Remember me" id="remember-me" className="font-inter text-085 text-secondary" />
                <a href="#forgot" className="font-poppins text-danger text-decoration-none text-080 fw-bold">Forgot password?</a>
              </div>

             <Button
  onClick={handleLogin}
  className="w-100 py-3 mb-4 btn-custom-red border-0 font-poppins shadow-sm text-white rounded-3 fw-bold"
>
  Sign In to Staff Portal &rarr;
</Button>

              <div className="position-relative text-center mb-4">
                <hr className="text-secondary opacity-25" />
                <span className="position-absolute top-50 start-50 translate-middle bg-white px-2 font-inter text-secondary text-075">
                  or continue with
                </span>
              </div>

              <Button variant="light" className="w-100 py-2 mb-4 font-poppins fw-bold text-dark border bg-white rounded-3 d-flex align-items-center justify-content-center gap-2 shadow-sm">
                <span className="fs-5 text-google">G</span> Continue with Google
              </Button>

              <div className="text-center font-inter text-085 text-secondary mb-4">
                don't have an account? <br/>
                <Link to="/staff-registration" className="text-danger fw-bold text-decoration-none">admin@bustrack.in</Link>
              </div>
              
              <div className="bg-light p-2 rounded-3 text-center border font-inter text-secondary text-075">
                 Secure Staff Access · All sessions are logged
              </div>
            </Form>
          </div>
        </Col>

      </Row>
    </Container>
  );
};

export default StaffLogin;