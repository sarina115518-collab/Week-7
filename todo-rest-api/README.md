# Task Manager REST API

A RESTful backend service built with Node.js, Express, and MongoDB (Mongoose).

## Setup & Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Copy `.env.example` to `.env` and update your database connection string:
   ```bash
   cp .env.example .env
   ```
   * **Local MongoDB:** `MONGO_URI=mongodb://127.0.0.1:27017/task_manager_db`
   * **MongoDB Atlas (Cloud):** `MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/task_manager_db`

3. **Start the Server**
   ```bash
   npm run dev
   ```
   Verify that the console outputs:
   ```text
   Server running on port 5000
   MongoDB Connected: 127.0.0.1
   ```
