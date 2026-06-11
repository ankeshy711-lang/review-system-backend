# Product Review System - Backend

## Prerequisites
- Node.js (v14+)
- MySQL

## Setup Instructions
1. Navigate to this directory.
2. Run `npm install` to install dependencies.
3. Create a MySQL database using the provided `schema.sql` file.
4. Update the `.env` file with your MySQL credentials if different from the default.
5. Run `npm run dev` to start the server with nodemon, or `npm start` to run normally.

## API Documentation

### Base URL: `http://localhost:5000/api/reviews`

| Method | Endpoint | Description | Body |
|---|---|---|---|
| GET | `/` | Get all reviews | None |
| POST | `/` | Create new review | `product_id` (int), `user_id` (int), `username` (string), `rating` (1-5), `review_text` (string) |
| PUT | `/:id` | Update a review | `rating` (1-5), `review_text` (string) |
| DELETE | `/:id` | Delete a review | None |
| PATCH | `/:id/report` | Report a review | None |
