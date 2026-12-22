# Frigga – Event Booking Platform

A full-stack MERN Event Booking Application that allows users to discover events, book tickets, manage reservations, and cancel tickets. It also provides administrative functionality for managing events and monitoring bookings.

- **Developed by:** Vansh Mehta
- **Live Demo Link:** https://event-booking-system-one-beryl.vercel.app/

---

## 1. Project Overview

Frigga is a web-based event booking platform developed using the MERN stack (MongoDB, Express.js, React.js and Node.js).

The application provides two types of users:

- **Regular Users:** Can browse events, view event details, book tickets, access their bookings and cancel tickets.
- **Administrators:** Can create, update and delete events, access booking information and manage event bookings.

The objective of this project is to provide a simple and responsive platform for event discovery and ticket management.

## 2. Features

### User Features
- User registration and login.
- JWT-based authentication.
- Browse available events.
- Search and filter events.
- Filter events by category and location.
- Sort events by date and ticket price.
- View individual event details.
- Book event tickets.
- View personal bookings.
- Cancel individual tickets or entire bookings.
- Automatic seat availability updates after booking and cancellation.

### Admin Features
- Admin-only protected routes.
- Admin dashboard.
- Create new events.
- Update existing events.
- Delete events.
- View and manage event bookings.
- Access booking details.

### Additional Features
- Responsive user interface.
- Form validation and error handling.
- Role-based access control.
- Password hashing using bcrypt.
- JWT-based authorization.
- RESTful API architecture.

## 3. Technology Stack

| Layer             | Technologies                      |
| ----------------- | --------------------------------- |
| Frontend          | React.js, JavaScript, HTML5, CSS3 |
| Routing           | React Router                      |
| HTTP Requests     | Axios                             |
| Icons             | Lucide React                      |
| Backend           | Node.js, Express.js               |
| Database          | MongoDB, Mongoose                 |
| Authentication    | JSON Web Tokens (JWT)             |
| Password Security | bcryptjs                          |
| Development Tools | VS Code, Code0                    |

## 4. Project Structure

```text
frigga_task/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── pages.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 5. Application Architecture

The application follows a client-server architecture.

1. The React frontend provides the user interface and communicates with the backend using HTTP requests.
2. The Express.js backend exposes REST API endpoints.
3. Controllers handle application logic, authentication, event operations and booking operations.
4. Mongoose models define the database structure.
5. MongoDB stores user, event and booking information.
6. JWT middleware authenticates users and restricts access based on roles.

### Authentication Flow

- Users register using their name, email and password.
- Passwords are hashed using bcrypt before being stored.
- During login, credentials are verified.
- A JWT is generated and returned after successful authentication.
- Protected backend routes validate the token before processing requests.
- Role-based middleware restricts administrative operations.

### Booking Flow

- An authenticated user selects an event and ticket quantity.
- The backend checks available seats.
- Seats are deducted when a booking is successfully created.
- The booking information is stored in MongoDB.
- When tickets are cancelled, the corresponding seats are restored.

## 6. Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB database (local MongoDB or MongoDB Atlas)
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd frigga_task
```

### Step 2: Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory.

Configure the following environment variables using the names expected by your backend configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

**Note:** Replace the MongoDB variable name with the exact name used in `server/config/db.js` if it differs.

Start the backend:

```bash
node server.js
```

The backend should run on:

```text
http://localhost:5000
```

### Step 3: Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Step 4: Running the Complete Application

Both servers must be running simultaneously:

| Application          | Address                      |
| -------------------- | ---------------------------- |
| React Frontend       | http://localhost:5173        |
| Express Backend      | http://localhost:5000        |
| Backend Health Check | http://localhost:5000/health |

## 7. API Routes

The backend exposes the following main API routes:

| Method | Endpoint               | Description                |
| ------ | ---------------------- | -------------------------- |
| POST   | `/auth/register`       | Register a user            |
| POST   | `/auth/login`          | Authenticate a user        |
| POST   | `/event/create`        | Create an event (Admin)    |
| GET    | `/event/find`          | Retrieve and filter events |
| GET    | `/event/find/:id`      | Retrieve event details     |
| PUT    | `/event/update/:id`    | Update an event (Admin)    |
| DELETE | `/event/delete/:id`    | Delete an event (Admin)    |
| POST   | `/booking/`            | Create a booking           |
| GET    | `/booking/my-bookings` | Retrieve personal bookings |
| DELETE | `/booking/:id`         | Cancel booking tickets     |

Additional administrative booking endpoints are available for retrieving and managing bookings.

## 8. Screenshots and Demo

Add screenshots of the actual working application here.

Recommended screenshots:

1. Homepage
2. Events listing page
3. Event details and ticket booking
4. User registration page
5. User login page
6. My bookings page
7. Admin dashboard
8. Event management page

### Live Demo

[Add deployed application URL here, if available.]

## 9. AI-Assisted Development – Code0

Code0 was used as an AI-assisted development tool through the VS Code extension during the development of this project.

### Development Activities

Document the actual Code0 activities performed during development:

**Activity 1 – Frontend Project Structure**

Used Code0 to inspect the existing frontend project and assist with the React application structure, routing and shared layout.

**Activity 2 – Frontend UI Development**

Used Code0 to assist with the development of the application interface, reusable components and responsive page layouts.

**Activity 3 – Authentication Integration**

Document the actual Code0 contribution to the login and registration implementation, including the connection to the backend authentication endpoints.

**Activity 4 – API Integration**

Document the actual Code0 contribution to connecting frontend pages with backend event and booking APIs.

**Activity 5 – Frontend Styling and Debugging**

Used Code0 to assist with frontend styling improvements, layout corrections and debugging configuration or rendering issues.

### Verification and Independent Understanding

AI-generated code was reviewed and tested during development.

The application was checked for:
- Correct frontend and backend communication.
- Authentication and protected route behaviour.
- Event creation, retrieval, updating and deletion.
- Ticket booking and cancellation.
- Seat availability updates.
- Responsive frontend behaviour.

The development process involved reviewing generated code, identifying issues, correcting implementation problems and testing the resulting functionality.

## 10. Future Improvements

- Online payment gateway integration.
- Email booking confirmations.
- QR-code-based event tickets.
- Event recommendations.
- Advanced analytics for administrators.
- Deployment with production database configuration.

## 11. Author

**Vansh Mehta**

Computer Engineering Student
GitHub: https://github.com/codevansh/event_booking_system
Email: vanshmehta0304@gmail.com

---

*Frigga – Event Discovery and Ticket Booking Platform.*
