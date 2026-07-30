const express = require('express');
const router = express.Router();
const { submitContactForm, getContacts, deleteContact } = require('../Controller/contactController');

router.post('/', submitContactForm);
router.get('/', getContacts);
router.delete('/:id', deleteContact);

module.exports = router;