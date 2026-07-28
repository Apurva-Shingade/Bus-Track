import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const ManageRoutes = () => {
  const [formData, setFormData] = useState({
    busNumber: '',
    operator: '',
    type: '',
    boardingStation: '',
    destinationStation: '',
    departureTime: '',
    arrivalTime: '',
    duration: '',
    price: '',
    seatsAvailable: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    try {
      const response = await fetch('http://localhost:5000/api/routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ type: 'success', message: 'Route successfully added to the network.' });
        setFormData({
          busNumber: '', operator: '', type: '', boardingStation: '',
          destinationStation: '', departureTime: '', arrivalTime: '',
          duration: '', price: '', seatsAvailable: ''
        });
      } else {
        setStatus({ type: 'danger', message: result.message || 'Failed to add route.' });
      }
    } catch (error) {
      setStatus({ type: 'danger', message: 'Server connection failed.' });
    }
  };

  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 admin-dashboard-bg">
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <div>
          <h3 className="font-poppins fw-bolder text-dark mb-0">Manage Routes</h3>
          <p className="font-inter text-secondary text-085 mt-1">Add new bus routes to the database</p>
        </div>
        <Button as={Link} to="/" variant="outline-dark" className="font-poppins fw-bold rounded-3 px-4 py-2">
          &larr; Back to Dashboard
        </Button>
      </div>

      <Row className="justify-content-center">
        <Col lg={10}>
          <Card className="border-0 shadow-sm rounded-4 mt-3">
            <Card.Body className="p-4 p-lg-5">
              
              {status.message && (
                <Alert className={`font-poppins rounded-3 ${status.type === 'success' ? 'alert-custom-success' : 'alert-danger'}`}>
                  {status.message}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row className="g-4 mb-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">BUS NUMBER / ID</Form.Label>
                      <Form.Control name="busNumber" value={formData.busNumber} onChange={handleChange} required placeholder="e.g. MH-12-AB-4521" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">OPERATOR</Form.Label>
                      <Form.Control name="operator" value={formData.operator} onChange={handleChange} required placeholder="e.g. MSRTC Shivneri" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-4 mb-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">BOARDING STATION</Form.Label>
                      <Form.Control name="boardingStation" value={formData.boardingStation} onChange={handleChange} required placeholder="e.g. Pune" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">DESTINATION STATION</Form.Label>
                      <Form.Control name="destinationStation" value={formData.destinationStation} onChange={handleChange} required placeholder="e.g. Mumbai" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-4 mb-4">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">DEPARTURE TIME</Form.Label>
                      <Form.Control name="departureTime" value={formData.departureTime} onChange={handleChange} required placeholder="08:00 AM" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">ARRIVAL TIME</Form.Label>
                      <Form.Control name="arrivalTime" value={formData.arrivalTime} onChange={handleChange} required placeholder="11:30 AM" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">DURATION</Form.Label>
                      <Form.Control name="duration" value={formData.duration} onChange={handleChange} required placeholder="3h 30m" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-4 mb-5">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">BUS TYPE</Form.Label>
                      <Form.Control name="type" value={formData.type} onChange={handleChange} required placeholder="AC Seater" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">TICKET PRICE (₹)</Form.Label>
                      <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} required placeholder="450" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">SEATS AVAILABLE</Form.Label>
                      <Form.Control type="number" name="seatsAvailable" value={formData.seatsAvailable} onChange={handleChange} required placeholder="40" className="form-control-custom" />
                    </Form.Group>
                  </Col>
                </Row>

                <Button type="submit" className="btn-custom-red w-100 py-3 fw-bold font-poppins text-white shadow-sm">
                  + Publish Route to Network
                </Button>
              </Form>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ManageRoutes;