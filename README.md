# MEAN Stack CRUD Application - Coding Test

> A full-stack web application built with MongoDB, Express.js, Angular, and Node.js. The project also integrates MySQL for user authentication, demonstrating a polyglot persistence architecture.

## Overview

This project is a comprehensive solution for the coding test, covering four main sections:
1.  **MEAN Stack Application:** A core CRUD (Create, Read, Update, Delete) feature for managing `Product` entities.
2.  **MySQL Integration:** A complete user authentication system (Register & Login) using a separate MySQL database for user data, with secure password hashing.
3.  **API Development:** A full RESTful API for handling `Order` entities, linking users to the products they purchase.
4.  **Third-Party API Integration:** A dashboard that fetches and displays data from a public API to demonstrate external API consumption.

## Features

-   **Full CRUD operations** for Products and Orders.
-   **Secure User Authentication** (Registration & Login) with bcrypt password hashing.
-   **Dual-Database Architecture** using MongoDB for application data and MySQL for user credentials.
-   **Automated Database Setup:** The backend server automatically creates the required MySQL database and tables on its first run.
-   **Protected Routes:** Frontend routes are protected using an Angular Auth Guard, preventing access to unauthorized users.
-   **RESTful API design** for all backend services.
-   **Third-party API integration** on a user dashboard.

## Technology Stack

### Backend
-   **Node.js:** JavaScript runtime environment.
-   **Express.js:** Web application framework for Node.js.
-   **MongoDB:** NoSQL database for product and order data.
-   **Mongoose:** ODM for modeling MongoDB data.
-   **MySQL:** Relational database for user data.
-   **bcrypt:** Library for password hashing.
-   **dotenv:** For managing environment variables.

### Frontend
-   **Angular (v17):** Platform for building client applications in HTML and TypeScript.
-   **TypeScript:** Superset of JavaScript that adds static typing.
-   **Bootstrap 5:** CSS framework for styling and responsiveness.

---

## Prerequisites

Before you begin, ensure you have the following installed on your local machine:
-   [Node.js](https://nodejs.org/en/) (v18.x or later recommended)
-   [Angular CLI](https://angular.io/cli) (v17.x or later recommended)
-   [MongoDB Community Server](https://www.mongodb.com/try/download/community)
-   [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)

**Important:** Make sure your MongoDB and MySQL database services are running before starting the application.

---

## Getting Started

Follow these steps to set up and run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/AdityaPrakash/AdityaPrakash_Coding-Test.git
cd AdityaPrakash_Coding-Test
```

### 2. Backend Setup

The backend server handles all API logic and database connections.

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    -   In the `backend` directory, you will find a file named `.env.example`.
    -   Create a copy of this file and name it `.env`.
    -   Open the `.env` file and add your MySQL database password.

    **`.env` file contents:**
    ```properties
    DB_HOST=127.0.0.1
    DB_USER=root
    DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
    DB_NAME=userDB
    ```

4.  **Database Creation (Automated):**
    -   You do not need to manually create the `userDB` database or the `users` table in MySQL. The server is configured to do this automatically on its first run.

### 3. Frontend Setup

The frontend is an Angular single-page application.

1.  **Navigate to the frontend directory:**
    ```bash
    # From the root project folder
    cd frontend/angular-crud
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

---

## Running the Application

You need to run two processes simultaneously in separate terminal windows: the backend server and the frontend development server.

1.  **Start the Backend Server:**
    -   In a terminal, navigate to the `backend` directory.
    -   Run the start command:
    ```bash
    npm start
    ```
    -   The API server will be running on `http://localhost:3000`.

2.  **Start the Frontend Application:**
    -   In a **new** terminal, navigate to the `frontend/angular-crud` directory.
    -   Run the serve command:
    ```bash
    ng serve
    ```
    -   The Angular application will be available at `http://localhost:4200`.

Open your browser and navigate to `http://localhost:4200`. You should see the login/register page.

---
## Submission

This repository has been submitted for the coding test as requested.

**To:** `recruitment@atdrive.com`
**Subject:** `Aditya Prakash _ Coding Test`
