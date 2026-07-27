import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import edit from "../assets/Images/edit.svg";

const EditProfile = () => {
  return (
    <Container fluid className="bg-offwhite py-4 px-4 px-lg-5 min-vh-100 d-flex justify-content-center" style={{ backgroundColor: '#e5e6e5' }}>
      <div className="w-100 max-w-900 mt-3">
        
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <Link to="/account" className="text-secondary text-decoration-none font-poppins text-085 fw-bold mb-2 d-inline-block">
              &larr; Back to Dashboard
            </Link>
            <h3 className="font-poppins fw-bolder text-dark mb-1">Edit Profile</h3>
            <p className="font-inter text-secondary text-085 m-0">Update your personal information and settings</p>
          </div>
        </div>

        <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5">
          <Form>
            
            {/* Profile Picture Upload Section */}
            <div className="d-flex flex-column flex-md-row align-items-center gap-4 mb-5 pb-4 border-bottom">
              <div className="position-relative">
                <div className="avatar-upload-circle font-poppins fw-bolder fs-1">
                  G
                </div>
                <div className="avatar-edit-badge shadow-sm">
                  <img
                                                          src={edit}
                                                          alt="Edit Profile"
                                                          className="feature-image"
                                                        />
                </div>
              </div>
              <div className="text-center text-md-start">
                <h6 className="font-poppins fw-bold text-dark mb-1">Profile Picture</h6>
                <p className="font-inter text-secondary text-075 mb-3">PNG, JPEG under 5MB</p>
                <div className="d-flex gap-2 justify-content-center justify-content-md-start">
                  <Button variant="outline-dark" size="sm" className="font-poppins fw-bold text-075 px-3">
                    Upload New
                  </Button>
                  <Button variant="outline-danger" size="sm" className="font-poppins fw-bold text-075 px-3 border-0">
                    Remove
                  </Button>
                </div>
              </div>
            </div>

            {/* Personal Details */}
            <h5 className="font-poppins fw-bold text-dark mb-4">Personal Details</h5>
            <Row className="g-4 mb-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">FULL NAME</Form.Label>
                  <Form.Control type="text" defaultValue="Gaurav Gawande" className="form-control-custom font-inter fw-bold text-dark py-2" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">DATE OF BIRTH</Form.Label>
                  <Form.Control type="text" defaultValue="02/11/2007" className="form-control-custom font-inter fw-bold text-dark py-2" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">EMAIL ADDRESS</Form.Label>
                  <Form.Control type="email" defaultValue="gaurav@example.com" className="form-control-custom font-inter fw-bold text-dark py-2" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">MOBILE NUMBER</Form.Label>
                  <div className="d-flex mobile-input-wrapper">
                    <div className="d-flex align-items-center justify-content-center px-4 country-code font-inter text-dark fw-bold">
                      +91
                    </div>
                    <Form.Control type="tel" defaultValue="98765 43210" className="border-0 shadow-none py-2 px-3 mobile-input font-inter fw-bold text-dark w-100" />
                  </div>
                </Form.Group>
              </Col>
            </Row>

            {/* Address Details */}
            <h5 className="font-poppins fw-bold text-dark mb-4 mt-5">Address Information</h5>
            <Form.Group className="mb-4">
              <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">HOME ADDRESS</Form.Label>
              <Form.Control type="text" defaultValue="Shivajinagar, Modern College Road" className="form-control-custom font-inter fw-bold text-dark py-2" />
            </Form.Group>

            <Row className="g-4 mb-5">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">CITY</Form.Label>
                  <Form.Control type="text" defaultValue="Pune" className="form-control-custom font-inter fw-bold text-dark py-2" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">PINCODE</Form.Label>
                  <Form.Control type="text" defaultValue="411005" className="form-control-custom font-inter fw-bold text-dark py-2" />
                </Form.Group>
              </Col>
            </Row>

            {/* Action Buttons */}
            <div className="d-flex justify-content-end gap-3 pt-4 border-top">
              <Button as={Link} to="/account" variant="light" className="font-poppins fw-bold px-4 py-2 text-secondary rounded-3">
                Cancel
              </Button>
              <Button className="btn-custom-red border-0 font-poppins fw-bold px-5 py-2 shadow-sm text-white rounded-3">
                Save Changes
              </Button>
            </div>

          </Form>
        </Card>

      </div>
    </Container>
  );
};

export default EditProfile;