import React, { useState, useEffect } from 'react';
import { Container, Card, Badge, Spinner, Alert, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../index.css';

const UserTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const currentUserId = localStorage.getItem('userId') || 'test-user-123';

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/user-tickets/user/${currentUserId}`);
        if (res.data && res.data.success) {
          setTickets(res.data.data || []);
        }
      } catch (err) {
        setError('Failed to load tickets.');
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, [currentUserId]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Upcoming': return 'primary';
      case 'Completed': return 'success';
      case 'Cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <Container className="py-5 max-w-900 min-vh-100">
      <Link to="/account" className="text-secondary text-decoration-none font-poppins fw-bold mb-3 d-inline-block">
        &larr; Back to Dashboard
      </Link>
      <h3 className="font-poppins fw-bolder text-dark mb-4">My Bookings</h3>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5"><Spinner animation="border" variant="danger" /></div>
      ) : !tickets || tickets.length === 0 ? (
        <Alert variant="info" className="font-inter">You have no booking history.</Alert>
      ) : (
        <Row className="g-4">
          {tickets.map((ticket) => (
            <Col xs={12} key={ticket._id || Math.random()}>
              <Card className="border-0 shadow-sm rounded-4">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="font-poppins fw-bold m-0">{ticket.routeName || 'Route'}</h5>
                    <Badge bg={getStatusColor(ticket.status)} className="px-3 py-2 rounded-pill font-poppins">
                      {ticket.status || 'Upcoming'}
                    </Badge>
                  </div>
                  
                  <Row className="font-inter text-secondary mb-3">
                    <Col md={6}>
                      <div className="mb-2"><strong>Bus No:</strong> {ticket.busNumber || 'N/A'}</div>
                      <div className="mb-2"><strong>Date:</strong> {ticket.date ? new Date(ticket.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : 'N/A'}</div>
                    </Col>
                    <Col md={6}>
                      <div className="mb-2"><strong>Boarding:</strong> {ticket.boarding || 'N/A'}</div>
                      <div className="mb-2"><strong>Destination:</strong> {ticket.destination || 'N/A'}</div>
                    </Col>
                  </Row>
                  
                  <hr className="text-light" />
                  
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <div className="font-poppins text-090 text-dark">
                      <strong>Seats:</strong> {ticket.seats || 1}
                    </div>
                    <h4 className="font-poppins fw-bolder text-danger-custom m-0">
                      ₹{ticket.totalAmount || 0}
                    </h4>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default UserTickets;