# Patient Appointment Booking System

Full-stack web app built with **Spring Boot** (REST API) + **ReactJS** (frontend) + **MySQL**.

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Backend  | Spring Boot 3, Spring Data JPA      |
| Database | MySQL                               |
| Frontend | React 18, Axios                     |

## Features

- Book an appointment (patient name, email, date, doctor)
- View all appointments in a table
- Cancel a booked appointment
- Browse available doctors
- Doctor–Appointment `@OneToMany` JPA relationship

---

## How to Run

### 1. Create the MySQL database

```sql
CREATE DATABASE hospital_db;
```

### 2. Start the Spring Boot backend

```bash
cd Hospital_Appointments
./mvnw spring-boot:run
```

The API runs on **http://localhost:8080**  
Sample doctors are seeded automatically on first startup.

### 3. Start the React frontend

```bash
cd Hospital_Appointments/hospital-frontend
npm install
npm start
```

The app opens at **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint                          | Description           |
|--------|-----------------------------------|-----------------------|
| GET    | /api/appointments                 | Get all appointments  |
| POST   | /api/appointments                 | Book an appointment   |
| PUT    | /api/appointments/cancel/{id}     | Cancel appointment    |
| GET    | /api/doctors                      | Get all doctors       |

### POST /api/appointments — request body

```json
{
  "patientName": "Rahul Sharma",
  "patientEmail": "rahul@example.com",
  "appointmentDate": "2024-08-15",
  "doctorId": 1
}
```
