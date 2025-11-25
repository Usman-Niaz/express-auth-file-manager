📌 User Authentication, Token Management & Secure File Upload API (Express + JWT + Cloudinary)
📖 Project Overview

This project is a Node.js + Express API that provides secure user authentication, token management, and file upload with access control.
It uses JWT Access & Refresh Tokens, HTTP-only signed cookies, Multer, and Cloudinary to ensure only authorized users can upload, view, and delete their own files.

This project is focused on teaching students how to build real-world secure backend functionality, including:

User registration & login

Token-based authentication

Cookie-based refresh token handling

Secure protected routes

File upload to Cloudinary

User-specific file access and deletion

Error handling and validation

🚀 Features
🔐 User Authentication

User Registration (POST /register)

User Login (POST /login)

Password hashing using bcrypt

Tokens generated using JWT

🔑 Token Management

Access Token (short-lived, sent to client)

Refresh Token (long-lived, stored in DB + HTTP-only cookie)

Route to generate new access tokens using refresh token (POST /refresh)

Signed cookies using cookie-parser

📤 File Upload & Cloudinary Integration

Protected file upload route (POST /upload)

File storage using Cloudinary

Multer used for file handling

File data stored in DB including:

secure_url

public_id

user (owner of file)

📁 File Retrieval & Deletion

GET /files → Get all files uploaded by logged-in user

DELETE /files/:publicId → Delete a specific file (only if user owns it)

🧹 User Logout

POST /logout

Removes refresh token from DB

Clears HTTP-only cookie

🛡 Security

JWT Token validation middleware

Signed cookies for refresh tokens

Users can only access/delete their own files

Custom error handling for clean error responses

🛠 Tech Stack

Node.js

Express.js

MongoDB / Mongoose

Multer

Cloudinary SDK

bcrypt

JWT (jsonwebtoken)

cookie-parser

dotenv

📦 Installation
1️⃣ Install Dependencies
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

🧪 API Usage Guide
👤 1. Register User

POST /register

Body
{
  "name": "John",
  "email": "john@example.com",
  "password": "password123"
}

🔐 2. Login User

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


Refresh token is stored automatically in an HTTP-only signed cookie.

🔄 3. Refresh Access Token

POST /refresh

Uses signed cookie to issue a new Access Token.

📤 4. Upload File

POST /upload

Headers:

Authorization: Bearer <access_token>


Form-data:

file: <select image>


Response:

{
  "secure_url": "",
  "public_id": ""
}

📁 5. Get All User Files

GET /files

Headers:

Authorization: Bearer <access_token>

❌ 6. Delete File

DELETE /files/:publicId

Headers:

Authorization: Bearer <access_token>

🚪 7. Logout User

POST /logout

Clears refresh token cookie

Removes token from DB

🧰 Error Handling

Custom error classes:

BadRequest

Unauthenticated

NotFound

All errors return clean JSON responses

Invalid or expired tokens are properly handled

🎯 Expected Outcome

✔ Users can register & login
✔ Secure JWT access token + refresh token workflow
✔ Refresh tokens stored as signed cookies
✔ Authenticated users can upload files
✔ Users only access their own files
✔ Users can delete only their own Cloudinary images
✔ Unauthorized access is blocked
✔ Full security + error handling

👨‍💻 Author

Usman Niaz