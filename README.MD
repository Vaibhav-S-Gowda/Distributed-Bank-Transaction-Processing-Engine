# Backend Ledger - Bank Transaction System

A real-world backend banking and ledger system built with **Node.js**, **Express.js**, and **MongoDB**. Designed to simulate how modern banking APIs handle user authentication, account management, credit/debit transactions, and immutable ledger entries with strong data consistency.

## Key Features
- **Authentication & Security:** User registration and login with regex email validation, bcrypt password hashing, JWT authentication, and cookie-based sessions via `cookie-parser`.
- **Automated Email Notifications:** Integrated **Nodemailer** service to send registration and account-related emails.
- **Account Management:** RESTful APIs and controllers for creating and managing user bank accounts protected by custom auth middleware.
- **Transaction Engine:** End-to-end credit and debit transaction processing with **idempotency validation** to prevent duplicate transactions.
- **Ledger Architecture:** Dedicated Ledger model to track every balance movement and maintain consistency across accounts.
- **API Testing:** Fully testable endpoints verified with Postman.

## Tech Stack
- **Runtime & Framework:** Node.js, Express.js
- **Database:** MongoDB Atlas (Mongoose)
- **Authentication:** JSON Web Tokens (JWT), bcrypt, cookie-parser
- **Email Service:** Nodemailer
- **Environment & Tooling:** dotenv, nodemon, Postman
