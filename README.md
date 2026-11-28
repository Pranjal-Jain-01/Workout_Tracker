# Workout Tracker API

Project submission for [roadmap.sh Workout Tracker](https://roadmap.sh/projects/fitness-workout-tracker)

**Repository:** [https://github.com/Pranjal-Jain-01/Workout_Tracker](https://github.com/Pranjal-Jain-01/Workout_Tracker)

A RESTful backend API for managing workouts, browsing seeded exercises, scheduling sessions, and tracking fitness progress. Built with Node.js, Express, and MongoDB.

## Features

- **User Authentication:** Secure user registration, login, and logout using JWT (JSON Web Tokens) and `bcrypt` password hashing.
- **Exercise Library:** Pre-seeded exercise catalog with filtering support.
- **Workout Management:** Full CRUD operations (`Create`, `Read`, `Update`, `Delete`) for user-linked workouts and scheduling.
- **Progress Reports:** Aggregation endpoints to track workout history and fitness progress.
- **Protected Routes:** Custom JWT authentication middleware ensuring users can only access and modify their own workouts.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** `jsonwebtoken` & `bcrypt`
- **Environment Management:** `dotenv`

## Project Structure

```text
backend/
├── src/
│   ├── config/          # Database connection setup
│   ├── controllers/     # Route logic (auth, workouts, exercises, reports)
│   ├── middleware/      # JWT authentication & error handling middleware
│   ├── models/          # Mongoose schemas (User, Workout, Exercise)
│   ├── routes/          # Express route definitions
│   └── seeders/         # Database seeder script for initial exercises
├── .env                 # Environment variables (not tracked in Git)
├── .gitignore
├── package.json
└── server.js            # Application entry point
```
