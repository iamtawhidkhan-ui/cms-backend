# Course Management System API

**Developer:** Mohammad Tawhidul Islam  
**Batch:** MERN Batch - 14  
**Email:** iamtawhidkhan@gmail.com  

---

A secure Node.js & Express REST API for managing online courses with MongoDB integration.


## 🚀 Features
- **JWT & Cookie Authentication**: Secure login flow using `jsonwebtoken` and `cookie-parser`.
- **User Profiles**: Logged-in users can view and update their personal details.
- **Full Course CRUD**: Create, Read, Update, and Delete courses.
- **Strict Authorization**: **All** course routes require authentication. 
- **Ownership Protection**: Users can only Update or Delete courses they created.

## 🛠️ Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Security**: JWT, BcryptJS, Cookie-based Auth

## 📡 API Endpoints

### Auth Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Login & receive cookie | No |
| GET | `/api/auth/me` | Get current user profile | Yes |
| PUT | `/api/auth/updatedetails` | Update user profile | Yes |

### Course Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| GET | `/api/courses` | View all courses | **Yes** |
| GET | `/api/courses/:id` | View single course | **Yes** |
| POST | `/api/courses` | Create a new course | **Yes** |
| PUT | `/api/courses/:id` | Update a course (Owner only) | **Yes** |
| DELETE | `/api/courses/:id` | Delete a course (Owner only) | **Yes** |

## ⚙️ Setup
1. `npm install`
2. Configure `.env` with `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRE`, and `JWT_COOKIE_EXPIRE`.
3. `npm run dev`