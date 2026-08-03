import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import reports from "../assets/Images/reports.svg";
import admin from "../assets/Images/admin.svg";
import management from "../assets/Images/management.svg";
import staff from "../assets/Images/staff.svg";
import bell from "../assets/Images/bell.svg";
import '../index.css';

const AdminLogin = () => {
  const navigate = useNavigate();

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');
  
  // UI State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = { email, password, twoFactorCode };
      // Sending request to our newly created, conflict-free auth route
      const res = await axios.post('http://localhost:5000/api/admin-auth/login', payload);

      if (res.data.success) {
        // Securely store the JWT token and Admin ID
        localStorage.setItem('adminToken', res.data.token);
        localStorage.setItem('adminId', res.data.admin.id);
        localStorage.setItem('role', res.data.admin.role);
        
        // Redirect to the Admin Dashboard upon successful login
        navigate('/admin-dashboard');
      }
    } catch (err) {
      // Extract error message from API response or provide a fallback
      setError(err.response?.data?.message || 'Failed to connect to the server. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="admin-login-page p-0">
      <Row className="g-0 min-vh-100 w-100">

        {/* Left Panel */}
        <Col
          lg={5}
          className="admin-left-panel d-none d-lg-flex flex-column align-items-center justify-content-center p-5 border-end"
        >
          <div className="text-center mb-5">
            <div 
              className="login-logo-circle mx-auto d-flex align-items-center justify-content-center mb-3 bg-secondary bg-opacity-10 rounded-circle"
              style={{ width: '140px', height: '140px' }} 
            >
              <span className="login-logo-icon"> 
                <img
                  src={admin}
                  alt="System Configuration"
                  style={{ width: '100px', height: '100px', objectFit: 'contain' }}
                />
              </span>
            </div>

            <h4 className="bus-track-title font-poppins text-dark mt-3">
              SYSTEM OVERSIGHT
            </h4>

            <h2 className="welcome-title mt-2 font-poppins">
              Admin Portal
            </h2>

            <p className="login-subtitle font-inter">
              Full system control & configuration
            </p>
          </div>

          <div className="w-100 feature-container">

            {/* Feature Card 1 */}
            <Card className="feature-card mb-3 border-0">
              <Card.Body className="d-flex align-items-center p-3">
                <div className="feature-icon clock-icon me-3">
                  <img
                    src={management}
                    alt="System Configuration"
                    style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <h6 className="feature-title font-poppins">
                    System Configuration
                  </h6>
                  <small className="feature-description font-inter">
                    Manage platform settings & permissions
                  </small>
                </div>
              </Card.Body>
            </Card>

            {/* Feature Card 2 */}
            <Card className="feature-card mb-3 border-0">
              <Card.Body className="d-flex align-items-center p-3">
                <div className="feature-icon location-icon me-3">
                  <img
                    src={staff}
                    alt="User Management"
                    style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <h6 className="feature-title font-poppins">
                    User & Staff Management
                  </h6>
                  <small className="feature-description font-inter">
                    Add, edit, and remove accounts
                  </small>
                </div>
              </Card.Body>
            </Card>

            {/* Feature Card 3 */}
            <Card className="feature-card border-0">
              <Card.Body className="d-flex align-items-center p-3">
                <div className="feature-icon gift-icon me-3">
                  <img
                    src={reports}
                    alt="Analytics"
                    style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <h6 className="feature-title font-poppins">
                    Analytics & Reports
                  </h6>
                  <small className="feature-description font-inter">
                    Full fleet & ridership insights
                  </small>
                </div>
              </Card.Body>
            </Card>

          </div>
        </Col>

        {/* Right Panel (Admin Login Form) */}
        <Col
          lg={7}
          xs={12}
          className="d-flex align-items-center justify-content-center p-4 p-lg-5"
        >
          <div className="login-form-container">

            <div className="text-center mb-4">
              <h2 className="sign-in-title font-poppins">
                Admin Sign In
              </h2>
              <p className="sign-in-subtitle font-inter">
                Restricted access — authorised personnel only
              </p>
            </div>

            {/* Role Toggle */}
            <div className="d-flex p-1 mb-4 role-toggle font-poppins">
              <Link to="/login" className="role-link inactive-role">
                User
              </Link>
              <Link to="/staff-login" className="role-link inactive-role">
                Staff
              </Link>
              <div className="role-link active-role">
                Admin
              </div>
            </div>

            {/* Alert Banner */}
            <Card className="p-3 mb-4 alert-banner-red border-0">
              <Card.Body className="d-flex align-items-center p-0">
                <span className="offer-icon fs-4 me-3"> 
                  <img
                    src={bell}
                    alt="Alert"
                    style={{ width: '28px', height: '28px', objectFit: 'contain' }}
                  />
                </span>
                <div>
                  <div className="offer-title font-poppins text-danger-custom">
                    Restricted Access
                  </div>
                  <div className="offer-text font-georgia text-danger-custom">
                    All login attempts are monitored and logged
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Error Message Display */}
            {error && (
              <Alert variant="danger" className="font-inter text-085 rounded-3 mb-4">
                {error}
              </Alert>
            )}

            <Form onSubmit={handleAdminLogin}>

              {/* Email */}
              <Form.Group className="mb-4">
                <Form.Label className="form-label-custom font-poppins">
                  ADMIN EMAIL
                </Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your admin email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="form-control-custom border shadow-none py-2 font-inter"
                />
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-4">
                <Form.Label className="form-label-custom font-poppins">
                  PASSWORD
                </Form.Label>
                <div className="input-group-custom">
                  <Form.Control
                    type="password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border-0 shadow-none py-2 font-inter w-100"
                  />
                  <Button
                    variant="link"
                    className="text-decoration-none shadow-none px-3 font-poppins text-danger-custom fw-bold text-075"
                  >
                    Show
                  </Button>
                </div>
              </Form.Group>

              {/* Two-Factor Code */}
              <Form.Group className="mb-4">
                <Form.Label className="form-label-custom font-poppins">
                  TWO-FACTOR CODE
                </Form.Label>
                <div className="input-group-custom pe-3">
                  <Form.Control
                    type="text"
                    maxLength="6"
                    placeholder="Enter 6-digit authenticator code"
                    value={twoFactorCode}
                    onChange={(e) => setTwoFactorCode(e.target.value)}
                    required
                    className="border-0 shadow-none py-2 px-3 font-inter w-100"
                  />
                  <span className="text-secondary font-georgia text-nowrap text-085">
                    From your app
                  </span>
                </div>
              </Form.Group>

              {/* Remember / Forgot Links */}
              <Form.Group className="d-flex justify-content-between align-items-center mb-4">
                <Form.Check
                  type="checkbox"
                  label="Remember this device"
                  id="remember-me-admin"
                  className="font-georgia text-secondary text-085"
                />
                <a
                  href="#forgot"
                  className="font-poppins text-danger-custom text-decoration-none fw-bold text-080"
                >
                  Forgot password?
                </a>
              </Form.Group>

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={loading} 
                className="w-100 py-3 mb-4 btn-custom-red font-poppins text-white border-0 rounded-3 shadow-sm d-flex justify-content-center align-items-center"
              >
                {loading ? <Spinner animation="border" size="sm" /> : 'Sign In to Admin Portal \u2192'}
              </Button>

            </Form>

            {/* Admin Support Contact */}
            <div className="text-center mb-4">
              <span className="account-text font-georgia">
                Access issues? Contact your system administrator
              </span>
              <br />
              <a
                href="mailto:sysadmin@bustrack.in"
                className="font-poppins text-danger-custom text-decoration-none fw-bold text-085"
              >
                sysadmin@bustrack.in
              </a>
            </div>

          </div>
        </Col>

      </Row>
    </Container>
  );
};

export default AdminLogin;