// src/routes/booking.routes.js

const express = require("express");
const router = express.Router();

const validateBooking = require("../middleware/validateBookingMiddleware");
const { addBooking } = require("../controllers/booking.controller");

// Order is important: middleware FIRST → controller
router.post("/booking_slot", validateBooking, addBooking);

module.exports = router;
