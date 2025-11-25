User Authentication, Token Management & Secure File Upload API
(Express.js + JWT + Cloudinary)
Project Overview

This project is a Node.js + Express backend API that provides secure:

User Authentication

Token Management (Access + Refresh Tokens)

Secure File Upload

File Ownership & Access Control

It is built for learning real-world backend concepts, including:

JWT-based auth

Signed HTTP-only cookies

Multer for file handling

Cloudinary storage

Protected routes

User-specific file CRUD

Error handling & middleware

Features
User Authentication

Register (POST /register)

Login (POST /login)

Password hashing with bcrypt

JWT access + refresh token generation

Token Management

Short-lived Access Token

Long-lived Refresh Token (stored in DB)

HTTP-only signed cookie for refresh tokens

Token regeneration route: POST /refresh

File Uploads (Cloudinary + Multer)

Protected upload route (POST /upload)

Upload any file/image to Cloudinary

Store file data in DB:

secure_url

public_id

owner (user)

File Retrieval & Deletion

GET /files → Fetch files of logged-in user

DELETE /files/:publicId → Delete only owner’s file

Logout

Refresh token removed from DB

HTTP-only cookie cleared

Security

JWT Auth Middleware

Signed cookies (cookie-parser)

Only owner can view or delete their files

Centralized custom error handling

Tech Stack

Node.js

Express.js

MongoDB / Mongoose

JWT (jsonwebtoken)

bcrypt

cookie-parser

Multer

Cloudinary SDK

dotenv

Installation
1️ Install Dependencies
npm install

2️⃣ Create .env File
PORT=5000
MONGODB_URI=your_mongodb_uri

JWT_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

COOKIE_SECRET=your_cookie_signing_secret

▶️ Running the Server
npm run dev

API Usage Guide
1. Register User

POST /register

Request Body
{
  "name": "John",
  "email": "john@example.com",
  "password": "password123"
}

2. Login User

POST /login

Body
{
  "email": "john@example.com",
  "password": "password123"
}

Response
{
  "accessToken": "xxxxxx"
}


Refresh token is automatically stored in a signed HTTP-only cookie.

🔄 3. Refresh Access Token

POST /refresh
Uses signed cookie → returns new access token.

4. Upload File

POST /upload

Headers
Authorization: Bearer <access_token>

Form-Data
file: <select file>

Response
{
  "secure_url": "",
  "public_id": ""
}

5. Get All User Files

GET /files

Authorization: Bearer <access_token>

6. Delete File

DELETE /files/:publicId

Authorization: Bearer <access_token>

7. Logout User

Clears token cookie

Removes refresh token from DB

Error Handling

Custom error classes:

BadRequest

Unauthenticated

NotFound

All errors return clean JSON responses with proper status codes.

Expected Outcome

✔ Fully secure JWT auth
✔ HTTP-only cookie refresh flow
✔ Protect routes
✔ Upload files to Cloudinary
✔ User-specific file access
✔ Secure deletion by owner
✔ Full error handling system
Author
Usman Niaz

👨‍💻 Author

Usman Niaz
