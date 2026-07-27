import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Routes = () => {
  // State to manage search inputs and results visibility
  const [boarding, setBoarding] = useState('');
  const [destination, setDestination] = useState('');
  const [showResults, setShowResults] = useState(false);

  // Dummy data to show when a user searches
  const availableBuses = [
    {
      id: 1,
      operator: "MSRTC Shivneri",
      type: "AC Seater",
      departure: "08:00 AM",
      arrival: "11:30 AM",
      duration: "3h 30m",
      price: "₹450",
      seats: 12
    },
    {
      id: 2,
      operator: "PMPML (City Bus)",
      type: "Non-AC Standard",
      departure: "08:15 AM",
      arrival: "11:55 AM",
      duration: "3h 40m",
      price: "₹150",
      seats: "Crowded"
    },
    {
      id: 3,
      operator: "Neeta Volvo",
      type: "AC Sleeper",
      departure: "09:30 AM",
      arrival: "12:45 PM",
      duration: "3h 15m",
      price: "₹650",
      seats: 4
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (boarding && destination) {
      setShowResults(true);
    }
  };

  return (
    <Container fluid className="py-5 min-vh-100 " style={{ backgroundColor: '#e8e5e5' }}>
      <Row className="justify-content-center">
        <Col lg={9} md={11}>
          
          {/* Header text */}
          <div className="mb-4">
            <h2 className="fw-bolder text-dark">Find Bus Routes</h2>
            <p className="text-secondary">Search and track buses between your boarding point and destination.</p>
          </div>

          {/* Search Card */}
          <Card className="border-0 shadow-sm rounded-4 mb-5 p-4">
            <Form onSubmit={handleSearch}>
              <Row className="g-3 align-items-end">
                <Col md={5}>
                  <Form.Group>
                    <Form.Label className="fw-bold text-secondary" style={{ fontSize: '0.85rem' }}>
                      BOARDING STATION
                    </Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter source city or stop" 
                      className="py-3 bg-light border-0"
                      value={boarding}
                      onChange={(e) => setBoarding(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                
                <Col md={5}>
                  <Form.Group>
                    <Form.Label className="fw-bold text-secondary" style={{ fontSize: '0.85rem' }}>
                      DESTINATION STATION
                    </Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter destination city or stop" 
                      className="py-3 bg-light border-0"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                
                <Col md={2}>
                  <Button type="submit" variant="danger" className="w-100 py-3 fw-bold rounded-3">
                    Search
                  </Button>
                </Col>
              </Row>
            </Form>
          </Card>

          {/* Search Results Section */}
          {showResults && (
            <div className="mt-4">
              <h5 className="fw-bold text-dark mb-4">
                Available Buses: <span className="text-danger">{boarding}</span> to <span className="text-danger">{destination}</span>
              </h5>

              {availableBuses.map((bus) => (
                <Card key={bus.id} className="border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                  <Card.Body className="p-4">
                    <Row className="align-items-center text-center text-md-start">
                      
                      {/* Operator & Type */}
                      <Col md={3} className="mb-3 mb-md-0">
                        <h6 className="fw-bold text-dark mb-1">{bus.operator}</h6>
                        <small className="text-secondary">{bus.type}</small>
                      </Col>

                      {/* Timings & Duration */}
                      <Col md={5} className="mb-3 mb-md-0">
                        <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3">
                          <div className="text-end">
                            <h5 className="fw-bold text-dark mb-0">{bus.departure}</h5>
                            <small className="text-secondary">{boarding}</small>
                          </div>
                          
                          {/* Duration Line */}
                          <div className="d-flex flex-column align-items-center px-2">
                            <small className="text-secondary" style={{ fontSize: '0.75rem' }}>{bus.duration}</small>
                            <div className="bg-danger" style={{ height: '2px', width: '60px' }}></div>
                          </div>

                          <div className="text-start">
                            <h5 className="fw-bold text-dark mb-0">{bus.arrival}</h5>
                            <small className="text-secondary">{destination}</small>
                          </div>
                        </div>
                      </Col>

                      {/* Price & Action */}
                      <Col md={4} className="d-flex flex-column align-items-center align-items-md-end justify-content-center">
                        <h4 className="fw-bolder text-danger mb-1">{bus.price}</h4>
                        {typeof bus.seats === 'number' ? (
                          <Badge bg="success" className="mb-2">{bus.seats} Seats Left</Badge>
                        ) : (
                          <Badge bg="warning" text="dark" className="mb-2">Crowded</Badge>
                        )}
                        
                        <div className="d-flex gap-2 w-100 justify-content-center justify-content-md-end">
                          <Button as={Link} to="/track" variant="outline-dark" className="fw-bold px-3">
                            Track
                          </Button>
                          <Button as={Link} to="/book-bus" variant="danger" className="fw-bold px-3">
                            Book Now
                          </Button>
                        </div>
                      </Col>

                    </Row>
                  </Card.Body>
                </Card>
              ))}

            </div>
          )}

        </Col>
      </Row>
    </Container>
  );
};

export default Routes;