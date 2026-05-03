import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import ExamList from "./pages/ExamList";
import ExamAttempt from "./pages/ExamAttempt";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/exams" element={<ExamList />} />
      <Route path="/attempt/:examId" element={<ExamAttempt />} />
    </Routes>
  </BrowserRouter>
);
