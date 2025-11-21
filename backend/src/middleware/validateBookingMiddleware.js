// src/middleware/validateBookingMiddleware.js

module.exports = (req, res, next) => {
    const { date, username, phone, slottime, amount, status } = req.body;

    const errors = [];

    if (!date) errors.push("date is required");
    if (!username) errors.push("username is required");
    if (!phone) errors.push("phone is required");
    if (!slottime) errors.push("slottime is required");
    if (!amount) errors.push("amount is required");
    if (!status) errors.push("status is required");

    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }
    next();
};
