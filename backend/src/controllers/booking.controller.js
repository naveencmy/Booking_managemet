// src/controllers/booking.controller.js

const { createBooking } = require("../services/booking.service");

module.exports.addBooking = async (req, res) => {
    try {
        const booking = await createBooking(req.body);

        return res.status(201).json({
            message: "Booking created successfully",
            data: booking
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Failed" });
    }
};
