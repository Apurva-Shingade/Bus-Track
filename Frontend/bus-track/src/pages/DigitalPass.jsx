import React from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import logo from '../assets/Images/Bus-track-logo.svg';
import "../index.css";

const DigitalPass = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  const handlePrint = () => {
    window.print();
  };

  if (!bookingData) {
    return (
      <Container className="py-5 text-center min-vh-100">
        <h3 className="font-poppins text-dark fw-bolder">No Ticket Found</h3>
        <p className="text-secondary font-inter">It seems you haven't booked a ticket yet or the session expired.</p>
        <Button variant="danger" onClick={() => navigate('/book-bus')}>
          Go to Booking
        </Button>
      </Container>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-5">
      <Container>
        <div className="text-center mb-5 print-ticket-area">
          <h2 className="font-poppins fw-bolder text-success mb-2">Booking Confirmed!</h2>
          <p className="font-inter text-secondary mb-4">Your digital pass has been generated successfully.</p>
          
          <Card className="border-0 rounded-4 p-4 p-lg-5 text-start shadow-lg mx-auto position-relative bg-white" style={{ maxWidth: '600px' }}>
            {/* Ticket Header */}
            <div className="d-flex justify-content-between border-bottom pb-4 mb-4">
              <div className="d-flex align-items-center">
                <img src={logo} alt="Bus-Track Logo" style={{ height: '40px', marginRight: '15px', filter: 'brightness(0)' }} />
                <div>
                  <h4 className="font-poppins fw-bold m-0 text-dark">{bookingData?.busName || 'Private Bus'}</h4>
                  <div className="text-secondary font-inter text-085">{bookingData?.busNumber}</div>
                </div>
              </div>
              <div className="text-end">
                <div className="font-inter text-secondary text-080 mb-1">SEAT</div>
                <h3 className="font-poppins fw-bolder m-0 text-danger-custom">{bookingData?.seat}</h3>
              </div>
            </div>
            
            {/* Journey Details */}
            <Row className="mb-4 font-inter">
              <Col xs={5}>
                <small className="text-secondary fw-bold text-075">BOARDING</small>
                <div className="fw-bolder fs-4 text-dark mb-1">{bookingData?.from}</div>
                <Badge bg="light" text="dark" className="border fw-bold p-2">{bookingData?.departureTime}</Badge>
              </Col>
              <Col xs={2} className="text-center d-flex flex-column justify-content-center">
                <div className="text-secondary opacity-50">⟶</div>
              </Col>
              <Col xs={5} className="text-end">
                <small className="text-secondary fw-bold text-075">DESTINATION</small>
                <div className="fw-bolder fs-4 text-dark mb-1">{bookingData?.to}</div>
                <Badge bg="light" text="dark" className="border fw-bold p-2">Drop-off</Badge>
              </Col>
            </Row>

            {/* Passenger Info */}
            <div className="bg-light p-4 rounded-4 font-inter mb-4 border">
              <Row className="g-3">
                <Col sm={6}>
                  <div className="text-secondary text-075 fw-bold mb-1">PASSENGER NAME</div>
                  <div className="fw-bold text-dark">{bookingData?.passengerName}</div>
                </Col>
                <Col sm={6}>
                  <div className="text-secondary text-075 fw-bold mb-1">MOBILE NUMBER</div>
                  <div className="fw-bold text-dark">{bookingData?.mobile}</div>
                </Col>
                <Col sm={6}>
                  <div className="text-secondary text-075 fw-bold mb-1">DATE OF BOOKING</div>
                  <div className="fw-bold text-dark">{new Date().toLocaleDateString('en-GB')}</div>
                </Col>
                <Col sm={6}>
                  <div className="text-secondary text-075 fw-bold mb-1">TOTAL AMOUNT</div>
                  <div className="fw-bolder text-success-custom">₹{bookingData?.price}</div>
                </Col>
              </Row>
            </div>
            
            <div className="text-center font-inter text-075 text-secondary">
              This is a digitally generated pass. Valid ID proof must be shown during boarding.
            </div>
          </Card>
          
          <div className="text-center mt-5 d-print-none d-flex justify-content-center gap-3">
            <Button variant="outline-dark" className="font-poppins fw-bold px-4 rounded-pill shadow-sm" onClick={() => navigate('/my-tickets')}>
              View My Bookings
            </Button>
            <Button variant="danger" className="font-poppins fw-bold px-4 rounded-pill shadow-sm" onClick={handlePrint}>
              Download / Print Ticket
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default DigitalPass;
