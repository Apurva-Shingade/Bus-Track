import React, { useEffect, useState } from 'react';
import { Container, Card, Table, Badge, Spinner, Alert, Modal, Form, Button, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const PrivateBuses = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Add Bus Modal State
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    busName: '',
    busNumber: '',
    from: '',
    to: '',
    departureTime: '',
    arrivalTime: '',
    duration: '',
    journeyDate: '',
    price: '',
    availableSeats: 40
  });

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await axios.post('http://localhost:5000/api/private-booking/add', formData);
      if (res.data.success) {
        setBuses(prev => [...prev, res.data.data]);
        handleClose();
        setFormData({
          busName: '', busNumber: '', from: '', to: '',
          departureTime: '', arrivalTime: '', duration: '',
          journeyDate: '', price: '', availableSeats: 40
        });
      }
    } catch (err) {
      console.error(err);
      alert('Failed to add bus');
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchPrivateBuses = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/private-booking');
        if (res.data.success || Array.isArray(res.data)) {
          setBuses(res.data.data || res.data);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to fetch private bus bookings.');
      } finally {
        setLoading(false);
      }
    };

    fetchPrivateBuses();
  }, []);

  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 bg-admin-dashboard" style={{ backgroundColor: '#e5e6e5' }}>
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <div>
          <h3 className="font-poppins fw-bolder text-dark mb-0">Private Bus Fleet & Bookings</h3>
          <p className="font-inter text-secondary text-085 mt-1 m-0">Oversee private bus listings and charters</p>
        </div>
        <div className="d-flex gap-3">
          <Badge bg="primary" className="font-poppins px-3 py-2 text-080 rounded-pill shadow-sm d-flex align-items-center">
            PRIVATE OPERATORS
          </Badge>
          <Button variant="dark" onClick={handleShow} className="font-poppins fw-bold rounded-pill px-4 shadow-sm">
            + Add New Bus
          </Button>
        </div>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Card className="border-0 shadow-sm rounded-4 card-border-blue bg-white">
        <Card.Body className="p-4">
          <h5 className="font-poppins fw-bolder text-dark mb-1">Registered Private Buses</h5>
          <p className="font-inter text-secondary text-085 mb-4">List of registered private buses available for booking</p>

          <Table responsive hover className="align-middle font-inter mb-0 border-top">
            <thead>
              <tr className="font-poppins text-secondary text-075">
                <th className="border-bottom-0 pb-3">BUS NAME / NO.</th>
                <th className="border-bottom-0 pb-3">OPERATOR</th>
                <th className="border-bottom-0 pb-3">ROUTE</th>
                <th className="border-bottom-0 pb-3">SEATS</th>
                <th className="border-bottom-0 pb-3">PRICE</th>
                <th className="border-bottom-0 pb-3">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    <Spinner animation="border" variant="primary" size="sm" />
                  </td>
                </tr>
              ) : buses.length > 0 ? (
                buses.map((bus, index) => (
                  <tr key={bus._id || index}>
                    <td className="fw-bold text-dark font-poppins">{bus.busName || bus.busNumber || 'Private Bus'}</td>
                    <td className="text-secondary text-090">{bus.operator || bus.travelName || 'Private Operator'}</td>
                    <td className="text-dark text-085">{bus.from || bus.boardingStation || '--'} &rarr; {bus.to || bus.destinationStation || '--'}</td>
                    <td className="fw-bold text-dark font-poppins">{bus.totalSeats || bus.seatsAvailable || 36}</td>
                    <td className="fw-bold text-success font-poppins">₹{bus.price || bus.fare || 500}</td>
                    <td>
                      <Badge bg="success" className="bg-opacity-10 text-success font-poppins text-070 px-2 py-1">
                        Active
                      </Badge>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-secondary">
                    No private bus listings found in database.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Add Bus Modal */}
      <Modal show={showModal} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="font-poppins fw-bolder">Add New Private Bus</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <Form onSubmit={handleAddBus}>
            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Bus Name</Form.Label>
                  <Form.Control required type="text" name="busName" value={formData.busName} onChange={handleInputChange} placeholder="e.g. Neeta Travels" className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Bus Number</Form.Label>
                  <Form.Control required type="text" name="busNumber" value={formData.busNumber} onChange={handleInputChange} placeholder="e.g. MH-12-AB-1234" className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
            </Row>

            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">From (Origin)</Form.Label>
                  <Form.Control required type="text" name="from" value={formData.from} onChange={handleInputChange} placeholder="e.g. Pune" className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">To (Destination)</Form.Label>
                  <Form.Control required type="text" name="to" value={formData.to} onChange={handleInputChange} placeholder="e.g. Mumbai" className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
            </Row>

            <Row className="g-3 mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Departure Time</Form.Label>
                  <Form.Control required type="time" name="departureTime" value={formData.departureTime} onChange={handleInputChange} className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Arrival Time</Form.Label>
                  <Form.Control required type="time" name="arrivalTime" value={formData.arrivalTime} onChange={handleInputChange} className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Duration</Form.Label>
                  <Form.Control required type="text" name="duration" value={formData.duration} onChange={handleInputChange} placeholder="e.g. 4h 30m" className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
            </Row>

            <Row className="g-3 mb-4">
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Journey Date</Form.Label>
                  <Form.Control required type="date" name="journeyDate" value={formData.journeyDate} onChange={handleInputChange} className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Ticket Price (₹)</Form.Label>
                  <Form.Control required type="number" name="price" value={formData.price} onChange={handleInputChange} placeholder="e.g. 850" className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="font-poppins text-085 fw-bold text-secondary">Available Seats</Form.Label>
                  <Form.Control required type="number" name="availableSeats" value={formData.availableSeats} onChange={handleInputChange} className="bg-light border-0 py-2" />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="light" onClick={handleClose} className="font-poppins fw-bold px-4">
                Cancel
              </Button>
              <Button variant="dark" type="submit" disabled={submitting} className="font-poppins fw-bold px-4">
                {submitting ? <Spinner size="sm" /> : 'Save Bus'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default PrivateBuses;
