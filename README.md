# Course Management System API

This is a Backend API built with Express.js and MongoDB for managing a course platform.

## Features
- **User Authentication**: Secure registration and login using JWT and Cookies.
- **Profile Management**: Logged-in users can view and update their profile details.
- **Course CRUD**: Authenticated users can Create, Read, Update, and Delete courses.
- **Data Security**: Middleware protection ensures users can only modify courses they own.

## Tech Stack
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose**
- **JWT** (JSON Web Tokens)
- **Cookie-Parser**

## Setup Instructions
1. Clone the repository.
2. Run `npm install`.
3. Create a `.env` file with your `MONGO_URI` and `JWT_SECRET`.
4. Run `npm run dev` to start the server.