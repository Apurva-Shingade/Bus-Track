import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import Spinner from 'react-bootstrap/Spinner';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Routes = () => {
  const [boarding, setBoarding] = useState('');
  const [destination, setDestination] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (boarding && destination) {
      setLoading(true);
      setShowResults(true);

      axios.get(`http://localhost:5000/api/routes?boarding=${boarding}&destination=${destination}`)
        .then((res) => {
          if (res.data.success) {
            setBuses(res.data.data);
          } else {
            setBuses([]);
          }
        })
        .catch((err) => {
          console.error("Failed to fetch routes:", err);
          setBuses([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  return (
    <Container fluid className="py-5 min-vh-100" style={{ backgroundColor: '#e8e5e5' }}>
      <Row className="justify-content-center">
        <Col lg={9} md={11}>
          
          <div className="mb-4">
            <h2 className="fw-bolder text-dark">Find Bus Routes</h2>
            <p className="text-secondary">Search and track buses between your boarding point and destination.</p>
          </div>

          <Card className="border-0 shadow-sm rounded-4 mb-5 p-4">
            <Form onSubmit={handleSearch}>
              <Row className="g-3 align-items-end">
                <Col md={5}>
                  <Form.Group>
                    <Form.Label className="fw-bold text-secondary text-085">BOARDING STATION</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter source city or stop" 
                      className="py-3 bg-light border-0 form-control-custom"
                      value={boarding}
                      onChange={(e) => setBoarding(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                
                <Col md={5}>
                  <Form.Group>
                    <Form.Label className="fw-bold text-secondary text-085">DESTINATION STATION</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter destination city or stop" 
                      className="py-3 bg-light border-0 form-control-custom"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      required
                    />
                  </Form.Group>
                </Col>
                
                <Col md={2}>
                  <Button type="submit" className="btn-custom-red w-100 py-3 fw-bold rounded-3">
                    Search
                  </Button>
                </Col>
              </Row>
            </Form>
          </Card>

          {showResults && (
            <div className="mt-4">
              <h5 className="fw-bold text-dark mb-4">
                Available Buses: <span className="text-danger">{boarding}</span> to <span className="text-danger">{destination}</span>
              </h5>

              {loading ? (
                <div className="text-center py-5">
                  <Spinner animation="border" variant="danger" />
                </div>
              ) : buses.length > 0 ? (
                buses.map((bus) => (
                  <Card key={bus._id} className="border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                    <Card.Body className="p-4">
                      <Row className="align-items-center text-center text-md-start">
                        
                        <Col md={3} className="mb-3 mb-md-0">
                          <h6 className="fw-bold text-dark mb-1">{bus.operator}</h6>
                          <small className="text-secondary">{bus.type}</small>
                        </Col>

                        <Col md={5} className="mb-3 mb-md-0">
                          <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3">
                            <div className="text-end">
                              <h5 className="fw-bold text-dark mb-0">{bus.departureTime}</h5>
                              <small className="text-secondary">{bus.boardingStation}</small>
                            </div>
                            
                            <div className="d-flex flex-column align-items-center px-2">
                              <small className="text-secondary text-075">{bus.duration}</small>
                              <div className="bg-danger" style={{ height: '2px', width: '60px' }}></div>
                            </div>

                            <div className="text-start">
                              <h5 className="fw-bold text-dark mb-0">{bus.arrivalTime}</h5>
                              <small className="text-secondary">{bus.destinationStation}</small>
                            </div>
                          </div>
                        </Col>

                        <Col md={4} className="d-flex flex-column align-items-center align-items-md-end justify-content-center">
                          <h4 className="fw-bolder text-danger mb-1">₹{bus.price}</h4>
                          {bus.seatsAvailable > 0 ? (
                            <Badge bg="success" className="mb-2">{bus.seatsAvailable} Seats Left</Badge>
                          ) : (
                            <Badge bg="warning" text="dark" className="mb-2">Crowded</Badge>
                          )}
                          
                          <div className="d-flex gap-2 w-100 justify-content-center justify-content-md-end">
                            <Button as={Link} to="/track" variant="outline-dark" className="fw-bold px-3 btn-custom-outline">
                              Track
                            </Button>
                            <Button as={Link} to="/book-bus" className="btn-custom-red fw-bold px-3">
                              Book Now
                            </Button>
                          </div>
                        </Col>

                      </Row>
                    </Card.Body>
                  </Card>
                ))
              ) : (
                <Card className="border-0 shadow-sm rounded-4 p-5 text-center">
                  <h5 className="text-secondary font-inter">No buses found for this route.</h5>
                </Card>
              )}
            </div>
          )}

        </Col>
      </Row>
      
    </Container>
    
    
  );
};

export default Routes;