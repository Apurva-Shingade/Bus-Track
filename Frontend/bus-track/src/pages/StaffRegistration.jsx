import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Using local SVG asset
import staff from "../assets/Images/staff.svg";
import '../index.css';

const StaffRegistration = () => {
  // 1. Setup Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    employeeId: '',
    mobileNumber: '',
    workEmail: '',
    department: '',
    designation: '',
    password: '',
    confirmPassword: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  // 2. Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      return setStatus({ type: 'danger', message: 'Passwords do not match.' });
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/staff-registration/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        // Clear form after successful registration
        setFormData({
          firstName: '', lastName: '', employeeId: '', mobileNumber: '',
          workEmail: '', department: '', designation: '', password: '', confirmPassword: ''
        });
      } else {
        setStatus({ type: 'danger', message: result.message || 'Registration failed.' });
      }
    } catch (error) {
      setStatus({ type: 'danger', message: 'Server connection failed. Please ensure the backend is running.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="user-login-page p-0">
      <Row className="g-0 min-vh-100 w-100">

        {/* Left Panel - Staff Steps */}
        <Col lg={4} className="login-left-panel d-none d-lg-flex flex-column align-items-center justify-content-center p-5 border-end">
          
          <div className="text-center mb-4">
            <div className="login-logo-circle mx-auto d-flex align-items-center justify-content-center mb-3">
              <img src={staff} alt="Staff Registration" className="icon-circle-lg p-3" />
            </div>
            <h2 className="welcome-title mt-2 font-poppins">Staff Registration</h2>
            <p className="login-subtitle font-inter text-085">Create a new staff account</p>
          </div>

          <div className="w-100 feature-container">

            {/* Step 1 Card - Active */}
            <Card className="feature-card mb-3 border-0 shadow-sm">
              <Card.Body className="d-flex align-items-center p-3">
                <div className="icon-circle bg-danger text-white fw-bold font-poppins me-3 flex-shrink-0">
                  1
                </div>
                <div>
                  <h6 className="m-0 fw-bold text-dark font-poppins text-090">Personal Details</h6>
                  <small className="text-secondary font-inter text-080">Name, contact & employee info</small>
                </div>
              </Card.Body>
            </Card>

            {/* Step 2 Card */}
            <Card className="feature-card mb-3 border-0 shadow-sm">
              <Card.Body className="d-flex align-items-center p-3">
                <div className="icon-circle bg-danger bg-opacity-10 text-danger-custom fw-bold font-poppins me-3 flex-shrink-0">
                  2
                </div>
                <div>
                  <h6 className="m-0 fw-bold text-dark font-poppins text-090">Role Assignment</h6>
                  <small className="text-secondary font-inter text-080">Department, designation & access</small>
                </div>
              </Card.Body>
            </Card>

            {/* Step 3 Card */}
            <Card className="feature-card border-0 shadow-sm">
              <Card.Body className="d-flex align-items-center p-3">
                <div className="icon-circle bg-danger bg-opacity-10 text-danger-custom fw-bold font-poppins me-3 flex-shrink-0">
                  3
                </div>
                <div>
                  <h6 className="m-0 fw-bold text-dark font-poppins text-090">Verification</h6>
                  <small className="text-secondary font-inter text-080">OTP & admin approval</small>
                </div>
              </Card.Body>
            </Card>

          </div>
        </Col>

        {/* Right Panel - Staff Form */}
        <Col lg={8} xs={12} className="d-flex align-items-center justify-content-center p-4 p-lg-5">
          <div className="registration-box bg-white">
            
            <div className="text-center mb-4">
              <h2 className="sign-in-title font-poppins fs-2">Create Staff Account</h2>
              <p className="sign-in-subtitle font-inter text-085">Fill in your details to register as MSRTC staff</p>
            </div>

            {/* Alert Message Box */}
            {status.message && (
              <Alert variant={status.type} className="font-poppins text-085 rounded-3">
                {status.message}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              {/* First Name & Last Name */}
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="form-label-custom font-poppins">FULL NAME</Form.Label>
                    <Form.Control type="text" name="firstName" value={formData.firstName} onChange={handleChange} required placeholder="First name" className="form-control-custom font-inter" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="form-label-custom font-poppins opacity-0 d-none d-md-block">LAST NAME</Form.Label>
                    <Form.Control type="text" name="lastName" value={formData.lastName} onChange={handleChange} required placeholder="Last name" className="form-control-custom font-inter" />
                  </Form.Group>
                </Col>
              </Row>

              {/* Employee ID */}
              <Form.Group className="mb-3">
                <Form.Label className="form-label-custom font-poppins">EMPLOYEE ID</Form.Label>
                <Form.Control type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} required placeholder="e.g. MH-2026-001" className="form-control-custom font-inter" />
              </Form.Group>

              {/* Mobile Number */}
              <Form.Group className="mb-3">
                <Form.Label className="form-label-custom font-poppins">MOBILE NUMBER</Form.Label>
                <div className="d-flex mobile-input-wrapper">
                  <div className="d-flex align-items-center justify-content-center px-4 country-code font-inter text-dark fw-bold">
                    +91
                  </div>
                  <Form.Control type="tel" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required placeholder="Enter mobile number" className="border-0 shadow-none py-2 px-3 mobile-input font-inter w-100" />
                </div>
              </Form.Group>

              {/* Work Email */}
              <Form.Group className="mb-3">
                <Form.Label className="form-label-custom font-poppins">WORK EMAIL</Form.Label>
                <Form.Control type="email" name="workEmail" value={formData.workEmail} onChange={handleChange} required placeholder="name@bustrack.in" className="form-control-custom font-inter" />
              </Form.Group>

              {/* Department & Designation */}
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="form-label-custom font-poppins">DEPARTMENT</Form.Label>
                    <Form.Select name="department" value={formData.department} onChange={handleChange} required className="form-control-custom font-inter text-secondary">
                      <option value="">Select department</option>
                      <option value="operations">Operations</option>
                      <option value="fleet">Fleet Management</option>
                      <option value="support">Support</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="form-label-custom font-poppins">DESIGNATION</Form.Label>
                    <Form.Control type="text" name="designation" value={formData.designation} onChange={handleChange} required placeholder="e.g. Driver, Conductor" className="form-control-custom font-inter" />
                  </Form.Group>
                </Col>
              </Row>

              {/* Set Password & Confirm Password */}
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-2">
                    <Form.Label className="form-label-custom font-poppins">SET PASSWORD</Form.Label>
                    <Form.Control type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Password" className="form-control-custom font-inter" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-2">
                    <Form.Label className="form-label-custom font-poppins">CONFIRM PASSWORD</Form.Label>
                    <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required placeholder="Re-enter password" className="form-control-custom font-inter" />
                  </Form.Group>
                </Col>
              </Row>

              {/* OTP Section (Visual Only for now) */}
              <Form.Group className="mb-4 mt-3">
                <Form.Label className="form-label-custom font-poppins">OTP VERIFICATION</Form.Label>
                <div className="d-flex align-items-center gap-3 flex-wrap">
                  <div className="d-flex gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <Form.Control 
                        key={i} 
                        type="text" 
                        maxLength="1" 
                        className={`text-center py-2 shadow-none otp-input font-inter ${i === 1 ? 'active-otp' : ''}`}
                        defaultValue={i === 1 ? '•' : ''} 
                      />
                    ))}
                  </div>
                  <Button variant="danger" type="button" className="py-2 px-4 fw-bold flex-grow-1 font-poppins rounded-3">
                    Send OTP
                  </Button>
                </div>
              </Form.Group>

              {/* Terms Checkbox */}
              <Form.Group className="d-flex align-items-center mb-4 font-georgia">
                <Form.Check type="checkbox" id="terms" required className="me-2" />
                <span className="text-secondary text-080">
                  I agree to the <Link to="/terms" className="text-danger-custom fw-bold link-no-decor">Terms of Service</Link> and <Link to="/privacy" className="text-danger-custom fw-bold link-no-decor">Privacy Policy</Link>
                </span>
              </Form.Group>

              {/* Submit Button */}
              <Button type="submit" disabled={loading} className="w-100 py-3 mb-4 btn-custom-red border-0 font-poppins shadow-sm text-white rounded-3">
                {loading ? <Spinner animation="border" size="sm" /> : 'Submit for Admin Approval →'}
              </Button>

              {/* Sign In Link */}
              <div className="text-center mb-4 font-georgia">
                <span className="text-secondary text-085">Already have a staff account? </span>
                <br />
                <Link to="/admin-login" className="text-danger-custom fw-bold link-no-decor font-poppins text-085">
                  Sign In to Staff Portal
                </Link>
              </div>

              {/* Back to User Registration Link */}
              <div className="text-center pt-3 border-top font-inter">
                <span className="text-secondary text-085">Are you a commuter? </span>
                <Link to="/signup" className="text-danger-custom fw-bold link-no-decor font-poppins text-085">
                  Sign up as User &rarr;
                </Link>
              </div>

            </Form>
          </div>
        </Col>

      </Row>
    </Container>
  );
};

export default StaffRegistration;