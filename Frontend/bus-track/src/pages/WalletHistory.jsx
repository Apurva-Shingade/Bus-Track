import React, { useState, useEffect } from 'react';
import { Container, Card, Spinner, Alert, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../index.css';

const WalletHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('All'); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const currentUserId = localStorage.getItem('userId') || 'demo-user-123';

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/wallet/${currentUserId}`);
        if (res.data && res.data.success) {
          setTransactions(res.data.data?.transactions || []);
        }
      } catch (err) {
        setError('Failed to load transaction history.');
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, [currentUserId]);

  const filteredTransactions = (transactions || []).filter(tx => 
    filter === 'All' ? true : tx.type === filter
  );

  return (
    <Container className="py-5 max-w-900 min-vh-100">
      <Link to="/account" className="text-secondary text-decoration-none font-poppins fw-bold mb-3 d-inline-block">
        &larr; Back to Dashboard
      </Link>
      <h3 className="font-poppins fw-bolder text-dark mb-4">Transaction Statement</h3>

      <div className="d-flex gap-2 mb-4">
        <Button variant={filter === 'All' ? 'dark' : 'outline-dark'} onClick={() => setFilter('All')} className="font-poppins rounded-pill px-4">All</Button>
        <Button variant={filter === 'credit' ? 'success' : 'outline-success'} onClick={() => setFilter('credit')} className="font-poppins rounded-pill px-4">Earned</Button>
        <Button variant={filter === 'debit' ? 'danger' : 'outline-danger'} onClick={() => setFilter('debit')} className="font-poppins rounded-pill px-4">Redeemed</Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center py-5"><Spinner animation="border" variant="danger" /></div>
          ) : filteredTransactions.length === 0 ? (
            <div className="text-center py-5 font-inter text-secondary">No transactions found for this filter.</div>
          ) : (
            <div className="list-group list-group-flush rounded-4">
              {filteredTransactions.map((tx) => (
                <div key={tx._id || Math.random()} className="list-group-item p-4 d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="font-poppins fw-bold mb-1">{tx.title || 'Transaction'}</h6>
                    <div className="font-inter text-secondary text-085 mb-2">{tx.description || ''}</div>
                    <small className="text-muted font-georgia">
                      {tx.date ? new Date(tx.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}
                    </small>
                  </div>
                  <div className="text-end">
                    <h5 className={`font-poppins fw-bolder mb-1 ${tx.type === 'credit' ? 'text-success-custom' : 'text-danger-custom'}`}>
                      {tx.type === 'credit' ? '+' : '-'}{tx.points || 0} PTS
                    </h5>
                    <Badge bg={tx.type === 'credit' ? 'success' : 'danger'} className="bg-opacity-75">
                      {tx.type === 'credit' ? 'Credit' : 'Debit'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default WalletHistory;