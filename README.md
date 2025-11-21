# Turf Booking Management – Backend (Express + PostgreSQL)

This backend provides APIs for managing turf booking operations.  
It follows a clean, scalable, production-ready architecture with proper routing, middleware validation, controllers, services, and PostgreSQL integration.

---

## 🚀 Tech Stack

- **Node.js**
- **Express.js**
- **PostgreSQL**
- **pg (node-postgres)**
- **dotenv**
- **CORS**
- **Modular folder architecture**

---

## 📁 Project Backend-Structure

backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── validateBookingMiddleware.js
│   ├── routes/
│   │   └── booking.routes.js
│   ├── controllers/
│   │   └── booking.controller.js
│   ├── services/
│   │   └── booking.service.js
│   ├── validators/
│   │   └── booking.validator.js   (optional)
│   ├── app.js
│   └── server.js
├── .env
├── package.json
└── README.md
# Booking_managemet
