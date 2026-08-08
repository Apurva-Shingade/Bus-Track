import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useUser } from '../context/UserContext';

import edit from "../assets/Images/edit.svg";

const EditProfile = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem('userId');
  const { refreshUser } = useUser();

  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    email: '',
    mobileNumber: '',
    homeAddress: '',
    city: '',
    pincode: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const [profileImageFile, setProfileImageFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        
        const res = await axios.get(`http://localhost:5000/api/user/profile/${userId}`);
        if (res.data.success) {
          const user = res.data.data;
          setFormData({
            fullName: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
            dob: user.dob || '',
            email: user.email || '',
            mobileNumber: user.mobileNumber || '',
            homeAddress: user.homeAddress || '',
            city: user.city || '',
            pincode: user.pincode || ''
          });
          if (user.profileImage) {
            setPreviewImage(`http://localhost:5000${user.profileImage}`);
          }
        }
      } catch (error) {
        setStatus({ type: 'danger', message: 'Failed to fetch profile details.' });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImageFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setProfileImageFile(null);
    setPreviewImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    setSaving(true);

    const submitData = new FormData();
    Object.keys(formData).forEach(key => {
      submitData.append(key, formData[key]);
    });
    
    if (profileImageFile) {
      submitData.append('profileImage', profileImageFile);
    } else if (previewImage === null) {
      submitData.append('removeImage', 'true');
    }

    try {
      const res = await axios.put(`http://localhost:5000/api/user/profile/${userId}`, submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (res.data.success) {
        setStatus({ type: 'success', message: res.data.message });
        await refreshUser();
        setTimeout(() => navigate('/account'), 1500);
      }
    } catch (error) {
      setStatus({ 
        type: 'danger', 
        message: error.response?.data?.message || 'Failed to update profile.' 
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container fluid className="bg-offwhite py-4 px-4 px-lg-5 min-vh-100 d-flex justify-content-center" style={{ backgroundColor: '#e5e6e5' }}>
      <div className="w-100 max-w-900 mt-3">
        
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <Link to="/account" className="text-secondary text-decoration-none font-poppins text-085 fw-bold mb-2 d-inline-block">
              &larr; Back to Dashboard
            </Link>
            <h3 className="font-poppins fw-bolder text-dark mb-1">Edit Profile</h3>
            <p className="font-inter text-secondary text-085 m-0">Update your personal information and settings</p>
          </div>
        </div>

        <Card className="border-0 shadow-sm rounded-4 p-4 p-lg-5 bg-white">
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="danger" />
              <p className="font-inter mt-3 text-secondary">Loading profile...</p>
            </div>
          ) : (
            <Form onSubmit={handleSubmit}>
              
              {status.message && (
                <Alert variant={status.type} className="font-poppins text-085 rounded-3 mb-4">
                  {status.message}
                </Alert>
              )}

              {/* Profile Picture Upload Section */}
              <div className="d-flex flex-column flex-md-row align-items-center gap-4 mb-5 pb-4 border-bottom">
                <div className="position-relative">
                  <div className="avatar-upload-circle font-poppins fw-bolder fs-1 bg-danger text-white rounded-circle d-flex align-items-center justify-content-center overflow-hidden" style={{ width: '80px', height: '80px' }}>
                    {previewImage ? (
                      <img src={previewImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      formData.fullName ? formData.fullName.charAt(0).toUpperCase() : 'U'
                    )}
                  </div>
                  <div className="avatar-edit-badge shadow-sm" onClick={() => fileInputRef.current?.click()} style={{ cursor: 'pointer' }}>
                    <img src={edit} alt="Edit Profile" className="feature-image" />
                  </div>
                </div>
                <div className="text-center text-md-start">
                  <h6 className="font-poppins fw-bold text-dark mb-1">Profile Picture</h6>
                  <p className="font-inter text-secondary text-075 mb-3">PNG, JPEG under 5MB</p>
                  <div className="d-flex gap-2 justify-content-center justify-content-md-start">
                    <input 
                      type="file" 
                      accept="image/png, image/jpeg" 
                      ref={fileInputRef} 
                      style={{ display: 'none' }} 
                      onChange={handleImageChange} 
                    />
                    <Button variant="outline-dark" size="sm" className="font-poppins fw-bold text-075 px-3" onClick={() => fileInputRef.current?.click()}>
                      Upload New
                    </Button>
                    <Button variant="outline-danger" size="sm" className="font-poppins fw-bold text-075 px-3 border-0" onClick={handleRemoveImage}>
                      Remove
                    </Button>
                  </div>
                </div>
              </div>

              {/* Personal Details */}
              <h5 className="font-poppins fw-bold text-dark mb-4">Personal Details</h5>
              <Row className="g-4 mb-4">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">FULL NAME</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="fullName" 
                      value={formData.fullName} 
                      onChange={handleChange} 
                      required 
                      className="form-control-custom font-inter fw-bold text-dark py-2" 
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">DATE OF BIRTH</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="dob" 
                      placeholder="DD/MM/YYYY" 
                      value={formData.dob} 
                      onChange={handleChange} 
                      className="form-control-custom font-inter fw-bold text-dark py-2" 
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">EMAIL ADDRESS</Form.Label>
                    <Form.Control 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      required 
                      className="form-control-custom font-inter fw-bold text-dark py-2" 
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">MOBILE NUMBER</Form.Label>
                    <div className="d-flex mobile-input-wrapper border rounded-3 overflow-hidden">
                      <div className="d-flex align-items-center justify-content-center px-3 bg-light border-end font-inter text-dark fw-bold">
                        +91
                      </div>
                      <Form.Control 
                        type="tel" 
                        name="mobileNumber" 
                        value={formData.mobileNumber} 
                        onChange={handleChange} 
                        required 
                        className="border-0 shadow-none py-2 px-3 mobile-input font-inter fw-bold text-dark w-100" 
                      />
                    </div>
                  </Form.Group>
                </Col>
              </Row>

              {/* Address Details */}
              <h5 className="font-poppins fw-bold text-dark mb-4 mt-5">Address Information</h5>
              <Form.Group className="mb-4">
                <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">HOME ADDRESS</Form.Label>
                <Form.Control 
                  type="text" 
                  name="homeAddress" 
                  value={formData.homeAddress} 
                  onChange={handleChange} 
                  className="form-control-custom font-inter fw-bold text-dark py-2" 
                />
              </Form.Group>

              <Row className="g-4 mb-5">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">CITY</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleChange} 
                      className="form-control-custom font-inter fw-bold text-dark py-2" 
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label className="font-poppins text-075 fw-bold mb-2 text-secondary">PINCODE</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="pincode" 
                      value={formData.pincode} 
                      onChange={handleChange} 
                      className="form-control-custom font-inter fw-bold text-dark py-2" 
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* Action Buttons */}
              <div className="d-flex justify-content-end gap-3 pt-4 border-top">
                <Button as={Link} to="/account" variant="light" className="font-poppins fw-bold px-4 py-2 text-secondary rounded-3">
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={saving} 
                  className="btn-custom-red border-0 font-poppins fw-bold px-5 py-2 shadow-sm text-white rounded-3"
                >
                  {saving ? <Spinner animation="border" size="sm" /> : 'Save Changes'}
                </Button>
              </div>

            </Form>
          )}
        </Card>

      </div>
    </Container>
  );
};

export default EditProfile;