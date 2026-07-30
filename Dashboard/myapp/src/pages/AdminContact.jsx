import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Spinner, Card, Badge } from 'react-bootstrap';
import '../index.css';

const AdminContact = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch messages on component mount
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/contact');
      const result = await response.json();
      
      if (result.success) {
        setMessages(result.data);
      } else {
        setError('Failed to load messages.');
      }
    } catch (err) {
      setError('Server connection failed.');
    } finally {
      setLoading(false);
    }
  };

  // Delete a message
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/contact/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();

      if (result.success) {
        // Remove the deleted message from the UI state
        setMessages(messages.filter((msg) => msg._id !== id));
      } else {
        alert('Failed to delete message.');
      }
    } catch (err) {
      alert('Error deleting message.');
    }
  };

  // Format date to a readable string
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Container fluid className="p-4 p-md-5" style={{ backgroundColor: '#e8e5e5', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="font-poppins fw-bold text-dark mb-1">User Messages</h2>
          <p className="font-inter text-secondary text-090 mb-0">Manage and review incoming contact requests.</p>
        </div>
        <Button variant="outline-dark" onClick={fetchMessages} className="font-poppins text-085 fw-bold shadow-sm rounded-3">
          ↻ Refresh
        </Button>
      </div>

      <Card className="border-0 shadow-sm rounded-4">
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center p-5">
              <Spinner animation="border" variant="danger" />
              <p className="font-inter mt-3 text-secondary">Loading messages...</p>
            </div>
          ) : error ? (
            <div className="text-center p-5 text-danger font-inter fw-bold">
              {error}
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center p-5 font-inter text-secondary">
              No messages found.
            </div>
          ) : (
            <div className="table-responsive">
              <Table hover className="m-0 font-inter align-middle" style={{ fontSize: '0.9rem' }}>
                <thead className="bg-light">
                  <tr>
                    <th className="font-poppins text-secondary fw-semibold py-3 px-4 border-0">DATE</th>
                    <th className="font-poppins text-secondary fw-semibold py-3 px-4 border-0">NAME / EMAIL</th>
                    <th className="font-poppins text-secondary fw-semibold py-3 px-4 border-0">SUBJECT</th>
                    <th className="font-poppins text-secondary fw-semibold py-3 px-4 border-0 w-25">MESSAGE</th>
                    <th className="font-poppins text-secondary fw-semibold py-3 px-4 border-0 text-end">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg) => (
                    <tr key={msg._id}>
                      <td className="px-4 text-secondary text-085">{formatDate(msg.createdAt)}</td>
                      <td className="px-4">
                        <div className="fw-bold text-dark">{msg.name}</div>
                        <div className="text-secondary text-080">{msg.email}</div>
                      </td>
                      <td className="px-4">
                        <Badge bg="danger" bg-opacity-10 className=" border border-danger border-opacity-25 rounded-pill px-3 py-2 fw-normal">
                          {msg.subject}
                        </Badge>
                      </td>
                      <td className="px-4">
                        <div style={{ maxHeight: '60px', overflowY: 'auto' }} className="text-secondary">
                          {msg.message}
                        </div>
                      </td>
                      <td className="px-4 text-end">
                        <Button 
                          variant="outline-danger" 
                          size="sm" 
                          onClick={() => handleDelete(msg._id)}
                          className="font-poppins text-080 fw-bold rounded-3"
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminContact;