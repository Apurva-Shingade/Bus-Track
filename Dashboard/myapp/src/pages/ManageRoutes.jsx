import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ManageRoutes = () => {
  const [busNumber, setBusNumber] = useState('');
  const [operator, setOperator] = useState('');
  const [type, setType] = useState('');
  const [boardingStation, setBoardingStation] = useState('');
  const [destinationStation, setDestinationStation] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  const [duration, setDuration] = useState('');
  const [price, setPrice] = useState('');
  const [seatsAvailable, setSeatsAvailable] = useState('');

  const [status, setStatus] = useState({ type: '', message: '' });

  const addRoute = (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const newRouteData = {
      busNumber,
      operator,
      type,
      boardingStation,
      destinationStation,
      departureTime,
      arrivalTime,
      duration,
      price,
      seatsAvailable
    };

    axios.post('http://localhost:5000/api/routes', newRouteData)
      .then((res) => {
        console.log('Route added successfully:', res.data);
        if (res.data.success !== false) {
          setStatus({ type: 'success', message: 'Route successfully added to the network.' });
          alert('Route Added Successfully');
          setBusNumber('');
          setOperator('');
          setType('');
          setBoardingStation('');
          setDestinationStation('');
          setDepartureTime('');
          setArrivalTime('');
          setDuration('');
          setPrice('');
          setSeatsAvailable('');
        } else {
          setStatus({ type: 'danger', message: res.data.message || 'Failed to add route.' });
        }
      })
      .catch((err) => {
        console.error('Error adding route:', err);
        setStatus({ type: 'danger', message: 'Server connection failed.' });
        alert('Failed to add route.');
      });
  };

  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 " style={{ backgroundColor: '#e8e5e5' }}>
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

              <Form onSubmit={addRoute}>
                <Row className="g-4 mb-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">BUS NUMBER / ID</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={busNumber} 
                        onChange={(e) => setBusNumber(e.target.value)} 
                        required 
                        placeholder="e.g. MH-12-AB-4521" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">OPERATOR</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={operator} 
                        onChange={(e) => setOperator(e.target.value)} 
                        required 
                        placeholder="e.g. MSRTC Shivneri" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-4 mb-4">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">BOARDING STATION</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={boardingStation} 
                        onChange={(e) => setBoardingStation(e.target.value)} 
                        required 
                        placeholder="e.g. Pune" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">DESTINATION STATION</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={destinationStation} 
                        onChange={(e) => setDestinationStation(e.target.value)} 
                        required 
                        placeholder="e.g. Mumbai" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-4 mb-4">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">DEPARTURE TIME</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={departureTime} 
                        onChange={(e) => setDepartureTime(e.target.value)} 
                        required 
                        placeholder="08:00 AM" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">ARRIVAL TIME</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={arrivalTime} 
                        onChange={(e) => setArrivalTime(e.target.value)} 
                        required 
                        placeholder="11:30 AM" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">DURATION</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={duration} 
                        onChange={(e) => setDuration(e.target.value)} 
                        required 
                        placeholder="3h 30m" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-4 mb-5">
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">BUS TYPE</Form.Label>
                      <Form.Control 
                        type="text" 
                        value={type} 
                        onChange={(e) => setType(e.target.value)} 
                        required 
                        placeholder="AC Seater" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">TICKET PRICE (₹)</Form.Label>
                      <Form.Control 
                        type="number" 
                        value={price} 
                        onChange={(e) => setPrice(e.target.value)} 
                        required 
                        placeholder="450" 
                        className="form-control-custom" 
                      />
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group>
                      <Form.Label className="form-label-custom">SEATS AVAILABLE</Form.Label>
                      <Form.Control 
                        type="number" 
                        value={seatsAvailable} 
                        onChange={(e) => setSeatsAvailable(e.target.value)} 
                        required 
                        placeholder="40" 
                        className="form-control-custom" 
                      />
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