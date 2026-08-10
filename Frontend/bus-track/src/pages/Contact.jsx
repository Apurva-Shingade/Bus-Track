import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Spinner, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Using local SVG logo asset
import admin from "../assets/Images/admin.svg";
import '../index.css';
import logo from '../assets/Images/Bus-track-logo.svg'; 
import share from '../assets/Images/share.svg';
import location from '../assets/Images/location.svg';
import telephone from '../assets/Images/telephone.svg';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const [chatHistory, setChatHistory] = useState([]);
  const [chatMessage, setChatMessage] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('email'); // 'email' or 'chat'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMessage = chatMessage;
    setChatHistory([...chatHistory, { role: 'user', content: userMessage }]);
    setChatMessage('');
    setChatLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });
      const result = await response.json();
      
      if (result.success) {
        setChatHistory(prev => [...prev, { role: 'assistant', content: result.data }]);
      } else {
        setChatHistory(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting to the system right now." }]);
      }
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: "Error connecting to AI server." }]);
    } finally {
      setChatLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();

      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus({ type: '', message: '' }), 5000);
      } else {
        setStatus({ type: 'danger', message: result.message || 'Failed to send message.' });
      }
    } catch (error) {
      setStatus({ type: 'danger', message: 'Server connection failed. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          .offwhite-contact-input {
            background-color: #ffffff !important;
            border: 1px solid #6e6e6e !important;
            color: #1f2937 !important;
            border-radius: 8px;
            padding: 0.8rem 1rem;
            transition: all 0.3s ease;
          }
          .offwhite-contact-input:focus {
            background-color: #ffffff !important;
            border-color: #dc2626 !important;
            box-shadow: 0 0 0 5px rgba(220, 38, 38, 0.15) !important;
            color: #111827 !important;
          }
          .offwhite-contact-input::placeholder {
            color: #6f7175 !important;
          }
          .offwhite-contact-select {
            background-color: #ffffff !important;
            border: 1px solid #d1d5db !important;
            color: #1f2937 !important;
            // background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23374151' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e") !important;
          }
          .offwhite-contact-select:focus {
            border-color: #dc2626 !important;
            box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15) !important;
          }
          .fade-in-section {
            animation: fadeIn 0.4s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <Container fluid className="p-0 min-vh-100" style={{ backgroundColor: '#e8e5e5' }}>
        <Row className="g-0 min-vh-100 w-100">

          {/* Left Panel - Branding & Contact Information */}
          <Col lg={4} xs={12} className="d-flex flex-column justify-content-between p-4 p-lg-5 border-end-lg border-bottom" style={{ backgroundColor: '#dfdbdb' }}>
            
            <div>
              <div className="mb-4">
                <img src={admin} alt="Bus Track Logo" height="50" className="m-0" />
              </div>

              <h2 className="welcome-title font-poppins fw-bolder text-dark mb-3" style={{ fontSize: '2.2rem', letterSpacing: '0.5px' }}>
                Get in <span className="text-danger">Touch</span>
              </h2>
              <p className="font-inter text-secondary text-090 line-height-1.6">
                Have questions regarding bus routes, schedules, or your transit wallet? Our dedicated support team is here to assist you.
              </p>
            </div>

            <div className="w-100 d-flex flex-column gap-4 my-auto">
              
              {/* Office Info */}
              <div className="d-flex align-items-start gap-3">
                <div className="d-flex align-items-center justify-content-center rounded-circle bg-white text-danger fw-bold flex-shrink-0 shadow-sm" style={{ width: '45px', height: '45px', border: '1px solid #d1d5db' }}>
                  <img src={location} alt="Track" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />

                </div>
                <div>
                  <h6 className="m-0 fw-bold text-dark font-poppins text-090">Head Office</h6>
                  <small className="text-secondary font-inter text-085 d-block mt-1">
                    MSRTC Transit Hub, Pune Station Road,<br />
                    Maharashtra, 411001
                  </small>
                </div>
              </div>

              {/* Email Info */}
              <div className="d-flex align-items-start gap-3">
                <div className="d-flex align-items-center justify-content-center rounded-circle bg-white text-danger fw-bold flex-shrink-0 shadow-sm" style={{ width: '45px', height: '45px', border: '1px solid #d1d5db' }}>
                  <img src={share} alt="Track" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                </div>
                <div>
                  <h6 className="m-0 fw-bold text-dark font-poppins text-090">Email Support</h6>
                  <small className="text-secondary font-inter text-085 d-block mt-1">
                    support@bustrack.in<br />
                    admin@bustrack.in
                  </small>
                </div>
              </div>

              {/* Helpline Info */}
              <div className="d-flex align-items-start gap-3">
                <div className="d-flex align-items-center justify-content-center rounded-circle bg-white text-danger fw-bold flex-shrink-0 shadow-sm" style={{ width: '45px', height: '45px', border: '1px solid #d1d5db' }}>
                <img src={telephone} alt="Track" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />

                </div>
                <div>
                  <h6 className="m-0 fw-bold text-dark font-poppins text-090">Toll-Free Helpline</h6>
                  <small className="text-secondary font-inter text-085 d-block mt-1">
                    1800-22-1947<br />
                    Mon-Sat, 8:00 AM - 8:00 PM
                  </small>
                </div>
              </div>

            </div>

            <div>
              <span className="text-secondary font-georgia text-075">
                Bus Track Network &copy; {new Date().getFullYear()} · All rights reserved.
              </span>
            </div>

          </Col>

          {/* Right Panel - Contact & Chat */}
          <Col lg={8} xs={12} className="d-flex align-items-center justify-content-center p-4 p-lg-5 position-relative">
            <div className="w-100" style={{ maxWidth: '750px' }}>
              
              {/* Toggle Switch */}
              <div className="d-flex p-1 mb-5 mx-auto mx-lg-0 role-toggle font-poppins bg-white rounded-3 shadow-sm border" style={{ maxWidth: '400px' }}>
                <div 
                  className={`role-link rounded-3 py-2 text-center w-100 fw-bold cursor-pointer ${activeTab === 'email' ? 'bg-dark text-white' : 'text-secondary bg-white'}`}
                  onClick={() => setActiveTab('email')}
                  style={{ transition: 'all 0.3s ease' }}
                >
                  ✉️ Email Support
                </div>
                <div 
                  className={`role-link rounded-3 py-2 text-center w-100 fw-bold cursor-pointer ${activeTab === 'chat' ? 'bg-danger text-white' : 'text-secondary bg-white'}`}
                  onClick={() => setActiveTab('chat')}
                  style={{ transition: 'all 0.3s ease' }}
                >
                  🤖 Ask AI
                </div>
              </div>

              {activeTab === 'email' ? (
                <div className="fade-in-section">
                  <div className="mb-4 text-center text-lg-start">
                    <h2 className="sign-in-title font-poppins text-dark fw-bold fs-2">Send us a Message</h2>
                    <p className="sign-in-subtitle font-georgia text-secondary text-085">Fill out the form below and we will get back to you shortly.</p>
                  </div>

                  <Card className="border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                <div style={{ height: '4px', backgroundColor: '#dc2626', width: '100%' }}></div>
                
                <Card.Body className="p-4 p-md-5">
                  
                  {status.message && (
                    <Alert 
                      variant={status.type === 'success' ? 'success' : 'danger'} 
                      className="font-poppins text-085 rounded-3 mb-4"
                    >
                      {status.message}
                    </Alert>
                  )}

                  <Form onSubmit={handleSubmit}>
                    <Row className="g-4 mb-4">
                      {/* Full Name */}
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="form-label-custom font-poppins text-secondary fw-bold text-075">FULL NAME</Form.Label>
                          <Form.Control 
                            type="text" 
                            name="name" 
                            value={formData.name} 
                            onChange={handleChange} 
                            required 
                            placeholder="Enter your name" 
                            className="offwhite-contact-input font-inter" 
                          />
                        </Form.Group>
                      </Col>

                      {/* Email Address */}
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="form-label-custom font-poppins text-secondary fw-bold text-075">EMAIL ADDRESS</Form.Label>
                          <Form.Control 
                            type="email" 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            required 
                            placeholder="name@example.com" 
                            className="offwhite-contact-input font-inter" 
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    {/* Subject */}
                    <Form.Group className="mb-4">
                      <Form.Label className="form-label-custom font-poppins text-secondary fw-bold text-075">SUBJECT</Form.Label>
                      <Form.Select 
                        name="subject" 
                        value={formData.subject} 
                        onChange={handleChange} 
                        required 
                        className="offwhite-contact-input offwhite-contact-select font-inter"
                      >
                        <option value="" className="text-secondary">Select a topic...</option>
                        <option value="Route Query">Route & Schedule Query</option>
                        <option value="Wallet Issue">Transit Wallet & Payments</option>
                        <option value="Report Bus">Report an Issue with a Bus</option>
                        <option value="Feedback">General Feedback</option>
                        <option value="Other">Other</option>
                      </Form.Select>
                    </Form.Group>

                    {/* Message Box */}
                    <Form.Group className="mb-4">
                      <Form.Label className="form-label-custom font-poppins text-secondary fw-bold text-075">YOUR MESSAGE</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={5} 
                        name="message" 
                        value={formData.message} 
                        onChange={handleChange} 
                        required 
                        placeholder="How can we help you today?" 
                        className="offwhite-contact-input font-inter py-3" 
                        style={{ resize: 'none' }}
                      />
                    </Form.Group>

                    {/* Submit Button */}
                    <Button 
                      type="submit" 
                      disabled={loading} 
                      className="w-100 py-3 btn-custom-red border-0 font-poppins text-white rounded-3 fw-bold fs-6 d-flex justify-content-center align-items-center gap-2 shadow-sm"
                    >
                      {loading ? <Spinner animation="border" size="sm" /> : 'SEND MESSAGE'}
                    </Button>

                  </Form>
                </Card.Body>
              </Card>
              </div>
            ) : (
              <div className="fade-in-section">
                <div className="mb-4 text-center text-lg-start">
                  <h2 className="sign-in-title font-poppins text-dark fw-bold fs-2">Ask our AI Assistant</h2>
                  <p className="sign-in-subtitle font-georgia text-secondary text-085">Powered by Gemma - Get instant answers to your transit questions.</p>
                </div>

                <Card className="border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                  <div style={{ height: '4px', backgroundColor: '#dc2626', width: '100%' }}></div>
                  <Card.Body className="p-4 p-md-5">
                    <div 
                      className="chat-history mb-4 p-3 bg-light rounded-3 d-flex flex-column" 
                      style={{ height: '350px', overflowY: 'auto', border: '1px solid #e5e7eb' }}
                    >
                      {chatHistory.length === 0 ? (
                        <div className="text-center my-auto">
                          <div className="fs-1 mb-2">🤖</div>
                          <p className="text-secondary font-inter m-0 fw-bold">
                            Hi! I am the Bus Track AI.
                          </p>
                          <small className="text-secondary font-georgia">How can I help you today?</small>
                        </div>
                      ) : (
                        chatHistory.map((chat, idx) => (
                          <div key={idx} className={`mb-3 d-flex ${chat.role === 'user' ? 'justify-content-end' : 'justify-content-start'}`}>
                            <div 
                              className={`p-3 rounded-3 font-inter text-085 shadow-sm ${chat.role === 'user' ? 'bg-danger text-white' : 'bg-white border'}`}
                              style={{ maxWidth: '85%', lineHeight: '1.5' }}
                            >
                              {chat.content}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    
                    <Form onSubmit={handleChatSubmit}>
                      <div className="d-flex gap-2">
                        <Form.Control
                          type="text"
                          value={chatMessage}
                          onChange={(e) => setChatMessage(e.target.value)}
                          placeholder="Type your question here..."
                          className="offwhite-contact-input font-inter flex-grow-1"
                          disabled={chatLoading}
                        />
                        <Button 
                          type="submit" 
                          variant="danger" 
                          className="px-4 font-poppins fw-bold rounded-3 d-flex align-items-center justify-content-center shadow-sm"
                          disabled={chatLoading || !chatMessage.trim()}
                        >
                          {chatLoading ? <Spinner size="sm" animation="border" /> : 'Send'}
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              </div>
            )}

            </div>

          </Col>

        </Row>
          <footer className="footer-main">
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
      </Container>
    </>
  );
};

export default Contact;