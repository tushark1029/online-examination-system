import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { mcqs } from "./McqBank";

function ExamList() {
  const [exams, setExams] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/exams")
      .then((res) => res.json())
      .then((data) => setExams(data))
      .catch(() => setError("Failed to load exams"));
  }, []);

  const seedMcqs = async () => {
    const payload = mcqs.map((q) => ({
      text: q.Question,
      options: q.Options,
      correctIndex: q.Answer[0],
      marks: 1,
    }));

    try {
      await fetch("http://localhost:5000/api/exams/seed-mcqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mcqs: payload }),
      });
      window.location.reload();
    } catch {
      setError("Failed to seed exam");
    }
  };

  return (
    <div className="page">
      <h2>📚 Available Exams</h2>
      <button onClick={seedMcqs}>📥 Seed General Knowledge Exam</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {exams.length === 0 ? (
        <p>No available exams.</p>
      ) : (
        <ul>
          {exams.map((exam) => (
            <li key={exam._id}>
              <strong>{exam.title}</strong> — {exam.description}
              <br />
              <button onClick={() => navigate(`/attempt/${exam._id}`)}>
                Start Attempt
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ExamList;
