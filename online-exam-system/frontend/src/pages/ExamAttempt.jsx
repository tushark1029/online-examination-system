import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ExamAttempt() {
  const { examId } = useParams();
  const [exam, setExam] = useState(null);
  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(null);
  const [error, setError] = useState("");

  // Fetch exam by ID
  useEffect(() => {
    fetch(`http://localhost:5000/api/exams/${examId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch exam");
        return res.json();
      })
      .then((data) => {
        console.log("Fetched exam:", data);
        setExam(data);
      })
      .catch((err) => {
        console.error("Exam fetch error:", err.message);
        setError("Failed to load exam");
      });
  }, [examId]);

  // Handle option selection
  const handleSelect = (qid, idx) => {
    setSelected((prev) => ({ ...prev, [qid]: idx }));
  };

  // Submit exam attempt
  const handleSubmit = async () => {
    const responses = exam.questions.map((q) => ({
      questionId: q._id,
      selectedIndex: selected[q._id] ?? -1,
    }));

    try {
      const res = await fetch(`http://localhost:5000/api/exams/${examId}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses }),
      });

      const data = await res.json();
      setScore(data.score);
    } catch (err) {
      setError("Failed to submit exam");
    }
  };

  if (error) return <div style={{ color: "red" }}>{error}</div>;
  if (!exam) return <div>Loading exam...</div>;

  return (
    <div className="page">
      <h2>{exam.title}</h2>
      <p>{exam.description}</p>

      {exam.questions.map((q, i) => (
        <div key={q._id} className="question-card">
          <h4>{i + 1}. {q.text}</h4>
          {q.options.map((opt, idx) => (
            <label key={idx}>
              <input
                type="radio"
                name={`q-${q._id}`}
                checked={selected[q._id] === idx}
                onChange={() => handleSelect(q._id, idx)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button onClick={handleSubmit}>Submit Exam</button>

      {score !== null && <h3>Your Score: {score}</h3>}
    </div>
  );
}

export default ExamAttempt;
