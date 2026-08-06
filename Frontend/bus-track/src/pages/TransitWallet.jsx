import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert, Modal, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Local SVG image imports from assets/Images
import walletIcon from '../assets/Images/wallet.svg';
import pointsIcon from '../assets/Images/points.svg';
import share from '../assets/Images/share.svg';
import track from '../assets/Images/track.svg';
import clock from '../assets/Images/clock.svg';
import crowd from '../assets/Images/crowd.svg';

import '../index.css';

const TransitWallet = () => {
  const [wallet, setWallet] = useState({ balance: 0, transactions: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Button Loading States
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [isAddingFunds, setIsAddingFunds] = useState(false);
  
  // Payment Modal State
  const [showPayment, setShowPayment] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(100);

  // Mock User ID (In production, grab this from Auth context or localStorage)
  const currentUserId = localStorage.getItem('userId') || 'demo-user-123';

  // Fetch Initial Wallet Data
  useEffect(() => {
    const fetchWalletData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/wallet/${currentUserId}`);
        if (res.data.success) {
          setWallet(res.data.data);
        }
      } catch (err) {
        setError('Failed to load wallet data. Please check your connection.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWalletData();
  }, [currentUserId]);

  // Handle Redeeming a Pass
  const handleRedeemPass = async () => {
    setIsRedeeming(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/wallet/redeem', {
        userId: currentUserId,
        points: 50,
        title: 'Standard MSRTC Travel Pass',
        description: 'Redeemed 1 Day Pass'
      });
      
      if (res.data.success) {
        // Update UI instantly with new balance and transaction history
        setWallet(res.data.data); 
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error redeeming pass.');
    } finally {
      setIsRedeeming(false);
    }
  };

  // Handle Adding Funds (Simulates a payment gateway)
  const handleAddFunds = async (e) => {
    e.preventDefault();
    setIsAddingFunds(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/wallet/add-points', {
        userId: currentUserId,
        points: parseInt(paymentAmount) || 100,
        title: 'Wallet Top-Up',
        description: `Purchased ${paymentAmount} PTS via Card`
      });
      
      if (res.data.success) {
        // Update UI instantly
        setWallet(res.data.data);
        setShowPayment(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error adding funds.');
    } finally {
      setIsAddingFunds(false);
    }
  };

  // Calculate equivalent standard travel passes (Assumes 1 pass = 50 pts)
  const equivalentPasses = Math.floor(wallet.balance / 50);

  // Helper function to pick the right icon based on transaction title/type
  const getTransactionIcon = (title, type) => {
    if (type === 'debit') return share;
    if (title.toLowerCase().includes('crowd')) return crowd;
    return track;
  };

  return (
    <Container fluid className="py-4 px-4 px-lg-5 min-vh-100 d-flex justify-content-center" style={{ backgroundColor: '#e5e6e5' }}>
      <div className="w-100 max-w-900 mt-3">
        
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <Link to="/account" className="text-secondary text-decoration-none font-poppins text-085 fw-bold mb-2 d-inline-block">
              &larr; Back to Dashboard
            </Link>
            <h3 className="font-poppins fw-bolder text-dark mb-1">Transit Wallet</h3>
            <p className="font-inter text-secondary text-085 m-0">Manage your points, passes, and transaction history</p>
          </div>
        </div>

        {error && <Alert variant="danger" className="font-inter text-085 rounded-3">{error}</Alert>}

        <Row className="g-4">
          {/* TOP SECTION: Balance Card */}
          <Col xs={12}>
            <Card className="bg-dark text-white rounded-4 border-0 shadow-sm overflow-hidden">
              <Card.Body className="p-4 p-lg-5 position-relative">
                
                <Row className="align-items-center">
                  <Col md={7} className="mb-4 mb-md-0">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <img src={walletIcon} alt="Wallet Icon" style={{ width: '36px', height: '36px', objectFit: 'contain', filter: 'brightness(0) invert(0.8)' }} />
                      <div className="font-poppins text-075 text-light opacity-75 ls-1">AVAILABLE BALANCE</div>
                    </div>
                    
                    <div className="d-flex align-items-baseline gap-2 mb-2">
                      {loading ? (
                        <Spinner animation="border" variant="light" className="my-2" />
                      ) : (
                        <span className="font-poppins fw-bolder text-white" style={{ fontSize: '3.5rem', lineHeight: '1' }}>
                          {wallet.balance}
                        </span>
                      )}
                      <span className="font-poppins text-warning-custom fw-bold fs-4">PTS</span>
                    </div>
                    
                    {!loading && (
                      <div className="font-inter text-success-custom fw-bold text-090 d-flex align-items-center gap-2">
                        <img src={pointsIcon} alt="Passes" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                        <span>Equivalent to {equivalentPasses} standard travel passes</span>
                      </div>
                    )}
                  </Col>
                  
                  <Col md={5} className="text-md-end">
                    <div className="d-flex flex-column gap-3 align-items-md-end">
                      
                      {/* REDEEM BUTTON */}
                      <Button 
                        disabled={wallet.balance < 50 || isRedeeming} 
                        onClick={handleRedeemPass}
                        className="btn-custom-red border-0 font-poppins fw-bold px-4 py-3 rounded-3 shadow-sm w-100 w-md-auto d-flex align-items-center justify-content-center gap-2"
                      >
                        {isRedeeming ? (
                          <Spinner animation="border" size="sm" />
                        ) : (
                          <>
                            <img src={pointsIcon} alt="Redeem" style={{ width: '36px', height: '36px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                            Redeem for Pass
                          </>
                        )}
                      </Button>
                      
                      {/* ADD FUNDS BUTTON */}
                      <Button 
                        variant="outline-light" 
                        onClick={() => setShowPayment(true)}
                        className="font-poppins fw-bold px-4 py-2 rounded-3 w-100 w-md-auto d-flex align-items-center justify-content-center"
                      >
                        + Buy Points
                      </Button>

                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>

          {/* MIDDLE SECTION: How to earn points */}
          <Col md={6}>
            <Card className="border-0 shadow-sm rounded-4 p-4 h-100">
              <h6 className="font-poppins fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <img src={track} alt="Earn Points" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                <span>How to earn points</span>
              </h6>
              <ul className="list-unstyled font-inter text-secondary text-085 m-0 d-flex flex-column gap-3">
                <li className="d-flex align-items-start gap-2">
                  <span className="text-success-custom fw-bold me-1">+20 PTS</span>
                  <span>Keep live tracking active via app during private travels.</span>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <span className="text-success-custom fw-bold me-1">+5 PTS</span>
                  <span>Accurately report bus crowd levels (verified by peers).</span>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <span className="text-success-custom fw-bold me-1">+50 PTS</span>
                  <span>Refer a friend who completes their first tracked journey.</span>
                </li>
              </ul>
            </Card>
          </Col>

          {/* MIDDLE SECTION: Using your wallet */}
          <Col md={6}>
            <Card className="border-0 shadow-sm rounded-4 p-4 h-100 d-flex flex-column">
              <h6 className="font-poppins fw-bold text-dark mb-3 d-flex align-items-center gap-2">
                <img src={walletIcon} alt="Using Wallet" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                <span>Using your wallet</span>
              </h6>
              <ul className="list-unstyled font-inter text-secondary text-085 m-0 d-flex flex-column gap-3 mb-4">
                <li className="d-flex align-items-start gap-2">
                  <span className="text-danger-custom fw-bold me-1">-50 PTS</span>
                  <span>Redeem for 1 standard MSRTC intra-city travel pass.</span>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <span className="text-danger-custom fw-bold me-1">Varied</span>
                  <span>Use points for partial payment on private operator fleets.</span>
                </li>
              </ul>
              <Button as={Link} to="/track" variant="light" className="w-100 mt-auto pt-3 pb-2 font-poppins text-080 fw-bold text-secondary rounded-3 d-flex align-items-center justify-content-center gap-2">
                <img src={track} alt="Start Tracking" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                Start Tracking to Earn &rarr;
              </Button>
            </Card>
          </Col>

          {/* BOTTOM SECTION: Transaction History */}
          <Col xs={12}>
            <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5 mt-2">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-2">
                  <img src={clock} alt="History" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                  <h5 className="font-poppins fw-bold text-dark m-0">Recent Transactions</h5>
                </div>
                <Button variant="link" className="text-secondary text-decoration-none font-poppins text-080 fw-bold p-0">
                  View All &rarr;
                </Button>
              </div>
              
              <div className="d-flex flex-column gap-3">
                
                {loading ? (
                  <div className="text-center py-4"><Spinner animation="border" variant="danger" /></div>
                ) : wallet.transactions.length === 0 ? (
                  <div className="text-center font-inter text-secondary py-4">No recent transactions found.</div>
                ) : (
                  wallet.transactions.map((tx) => (
                    <div key={tx._id} className="transaction-item p-3 border border-light rounded-3 d-flex justify-content-between align-items-center transition-all bg-white">
                      <div className="d-flex align-items-center gap-3">
                        <div 
                          className={`transaction-icon bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center ${tx.type === 'credit' ? 'bg-success' : 'bg-danger'}`} 
                          style={{ width: '48px', height: '48px' }}
                        >
                          <img src={getTransactionIcon(tx.title, tx.type)} alt="Icon" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                        </div>
                        <div>
                          <div className="font-poppins fw-bold text-dark text-090 mb-1">{tx.title}</div>
                          <div className="font-inter text-secondary text-075">
                            {new Date(tx.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} • {tx.description}
                          </div>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className={`font-poppins fw-bolder fs-5 ${tx.type === 'credit' ? 'text-success-custom' : 'text-danger-custom'}`}>
                          {tx.type === 'credit' ? '+' : '-'}{tx.points}
                        </div>
                        <div className="font-inter text-secondary text-070 fw-bold">PTS</div>
                      </div>
                    </div>
                  ))
                )}
                
              </div>
            </Card>
          </Col>

        </Row>
      </div>

      {/* Payment Gateway Modal */}
      <Modal show={showPayment} onHide={() => setShowPayment(false)} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="font-poppins fw-bolder">Buy Transit Points</Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <Form onSubmit={handleAddFunds}>
            <div className="bg-light p-3 rounded-3 mb-4 text-center border">
              <span className="font-inter text-secondary text-085 d-block mb-1">Exchange Rate</span>
              <strong className="font-poppins text-dark fs-5">₹1 = 1 PTS</strong>
            </div>

            <Form.Group className="mb-4">
              <Form.Label className="font-poppins text-085 fw-bold text-secondary">AMOUNT TO PURCHASE</Form.Label>
              <Form.Select 
                value={paymentAmount} 
                onChange={(e) => setPaymentAmount(e.target.value)}
                className="py-2 bg-light border-0 font-inter fw-bold"
              >
                <option value={50}>50 PTS (₹50)</option>
                <option value={100}>100 PTS (₹100)</option>
                <option value={500}>500 PTS (₹500)</option>
                <option value={1000}>1000 PTS (₹1000)</option>
              </Form.Select>
            </Form.Group>

            <hr className="text-muted opacity-25 mb-4" />

            <h6 className="font-poppins fw-bold mb-3">Simulated Payment Details</h6>
            
            <Form.Group className="mb-3">
              <Form.Control type="text" placeholder="Card Number (Mock)" defaultValue="4242 4242 4242 4242" className="py-2 bg-light border-0" required />
            </Form.Group>
            
            <Row className="g-3 mb-4">
              <Col xs={6}>
                <Form.Control type="text" placeholder="MM/YY" defaultValue="12/28" className="py-2 bg-light border-0" required />
              </Col>
              <Col xs={6}>
                <Form.Control type="text" placeholder="CVC" defaultValue="123" className="py-2 bg-light border-0" required />
              </Col>
            </Row>

            <Button 
              type="submit" 
              variant="dark" 
              className="w-100 py-3 font-poppins fw-bold rounded-pill"
              disabled={isAddingFunds}
            >
              {isAddingFunds ? <Spinner size="sm" /> : `Pay ₹${paymentAmount} Securely`}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

    </Container>
  );
};

export default TransitWallet;