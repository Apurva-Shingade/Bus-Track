import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Spinner, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import commuter from "../assets/Images/commuter.svg";
import track from "../assets/Images/track.svg";
import clock from "../assets/Images/clock.svg";
import points from "../assets/Images/points.svg";

import '../index.css';

const UserLogin = () => {
  const navigate = useNavigate();

  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!mobile || !password) {
      setError("Please enter both mobile number and password.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/user/login", {
        mobile,
        password
      });

      if (res.data.success) {
        // Save logged-in user ID into local storage
        localStorage.setItem("userId", res.data.userId);
        navigate("/account");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="user-login-page p-0">
      <Row className="g-0 min-vh-100 w-100">

        <Col lg={5} className="login-left-panel d-none d-lg-flex flex-column align-items-center justify-content-center p-5 border-end">
          <div className="text-center mb-5">
            <div className="login-logo-circle mx-auto d-flex align-items-center justify-content-center mb-3 border">
              <img src={commuter} alt="Bus Track" className="icon-circle-md p-1 icon-lg-60" />
            </div>
            <h5 className="bus-track-title font-poppins text-dark mt-3">BUS TRACK</h5>
            <h2 className="welcome-title mt-2 font-poppins">Welcome Back!</h2>
            <p className="login-subtitle font-inter">Sign in to track your bus in real-time</p>
          </div>

          <div className="w-100 feature-container">
            <Card className="feature-card mb-3 border-0 shadow-sm p-2">
              <Card.Body className="d-flex align-items-center">
                <div className="feature-icon bg-light rounded-circle p-2 me-3 d-flex align-items-center justify-content-center">
                  <img src={track} alt="Track" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="feature-title font-poppins text-dark m-0 fw-bold">Live Bus Tracking</h6>
                  <small className="feature-description font-inter text-secondary">Know exactly where your bus is</small>
                </div>
              </Card.Body>
            </Card>

            <Card className="feature-card mb-3 border-0 shadow-sm p-2">
              <Card.Body className="d-flex align-items-center">
                <div className="feature-icon bg-light rounded-circle p-2 me-3 d-flex align-items-center justify-content-center">
                  <img src={clock} alt="Clock" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="feature-title font-poppins text-dark m-0 fw-bold">Real-Time ETAs</h6>
                  <small className="feature-description font-inter text-secondary">Accurate arrival predictions</small>
                </div>
              </Card.Body>
            </Card>

            <Card className="feature-card border-0 shadow-sm p-2">
              <Card.Body className="d-flex align-items-center">
                <div className="feature-icon bg-light rounded-circle p-2 me-3 d-flex align-items-center justify-content-center">
                  <img src={points} alt="Offer" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="feature-title font-poppins text-dark m-0 fw-bold">New User: 5 Free Passes</h6>
                  <small className="feature-description font-inter text-secondary">Signup bonus — worth ₹150</small>
                </div>
              </Card.Body>
            </Card>
          </div>
        </Col>

        <Col lg={7} xs={12} className="d-flex align-items-center justify-content-center p-4 p-lg-5">
          <div className="login-form-container bg-white p-5 rounded-4 shadow-sm border-0 max-w-450 w-100">
            <div className="text-center mb-4">
              <h2 className="sign-in-title font-poppins fs-2 fw-bolder">Sign In</h2>
              <p className="sign-in-subtitle font-inter text-secondary">Choose your role to continue</p>
            </div>

            <div className="d-flex p-1 mb-4 role-toggle font-poppins bg-light rounded-3">
              <div className="role-link active-role bg-dark text-white rounded-3 py-2 text-center w-100 fw-bold cursor-pointer">
                User
              </div>
              <Link to="/staff-login" className="role-link inactive-role text-secondary py-2 text-center w-100 text-decoration-none fw-bold">
                Staff
              </Link>
              <Link to="/admin-login" className="role-link inactive-role text-secondary py-2 text-center w-100 text-decoration-none fw-bold">
                Admin
              </Link>
            </div>

            <div className="offer-alert p-3 rounded-3 mb-4 d-flex align-items-center offer-alert-custom">
              <div className="me-3 fs-4">🎁</div>
              <div>
                <div className="fw-bold font-poppins text-085 text-offer-custom">New User Offer!</div>
                <div className="font-inter text-075 text-offer-custom">Get 5 Free Transit Passes on first sign-up · Worth ₹150</div>
              </div>
            </div>

            {error && (
              <Alert variant="danger" className="font-poppins text-085 rounded-3 mb-4 py-2">
                {error}
              </Alert>
            )}

            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-4">
                <Form.Label className="font-poppins text-075 fw-bold text-secondary">MOBILE NUMBER</Form.Label>
                <div className="d-flex mobile-input-wrapper border rounded-3 overflow-hidden">
                  <div className="d-flex align-items-center justify-content-center px-3 bg-light border-end font-inter fw-bold text-dark">
                    +91
                  </div>
                  <Form.Control
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    required
                    className="border-0 shadow-none py-2 px-3 font-inter w-100"
                  />
                </div>
              </Form.Group>

              <Form.Group className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Form.Label className="font-poppins text-075 fw-bold text-secondary m-0">PASSWORD</Form.Label>
                  <a href="#forgot" className="font-poppins text-danger text-decoration-none text-075 fw-bold">Forgot Password?</a>
                </div>
                <div className="position-relative">
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="py-2 px-3 font-inter rounded-3 border"
                  />
                  <Button
                    type="button"
                    variant="link"
                    onClick={() => setShowPassword(!showPassword)}
                    className="position-absolute top-50 end-0 translate-middle-y text-secondary text-decoration-none font-inter text-075 me-2"
                    tabIndex={-1}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </Button>
                </div>
              </Form.Group>

              <Button
                type="submit"
                disabled={loading}
                className="w-100 py-3 mb-4 btn-custom-red border-0 font-poppins shadow-sm text-white rounded-3 fw-bold"
              >
                {loading ? <Spinner animation="border" size="sm" /> : 'Sign In \u2192'}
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

              <div className="text-center font-inter text-085 text-secondary mb-3">
                don't have an account?
              </div>
              
              <Button as={Link} to="/signup" variant="outline-dark" className="w-100 py-2 font-poppins fw-bold rounded-3">
                Create Account
              </Button>

            </Form>
          </div>
        </Col>

      </Row>
    </Container>
  );
};

export default UserLogin;