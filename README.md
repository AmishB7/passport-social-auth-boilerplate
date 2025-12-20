# **passport-social-auth-boilerplate**

A production-ready Node.js authentication boilerplate with Google, Facebook & Line OAuth login, JWT token generation, Sequelize ORM, MySQL, Passport.js, and clean controller–service architecture. Perfect starter kit for modern web and mobile apps.

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)](https://nodejs.org/) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This repository includes:

- ✅ **Multi-provider OAuth** (Google, Facebook, LINE)
- ✅ **Passport.js** strategies integration
- ✅ **JWT-based** session handling
- ✅ **Sequelize** models & migrations for User management
- ✅ **Unified Callback** handling & Frontend redirection
- ✅ **Secure Environment** Variable configuration
- ✅ **Clean Express** controller-based architecture

---

## 🚀 **Features**

### 🔑 **Multi-Platform Login**
- Standardized authentication flow for Google, Facebook, and LINE.
- Automatic User creation/finding in MySQL using Sequelize.

### 🛡️ **Secure Token Management**
- Stateless authentication using JSON Web Tokens (JWT).
- Securely passes tokens to the frontend via URL parameters upon successful login.

### 🏗️ **Scalable Architecture**
- Strategy-based configuration for easy addition of new providers (Apple, GitHub, etc.).
- Versioned API routing (`/v1/`).

```text

## 📦 **Project Structure**

/passport-social-auth-boilerplate
│
├── server/
│   ├── config/             # Passport strategies & DB config
│   ├── controllers/v1/     # Logic for auth & redirection
│   │   ├── auth/           # Provider-specific logic
│   │   └── user/           # User profile logic (v1/user)
│   ├── migrations/         # Sequelize migration files
│   ├── models/             # Sequelize User models
│   ├── routes/v1/          # OAuth & Callback routes
│   ├── services/           # DB lookup & logic services
│   └── utils/              # Helper functions
│   └── app.js              # Express entry point
|
├── .sequelizerc
├── .gitignore
├── .env
└── package.json

```
⚙️ Setup Instructions

1. Clone the repo
Bash
```text
git clone https://github.com/AmishB7/passport-social-auth-boilerplate.git
cd passport-social-auth-boilerplate
```
2. Install dependencies
Bash
```text
npm install
```
3. Create a .env file
```text

# Database Config
DB_USER=your_db_user
DB_PASS=your_db_pass
DB_NAME=oauth_boilerplate
DB_HOST=localhost

# App Config
PORT=3000
SECRET=YOUR_JWT_SECRET
WEB_URL=http://localhost:8080

# Google OAuth
GOOGLE_CLIENT_ID=your_google_id
GOOGLE_CLIENT_SECRET=your_google_secret

# Facebook OAuth
FACEBOOK_APP_ID=your_fb_id
FACEBOOK_APP_SECRET=your_fb_secret

# LINE OAuth
LINE_CHANNEL_ID=your_line_id
LINE_CHANNEL_SECRET=your_line_secret
```
4. Run Sequelize commands
Bash
```text
npx sequelize-cli db:create
npx sequelize-cli db:migrate
```
5. Start the server
Bash
```text
npm start
```
🔄 OAuth Authentication Flow
```text
Step 1: User Initiates Login
The frontend directs the user to the backend endpoint:

GET /api/v1/auth/google

GET /api/v1/auth/facebook

GET /api/v1/auth/line

Step 2: Strategy & Callback
The user authenticates with the provider (Google/FB/LINE).

The provider redirects back to the CALLBACK_URL.

Passport strategy finds existing user or creates a new one in MySQL.

Step 3: JWT Redirection
Backend generates a JWT and redirects the user back to the frontend: WEB_URL/auth/token?status=success&token=EYJ...

Step 4: Accessing Protected Routes
To verify the token or get user details, the frontend must send the token in the Authorization header:

Request Example:

Bash

curl -X GET http://localhost:3000/v1/user \
     -H "Authorization: Bearer YOUR_JWT_TOKEN"
Successful Response (200 OK):

JSON

{
  "status": "success",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "googleId": "12323423434534",
    "googleName": "John Doe"
  }
}
```
🛠 Technologies Used
```text
Node.js & Express - Backend Framework

Passport.js - Authentication Middleware

Sequelize - Promise-based Node.js ORM

MySQL - Relational Database

JWT (jsonwebtoken) - Secure token-based authentication

Dotenv - Environment management
```

📝 Example Controller
The boilerplate uses a clean controller pattern to handle successful logins:

JavaScript
```text

const jwt = require('jsonwebtoken');

module.exports = async (req, res) => {
  const redirectUrl = `${process.env.WEB_URL}/auth/token`;

  if (!req.user) {
    return res.redirect(`${redirectUrl}?status=failure`);
  }

  const accessToken = jwt.sign(req.user, process.env.SECRET, { expiresIn: '2d' });
  return res.redirect(`${redirectUrl}?status=success&token=${accessToken}`);
};
```

📄 License
MIT License © 2025
