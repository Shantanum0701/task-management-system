# Task Management System

![Task Management System Dashboard](https://github.com/Shantanum0701/task-management-system)

Provides a clean, intuitive, and highly responsive Task Management System crafted with modern web technologies. This application features a robust **Node.js API**, an **Express** backend tightly coupled with **Prisma ORM**, and a stunning **Next.js** frontend showcasing modern Glassmorphism aesthetics.

[View the Repository](https://github.com/Shantanum0701/task-management-system.git)

---

## 🚀 Key Features
- **Extremely Premium UI:** Incorporates modern Glassmorphism, tailored mesh gradients, custom dynamic micro-interactions, responsive grids, and subtle shadowing. 
- **Full-stack Architecture:** 
  - **Backend**: Express.js server, Prisma ORM, and SQLite database running on Port `3001` to deliver seamless JSON APIs.
  - **Frontend**: Next.js App Router providing lightning-fast rendering running on Port `3000`.
- **User Authentication:** Fully encrypted password storage, issuing JSON Web Tokens (JWT) for secure route protection seamlessly intercepted by Axios.
- **CRUD Operations:** Total control over tasks (Create, Read, Update, Delete) with interactive toggle states (In Progress / Completed).
- **Advanced Filtering/Searching:** Real-time search features and status-based filtering directly integrated into the task lists.

---

## 💻 Tech Stack
* **Frontend**: Next.js (React), Tailwind CSS.
* **Backend**: Node.js, Express.js.
* **Database**: SQLite, Prisma ORM.

---

## ⚙️ Getting Started

Follow these steps to run the application on your local machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Setup & Start the Backend
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the database locally:
   ```bash
   npx prisma db push
   ```
4. Start the backend development server (runs on `http://localhost:3001`):
   ```bash
   npm run dev
   ```

### 2. Setup & Start the Frontend
1. Keep the first terminal running, open a **second, separate terminal** and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server (runs on `http://localhost:3000`):
   ```bash
   npm run dev
   ```

### 3. Open the App in your Browser
Once both servers are actively running without errors, open your favorite browser and dive in:
👉 **[http://localhost:3000](http://localhost:3000)**

---

**Developed by Shantanu.**
