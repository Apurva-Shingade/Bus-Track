import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// SVG Asset Imports from assets/Images
import feedback from "../assets/Images/feedback.svg";
import bell from "../assets/Images/bell.svg";
import commuter from "../assets/Images/commuter.svg";
import points from "../assets/Images/points.svg";

import '../index.css';

const FeedbackSupport = () => {
  // State to handle which emoji rating is selected
  const [activeRating, setActiveRating] = useState(null);
  const emojis = ['😡', '😕', '😐', '🙂', '😍'];

  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 d-flex justify-content-center" style={{ backgroundColor: '#e5e6e5' }}>
      <div className="w-100 max-w-900 mt-3">
        
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <Link to="/account" className="text-secondary text-decoration-none font-poppins text-085 fw-bold mb-2 d-inline-block">
              &larr; Back to Dashboard
            </Link>
            <h3 className="font-poppins fw-bolder text-dark mb-1">Feedback & Support</h3>
            <p className="font-inter text-secondary text-085 m-0">Help us improve the platform or get assistance</p>
          </div>
        </div>

        <Row className="g-4">
          
          {/* LEFT COLUMN: Feedback Form */}
          <Col lg={7}>
            <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5 h-100">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="bg-danger bg-opacity-10 p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                  <img src={feedback} alt="Feedback" style={{ width: '24px', height: '24px' }} />
                </div>
                <h5 className="font-poppins fw-bold text-dark m-0">Share Your Experience</h5>
              </div>
              
              <Form>
                {/* Interactive Rating Selection */}
                <Form.Group className="mb-4">
                  <Form.Label className="font-poppins text-085 fw-bold mb-3 text-secondary">HOW WAS YOUR RECENT TRIP?</Form.Label>
                  <div className="d-flex gap-2 gap-sm-3">
                    {emojis.map((emoji, index) => (
                      <div 
                        key={index} 
                        onClick={() => setActiveRating(index)}
                        className={`feedback-emoji-box border text-center p-2 rounded-3 cursor-pointer ${activeRating === index ? 'active' : 'bg-light'}`}
                      >
                        <span className="fs-3">{emoji}</span>
                      </div>
                    ))}
                  </div>
                </Form.Group>

                {/* Category Dropdown */}
                <Form.Group className="mb-4">
                  <Form.Label className="font-poppins text-085 fw-bold mb-2 text-secondary">FEEDBACK CATEGORY</Form.Label>
                  <Form.Select className="form-control-custom font-inter py-2 cursor-pointer">
                    <option>Select a category...</option>
                    <option>Bug or Technical Issue</option>
                    <option>Incorrect Bus Timing/Route</option>
                    <option>Feature Request</option>
                    <option>General Praise</option>
                  </Form.Select>
                </Form.Group>

                {/* Detailed Feedback Textarea */}
                <Form.Group className="mb-4">
                  <Form.Label className="font-poppins text-085 fw-bold mb-2 text-secondary">DETAILED COMMENTS</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={5} 
                    placeholder="Tell us exactly what happened or what you'd like to see improved..." 
                    className="form-control-custom font-inter" 
                  />
                </Form.Group>

                <Button className="btn-custom-red py-3 px-5 w-100 border-0 font-poppins shadow-sm text-white rounded-3 fw-bold">
                  Submit Feedback
                </Button>
              </Form>
            </Card>
          </Col>

          {/* RIGHT COLUMN: Support Resources */}
          <Col lg={5}>
            <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5 mb-4 bg-dark text-white">
              <h5 className="font-poppins fw-bold mb-3 d-flex align-items-center gap-2">
                <img src={bell} alt="Help" style={{ width: '22px', height: '22px', filter: 'brightness(0) invert(1)' }} />
                <span>Need immediate help?</span>
              </h5>
              <p className="font-inter text-light opacity-75 text-085 mb-4">
                Our support team is available from 8 AM to 8 PM (IST) to assist you with booking or wallet issues.
              </p>
              
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-white bg-opacity-10 p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }}>
                    <img src={commuter} alt="Email Support" style={{ width: '20px', height: '20px', filter: 'brightness(0) invert(1)' }} />
                  </div>
                  <div>
                    <div className="font-poppins text-075 opacity-75">EMAIL SUPPORT</div>
                    <div className="font-inter fw-bold">support@bustrack.in</div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div className="bg-white bg-opacity-10 p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '38px', height: '38px' }}>
                    <img src={points} alt="Helpline" style={{ width: '20px', height: '20px', filter: 'brightness(0) invert(1)' }} />
                  </div>
                  <div>
                    <div className="font-poppins text-075 opacity-75">HELPLINE</div>
                    <div className="font-inter fw-bold">1800-123-TRACK</div>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="border-0 shadow-sm rounded-4 p-4">
              <h6 className="font-poppins fw-bold text-dark mb-3">Quick Resources</h6>
              <div className="d-flex flex-column gap-2">
                <Button variant="light" className="text-start font-inter text-085 fw-bold py-2 px-3 border-0 rounded-3 text-secondary d-flex justify-content-between align-items-center bg-offwhite">
                  Frequently Asked Questions <span>&rarr;</span>
                </Button>
                <Button variant="light" className="text-start font-inter text-085 fw-bold py-2 px-3 border-0 rounded-3 text-secondary d-flex justify-content-between align-items-center bg-offwhite">
                  Transit Point Rules <span>&rarr;</span>
                </Button>
                <Button variant="light" className="text-start font-inter text-085 fw-bold py-2 px-3 border-0 rounded-3 text-secondary d-flex justify-content-between align-items-center bg-offwhite">
                  Privacy Policy <span>&rarr;</span>
                </Button>
              </div>
            </Card>
          </Col>

        </Row>
      </div>
    </Container>
  );
};

export default FeedbackSupport;