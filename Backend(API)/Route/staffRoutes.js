const express = require("express");
const router = express.Router();

const { addStaff, login } = require("../Controller/staffController");

// Add Staff
router.post("/add", addStaff);

// Staff Login
router.post("/login", login);

module.exports = router;