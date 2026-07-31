import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

import commuter from "../assets/Images/commuter.svg";
import clock from "../assets/Images/clock.svg";

const MyBookings = () => {
  const userId = localStorage.getItem('userId');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBookings = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`http://localhost:5000/api/bookings/${userId}`);
        if (res.data.success) {
          setBookings(res.data.data);
        }
      } catch (err) {
        setError('Could not fetch active bookings.');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [userId]);

  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 d-flex justify-content-center" style={{ backgroundColor: '#e5e6e5' }}>
      <div className="w-100 max-w-900 mt-3">
        
        {/* Header */}
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <Link to="/account" className="text-secondary text-decoration-none font-poppins text-085 fw-bold mb-2 d-inline-block">
              &larr; Back to Dashboard
            </Link>
            <h3 className="font-poppins fw-bolder text-dark mb-1">My Bookings</h3>
            <p className="font-inter text-secondary text-085 m-0">View your active and past transit passes</p>
          </div>
        </div>

        {error && (
          <Alert variant="danger" className="font-poppins text-085 rounded-3 mb-4">
            {error}
          </Alert>
        )}

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="danger" />
            <p className="font-inter mt-3 text-secondary">Loading your tickets...</p>
          </div>
        ) : (
          <Row className="g-4">
            {bookings.length === 0 ? (
              <Col xs={12}>
                <Card className="border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                  <p className="font-inter text-secondary m-0">No active bookings found.</p>
                </Card>
              </Col>
            ) : (
              bookings.map((b, idx) => (
                <Col xs={12} key={b._id || idx}>
                  <Card className="border-0 shadow-sm rounded-4 p-4 bg-white">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
                      
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-danger bg-opacity-10 p-3 rounded-circle d-flex align-items-center justify-content-center">
                          <img src={commuter} alt="Bus" style={{ width: '32px', height: '32px' }} />
                        </div>
                        <div>
                          <div className="d-flex align-items-center gap-2 mb-1">
                            <span className="font-poppins fw-bold text-dark fs-5">{b.route}</span>
                            <Badge bg={b.status === 'Confirmed' ? 'success' : 'secondary'} className="font-poppins text-070 px-2 py-1">
                              {b.status}
                            </Badge>
                          </div>
                          <div className="font-inter text-secondary text-085">
                            Bus No: <strong className="text-dark">{b.busNumber}</strong> &bull; Seat: <strong className="text-dark">{b.seatNumber}</strong> &bull; Operator: {b.operator}
                          </div>
                        </div>
                      </div>

                      <div className="text-md-end w-100 w-md-auto pt-3 pt-md-0 border-top border-md-0">
                        <div className="font-poppins fw-bolder text-dark fs-4 mb-1">&#8377;{b.amountPaid}</div>
                        <div className="font-inter text-secondary text-075 d-flex align-items-center justify-content-md-end gap-1">
                          <img src={clock} alt="Time" style={{ width: '14px', height: '14px' }} />
                          <span>{b.travelDate} at {b.departureTime}</span>
                        </div>
                        <div className="font-inter text-muted text-070 mt-1">ID: {b.bookingId}</div>
                      </div>

                    </div>
                  </Card>
                </Col>
              ))
            )}
          </Row>
        )}

      </div>
    </Container>
  );
};

export default MyBookings;