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
import logo from '../assets/Images/Bus-track-logo.svg';

const Routes = () => {
  const [boarding, setBoarding] = useState('');
  const [destination, setDestination] = useState('');
  const [operator, setOperator] = useState('All');
  const [showResults, setShowResults] = useState(false);
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (boarding && destination) {
      setLoading(true);
      setShowResults(true);

      axios.get(`http://localhost:5000/api/routes?boarding=${boarding}&destination=${destination}&operator=${operator}`)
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
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: '#e8e5e5' }}>
      <Container fluid className="py-5 flex-grow-1">
        <Row className="justify-content-center">
          <Col lg={9} md={11}>
            
            <div className="mb-4">
              <h2 className="fw-bolder text-dark">Find Bus Routes</h2>
              <p className="text-secondary">Search and track buses between your boarding point and destination.</p>
            </div>

            <Card className="border-0 shadow-sm rounded-4 mb-5 p-4 bg-white">
              <Form onSubmit={handleSearch}>
                <Row className="g-3 align-items-end">
                  <Col md={4}>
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
                  
                  <Col md={3}>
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
                  
                  <Col md={3}>
                    <Form.Group>
                      <Form.Label className="fw-bold text-secondary text-085">BUS TYPE</Form.Label>
                      <Form.Select 
                        className="py-3 bg-light border-0 form-control-custom"
                        value={operator}
                        onChange={(e) => setOperator(e.target.value)}
                      >
                        <option value="All">All Buses</option>
                        <option value="Govt">Govt Buses</option>
                        <option value="Private">Private Buses</option>
                      </Form.Select>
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
                    <Card key={bus._id} className="border-0 shadow-sm rounded-4 mb-3 overflow-hidden bg-white">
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
                  <Card className="border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                    <h5 className="text-secondary font-inter m-0">No buses found for this route.</h5>
                  </Card>
                )}
              </div>
            )}

          </Col>
        </Row>
      </Container>

      {/* FOOTER SECTION */}
      <footer className="footer-main mt-auto">
        <Container fluid className="px-5">
          <Row className="mb-5">
            
            <Col lg={4} md={12} className="mb-5 mb-lg-0">
              <div className="d-flex align-items-center mb-3">
                <img src={logo} alt="Bus Mini Graphic" style={{ height: '55px', marginRight: '10px' }} />
              </div>
              <p className="text-secondary text-georgia" style={{ lineHeight: '1.6', maxWidth: '280px' }}>
                A crowd-powered, real-time bus tracking platform. Turning passengers into infrastructure.
              </p>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 className="fw-bolder text-white mb-4" style={{ letterSpacing: '0.5px' }}>PLATFORM</h6>
              <div className="d-flex flex-column gap-3 text-georgia">
                <Link to="/track" className="link-no-decor text-secondary">Track Live</Link>
                <Link to="/routes" className="link-no-decor text-secondary">Routes</Link>
                <Link to="/book-bus" className="link-no-decor text-secondary">Book Bus</Link>
                <Link to="/wallet" className="link-no-decor text-secondary">Transit Points</Link>
              </div>
            </Col>

            <Col lg={2} md={4} xs={6} className="mb-4 mb-md-0">
              <h6 className="fw-bolder text-white mb-4" style={{ letterSpacing: '0.5px' }}>ACCOUNT</h6>
              <div className="d-flex flex-column gap-3 text-georgia">
                <Link to="/signup" className="link-no-decor text-secondary">User Registration</Link>
                
                <Link to="/admin-login" className="link-no-decor text-secondary">Admin Login</Link>
                
              </div>
            </Col>

            <Col lg={2} md={4} xs={6}>
              <h6 className="fw-bolder text-white mb-4" style={{ letterSpacing: '0.5px' }}>COMPANY</h6>
              <div className="d-flex flex-column gap-3 text-georgia">
                <Link to="/about" className="link-no-decor text-secondary">About</Link>
                <Link to="/privacy" className="link-no-decor text-secondary">Privacy Policy</Link>
                <Link to="/terms" className="link-no-decor text-secondary">Terms of Service</Link>
                <Link to="/contact" className="link-no-decor text-secondary">Contact</Link>
              </div>
            </Col>
          </Row>

          <div className="pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center text-secondary text-georgia" style={{ borderTop: '1px solid #222222' }}>
            <div className="mb-3 mb-md-0">
              © 2026 BUS TRACK · G.P. Khamgaon
            </div>
            <div className="d-flex gap-4">
              <Link to="/privacy" className="link-no-decor text-secondary">Privacy Policy</Link>
              <Link to="/terms" className="link-no-decor text-secondary">Terms of Service</Link>
              <Link to="/contact" className="link-no-decor text-secondary">Contact</Link>
            </div>
          </div>

        </Container>
      </footer>
    </div>
  );
};

export default Routes;