import React from "react";
import { Link } from "react-router-dom";

function App() {
  return (
    <div className="page">
      <h1>Welcome to Online Exam System</h1>
      <Link to="/exams">Go to Exams</Link>
    </div>
  );
}

export default App;
