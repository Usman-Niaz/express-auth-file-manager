# User Authentication, Token Management & Secure File Upload API
### Express.js + JWT + Cloudinary

## Project Overview
This project is a Node.js + Express backend API that provides secure:

- User Authentication  
- Token Management (Access + Refresh Tokens)  
- Secure File Upload  
- File Ownership & Access Control  

It demonstrates real-world backend concepts including:

- JWT-based authentication  
- Signed HTTP-only cookies  
- Multer for file handling  
- Cloudinary integration  
- Protected routes  
- User-specific file CRUD  
- Centralized error handling and middleware  

---

## Features

### 1. User Authentication
- Register (POST `/register`)
- Login (POST `/login`)
- Password hashing using bcrypt
- Generates Access Token + Refresh Token

### 2. Token Management
- Short-lived Access Token
- Long-lived Refresh Token (stored in database)
- Refresh Token sent as signed HTTP-only cookie
- Token regeneration route: POST `/refresh`

### 3. File Upload (Cloudinary + Multer)
- Protected file upload (POST `/upload`)
- Upload to Cloudinary
- Store file details in DB:
  - secure_url  
  - public_id  
  - user (owner)

### 4. File Retrieval & Deletion
- GET `/files` → Fetch files of logged-in user  
- DELETE `/files/:publicId` → Delete only owner’s file  

### 5. Logout
- Clears refresh token cookie  
- Removes refresh token from database  

### 6. Security Features
- JWT Authentication Middleware  
- Signed cookies using cookie-parser  
- Only owners can view or delete their files  
- Centralized error handling system  

---

## Tech Stack
- Node.js  
- Express.js  
- MongoDB / Mongoose  
- JWT (jsonwebtoken)  
- bcrypt  
- cookie-parser  
- Multer  
- Cloudinary SDK  
- dotenv  

---

## Installation

### 1. Install Dependencies
```bash
npm install
2. Create .env File
ini
Copy code
PORT=5000
MONGODB_URI=your_mongodb_uri

JWT_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

COOKIE_SECRET=your_cookie_signing_secret
Running the Server
bash
Copy code
npm run dev
API Usage Guide
1. Register User
POST /register

Request Body

json
Copy code
{
  "name": "John",
  "email": "john@example.com",
  "password": "password123"
}
2. Login User
POST /login

Request Body

json
Copy code
{
  "email": "john@example.com",
  "password": "password123"
}
Response

json
Copy code
{
  "accessToken": "xxxxxx"
}
Refresh Token is stored automatically in a signed HTTP-only cookie.

3. Refresh Access Token
POST /refresh
Returns a new access token.

4. Upload File
POST /upload

Headers

makefile
Copy code
Authorization: Bearer <access_token>
Form-data

javascript
Copy code
file: <choose file>
Response

json
Copy code
{
  "secure_url": "",
  "public_id": ""
}
5. Get All User Files
GET /files

Headers

makefile
Copy code
Authorization: Bearer <access_token>
6. Delete File
DELETE /files/:publicId

Headers

makefile
Copy code
Authorization: Bearer <access_token>
7. Logout
Clears refresh token cookie

Removes refresh token from DB

Error Handling
Custom error classes used in the project:

BadRequest

Unauthenticated

NotFound

Errors return clean JSON responses with correct status codes.

Expected Outcome
Secure JWT authentication

Access + Refresh Token workflow

Protected routes

Cloudinary uploads

User-specific file access

Secure deletion

Centralized error handler

#Author
##Usman Niaz
