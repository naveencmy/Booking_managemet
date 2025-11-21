// src/services/booking.service.js

const pool = require("../config/db");

module.exports.createBooking = async (payload) => {
    const query = `
        INSERT INTO booking (date, username, phone, slottime, amount, status)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *;
    `;

    const values = [
        payload.date,
        payload.username,
        payload.phone,
        payload.slottime,
        payload.amount,
        payload.status
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
};
