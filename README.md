# Hospital Appointment and Patient Management System

A professional MERN stack hospital appointment and patient management system with role-based dashboards for patients, doctors and admins.

## Project Overview

The Hospital Appointment and Patient Management System is a full-stack healthcare management web application developed using the MERN stack.

This system allows patients to register, search doctors, book appointments, track appointment status, and view prescription records. Doctors can view appointments, update appointment status and add prescriptions after consultations. Admins can monitor the complete hospital system, manage patients, add doctors, view appointments and manage prescription records.

The project focuses on real-world hospital workflow, secure authentication, role-based access control, REST API development, MongoDB database integration and responsive frontend design.

## User Roles

### Patient

Patients can create their own account and use the system to manage healthcare appointments.

Main patient features:

* Register as a patient
* Login securely
* View available doctors
* Search doctors by name or specialization
* Book appointments
* View appointment status
* View prescription history

### Doctor

Doctors cannot register themselves. Doctor accounts are created by the admin.

Main doctor features:

* Login using admin-created credentials
* View assigned patient appointments
* Accept or reject appointments
* Mark appointments as completed
* Add prescriptions after completed appointments
* View prescription history

### Admin

Admin controls and monitors the hospital system.

Main admin features:

* Login securely
* View dashboard statistics
* Manage patients
* Add and manage doctors
* View all appointments
* View all prescriptions
* Monitor hospital system records

## Main Features

* Patient registration and login
* Doctor account creation by admin
* Role-based authentication
* JWT-based secure login
* Password encryption using bcrypt
* Doctor profile management
* Appointment booking system
* Appointment status management
* Prescription record management
* Admin dashboard statistics
* Search doctors by name or specialization
* Protected routes for patient, doctor, and admin
* REST API backend
* MongoDB database integration
* Responsive and professional React frontend

## Tech Stack

### Frontend

* React.js
* React Router
* Axios
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token
* bcryptjs
* dotenv
* cors

### Tools

* VS Code
* Postman
* MongoDB Atlas
* Git
* GitHub

## Folder Structure

```text
hospital-appointment-management-system
│
├── client
│   ├── src
│   │   ├── api
│   │   │   └── axios.js
│   │   │
│   │   ├── components
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── pages
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── PatientDashboard.jsx
│   │   │   ├── ViewDoctors.jsx
│   │   │   ├── BookAppointment.jsx
│   │   │   ├── MyAppointments.jsx
│   │   │   ├── Prescriptions.jsx
│   │   │   ├── DoctorDashboard.jsx
│   │   │   ├── DoctorAppointments.jsx
│   │   │   ├── AddPrescription.jsx
│   │   │   ├── DoctorPrescriptions.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── ManagePatients.jsx
│   │   │   ├── ManageDoctors.jsx
│   │   │   ├── AddDoctor.jsx
│   │   │   ├── ManageAppointments.jsx
│   │   │   └── ManagePrescriptions.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── .env.example
│
├── server
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── authController.js
│   │   ├── doctorController.js
│   │   ├── appointmentController.js
│   │   ├── prescriptionController.js
│   │   └── adminController.js
│   │
│   ├── middleware
│   │   └── authMiddleware.js
│   │
│   ├── models
│   │   ├── User.js
│   │   ├── Doctor.js
│   │   ├── Appointment.js
│   │   └── Prescription.js
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── prescriptionRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── screenshots
├── README.md
└── .gitignore
```

## API Endpoints

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Doctors

```text
GET    /api/doctors
GET    /api/doctors/:id
POST   /api/doctors
PUT    /api/doctors/:id
DELETE /api/doctors/:id
```

### Appointments

```text
POST /api/appointments
GET  /api/appointments/my
GET  /api/appointments/doctor
PUT  /api/appointments/:id/status
```

### Prescriptions

```text
POST /api/prescriptions
GET  /api/prescriptions/patient
GET  /api/prescriptions/doctor
```

### Admin

```text
GET    /api/admin/dashboard
GET    /api/admin/patients
GET    /api/admin/doctors
POST   /api/admin/doctors
GET    /api/admin/appointments
GET    /api/admin/prescriptions
DELETE /api/admin/users/:id
```

## Security Rules

This system follows role-based access control.

```text
Patient → can register from the public register page
Doctor  → can be created only by admin
Admin   → cannot be registered from the public register page
```

The public register API always creates patient accounts only. Even if someone sends a doctor or admin role from Postman, the backend saves the user as a patient.

Admin routes are protected using JWT authentication and admin-only authorization middleware.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone your-repository-link
cd hospital-appointment-management-system
```

### 2. Setup Backend

Go to the server folder:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=
EMAIL_PASS=
```

Run the backend:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal and go to the client folder:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## System Workflow

```text
Patient registers or logs in
↓
Patient searches doctors
↓
Patient books appointment
↓
Doctor views appointment
↓
Doctor accepts or rejects appointment
↓
Doctor marks appointment as completed
↓
Doctor adds prescription
↓
Patient views prescription
↓
Admin monitors all system records
```

## Admin Doctor Creation Flow

```text
Admin logs in
↓
Admin opens Manage Doctors
↓
Admin clicks Add Doctor
↓
Admin enters doctor account and professional details
↓
System creates doctor login account and doctor profile
↓
Doctor logs in using admin-created credentials
```

## Screenshots

Add your project screenshots inside the `screenshots` folder.

Recommended screenshots:

```text
Home Page
Login Page
Patient Registration Page
Patient Dashboard
Available Doctors Page
Book Appointment Page
My Appointments Page
Doctor Dashboard
Doctor Appointments Page
Add Prescription Page
Admin Dashboard
Manage Patients Page
Manage Doctors Page
Add Doctor Page
Manage Appointments Page
Manage Prescriptions Page
```

Example:

```md
## Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Patient Dashboard
![Patient Dashboard](screenshots/patient-dashboard.png)

### Doctor Dashboard
![Doctor Dashboard](screenshots/doctor-dashboard.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)
```

## Testing with Postman

The backend APIs were tested using Postman.

Main tested operations:

* Patient registration
* Patient login
* Admin login
* Admin doctor creation
* Doctor login
* Patient appointment booking
* Doctor appointment status update
* Doctor prescription creation
* Patient prescription viewing
* Admin dashboard statistics
* Admin management APIs

## Future Improvements

* Email notification system
* Doctor profile image upload
* Appointment calendar view
* Advanced admin analytics
* Payment integration
* Cloud deployment
* Patient medical history module
* Doctor availability management
