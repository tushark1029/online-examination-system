# Online Examination System 🌐

## 📌 Overview

This project is a full-stack web application for conducting online examinations. It consists of a backend built using Node.js and Express, and a frontend built using React and Vite.

---

## 🏗️ Project Structure

```
online-exam-system/
├── backend/
│   ├── server.js
│   └── src/routes/examRoutes.js
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── pages/
│       │   ├── ExamList.jsx
│       │   ├── ExamAttempt.jsx
│       │   └── McqBank.js
│       └── styles.css
```

---

## 🖥️ Backend

### 🔹 `backend/server.js`

**Purpose:** Entry point for the backend server

**Functionality:**

* Sets up Express server
* Enables JSON parsing and CORS
* Mounts routes at `/api/exams`
* Runs server on port `5000`

---

### 🔹 `backend/src/routes/examRoutes.js`

**Purpose:** Handles all exam-related APIs

**Functionality:**

* Stores exam data in memory
* Provides APIs:

  * `GET /api/exams` → Get all exams
  * `GET /api/exams/:id` → Get exam details
  * `POST /api/exams/:id/submit` → Submit answers & calculate score
  * `POST /api/exams/seed-mcqs` → Load MCQs into system

**Note:** Acts as the backend logic for exam operations

---

## 🎨 Frontend

### 🔹 `frontend/index.html`

**Purpose:** Root HTML file

**Functionality:**

* Contains `<div id="root">`
* Loads React app via `main.jsx`
* Links CSS styles

---

### 🔹 `frontend/package.json`

**Purpose:** Dependency and script management

**Functionality:**

* Lists React, Vite, and other dependencies
* Provides commands:

  * `npm run dev`
  * `npm run build`

---

### 🔹 `frontend/vite.config.js`

**Purpose:** Vite configuration

**Functionality:**

* Enables React plugin
* Sets dev server port

---

### 🔹 `frontend/src/main.jsx`

**Purpose:** Entry point of React app

**Functionality:**

* Renders app into `#root`
* Sets up routing:

  * `/`
  * `/exams`
  * `/attempt/:examId`

---

### 🔹 `frontend/src/App.jsx`

**Purpose:** Landing page

**Functionality:**

* Displays welcome message
* Navigation to exam list

---

### 🔹 `frontend/src/pages/McqBank.js`

**Purpose:** MCQ dataset

**Functionality:**

* Stores questions, options, and answers
* Used for seeding exams

---

### 🔹 `frontend/src/pages/ExamList.jsx`

**Purpose:** Exam listing page

**Functionality:**

* Fetches exams from backend
* Displays available exams
* Provides:

  * “Start Attempt” button
  * “Seed Exam” option

---

### 🔹 `frontend/src/pages/ExamAttempt.jsx`

**Purpose:** Exam interface

**Functionality:**

* Loads questions
* Displays MCQs
* Tracks answers
* Submits responses
* Displays score

---

### 🔹 `frontend/src/styles.css`

**Purpose:** Styling

**Functionality:**

* Styles UI components
* Improves layout and appearance

---

## ⚙️ Technologies Used

* Node.js
* Express.js
* React.js
* Vite
* JavaScript
* HTML, CSS

---

## 🚀 How to Run

### Backend

```
cd backend
npm install
node server.js
```

### Frontend

```
cd frontend
npm install
npm run dev
```

## 👨‍💻 Contributors

  Tushar Kulkarni

## 📝 Note

  This was a group project.
