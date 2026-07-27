import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Local SVG image imports from assets/Images
import wallet from '../assets/Images/wallet.svg';
import points from '../assets/Images/points.svg';
import share from '../assets/Images/share.svg';
import track from '../assets/Images/track.svg';
import clock from '../assets/Images/clock.svg';
import crowd from '../assets/Images/crowd.svg';

import '../index.css';

const TransitWallet = () => {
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

        <Row className="g-4">
          {/* TOP SECTION: Balance Card */}
          <Col xs={12}>
            <Card className="bg-dark text-white rounded-4 border-0 shadow-sm overflow-hidden">
              <Card.Body className="p-4 p-lg-5 position-relative">
                {/* Background decorative image */}
                <div className="position-absolute top-0 end-0 opacity-10 pe-4 pt-4">
                  <img src={wallet} alt="Wallet Decorative" style={{ width: '80px', height: '80px', filter: 'brightness(0) invert(1)' }} />
                </div>
                
                <Row className="align-items-center">
                  <Col md={7} className="mb-4 mb-md-0">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <img src={wallet} alt="Wallet Icon" style={{ width: '20px', height: '20px', filter: 'brightness(0) invert(0.8)' }} />
                      <div className="font-poppins text-075 text-light opacity-75 ls-1">AVAILABLE BALANCE</div>
                    </div>
                    <div className="d-flex align-items-baseline gap-2 mb-2">
                      <span className="font-poppins fw-bolder text-white" style={{ fontSize: '3.5rem', lineHeight: '1' }}>240</span>
                      <span className="font-poppins text-warning-custom fw-bold fs-4">PTS</span>
                    </div>
                    <div className="font-inter text-success-custom fw-bold text-090 d-flex align-items-center gap-2">
                      <img src={points} alt="Passes" style={{ width: '18px', height: '18px' }} />
                      <span>Equivalent to 4 standard travel passes</span>
                    </div>
                  </Col>
                  
                  <Col md={5} className="text-md-end">
                    <div className="d-flex flex-column gap-3 align-items-md-end">
                      <Button className="btn-custom-red border-0 font-poppins fw-bold px-4 py-3 rounded-3 shadow-sm w-100 w-md-auto d-flex align-items-center justify-content-center gap-2">
                        <img src={points} alt="Redeem" style={{ width: '18px', height: '18px', filter: 'brightness(0) invert(1)' }} />
                        Redeem for Pass
                      </Button>
                      <Button variant="outline-light" className="font-poppins fw-bold px-4 py-2 rounded-3 w-100 w-md-auto">
                        + Add Funds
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
                <img src={track} alt="Earn Points" style={{ width: '22px', height: '22px' }} />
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
                <img src={wallet} alt="Using Wallet" style={{ width: '22px', height: '22px' }} />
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
                <img src={track} alt="Start Tracking" style={{ width: '16px', height: '16px' }} />
                Start Tracking to Earn &rarr;
              </Button>
            </Card>
          </Col>

          {/* BOTTOM SECTION: Transaction History */}
          <Col xs={12}>
            <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5 mt-2">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="d-flex align-items-center gap-2">
                  <img src={clock} alt="History" style={{ width: '22px', height: '22px' }} />
                  <h5 className="font-poppins fw-bold text-dark m-0">Recent Transactions</h5>
                </div>
                <Button variant="link" className="text-secondary text-decoration-none font-poppins text-080 fw-bold p-0">
                  View All &rarr;
                </Button>
              </div>
              
              <div className="d-flex flex-column gap-3">
                
                {/* Transaction Item 1 */}
                <div className="transaction-item p-3 border border-light rounded-3 d-flex justify-content-between align-items-center transition-all bg-white">
                  <div className="d-flex align-items-center gap-3">
                    <div className="transaction-icon bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <img src={track} alt="GPS Rebate" style={{ width: '20px', height: '20px' }} />
                    </div>
                    <div>
                      <div className="font-poppins fw-bold text-dark text-090 mb-1">Crowdsourcing GPS Rebate</div>
                      <div className="font-inter text-secondary text-075">23 June, 2026 • Live Tracking (PVT-PUN-BOM-88)</div>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="font-poppins fw-bolder text-success-custom fs-5">+20</div>
                    <div className="font-inter text-secondary text-070 fw-bold">PTS</div>
                  </div>
                </div>

                {/* Transaction Item 2 */}
                <div className="transaction-item p-3 border border-light rounded-3 d-flex justify-content-between align-items-center transition-all bg-white">
                  <div className="d-flex align-items-center gap-3">
                    <div className="transaction-icon bg-danger bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <img src={share} alt="Ticket Redemption" style={{ width: '20px', height: '20px' }} />
                    </div>
                    <div>
                      <div className="font-poppins fw-bold text-dark text-090 mb-1">Private Bus Ticket Redemption</div>
                      <div className="font-inter text-secondary text-075">20 June, 2026 • Neeta Travels (Pune to Mumbai)</div>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="font-poppins fw-bolder text-danger-custom fs-5">-50</div>
                    <div className="font-inter text-secondary text-070 fw-bold">PTS</div>
                  </div>
                </div>

                {/* Transaction Item 3 */}
                <div className="transaction-item p-3 border border-light rounded-3 d-flex justify-content-between align-items-center transition-all bg-white">
                  <div className="d-flex align-items-center gap-3">
                    <div className="transaction-icon bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <img src={crowd} alt="Crowd Reporting" style={{ width: '20px', height: '20px' }} />
                    </div>
                    <div>
                      <div className="font-poppins fw-bold text-dark text-090 mb-1">Crowd Level Reporting Bonus</div>
                      <div className="font-inter text-secondary text-075">18 June, 2026 • Route 43 (Swargate)</div>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="font-poppins fw-bolder text-success-custom fs-5">+5</div>
                    <div className="font-inter text-secondary text-070 fw-bold">PTS</div>
                  </div>
                </div>
                
              </div>
            </Card>
          </Col>

        </Row>
      </div>
    </Container>
  );
};

export default TransitWallet;