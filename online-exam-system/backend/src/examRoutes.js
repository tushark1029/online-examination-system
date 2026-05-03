import express from "express";

const router = express.Router();

// In-memory storage
let exams = [];
let questions = [];

// Get all exams
router.get("/", (req, res) => {
  res.json(exams);
});

// Get exam with questions
router.get("/:id", (req, res) => {
  const exam = exams.find((e) => e._id === req.params.id);
  if (!exam) return res.status(404).json({ error: "Exam not found" });

  const examQuestions = questions.filter((q) => exam.questions.includes(q._id));
  res.json({ ...exam, questions: examQuestions });
});

// Submit exam
router.post("/:id/submit", (req, res) => {
  const { responses } = req.body;
  const exam = exams.find((e) => e._id === req.params.id);
  if (!exam) return res.status(404).json({ error: "Exam not found" });

  const examQuestions = questions.filter((q) => exam.questions.includes(q._id));
  let score = 0;
  for (const r of responses) {
    const q = examQuestions.find((qq) => qq._id === r.questionId);
    if (q && q.correctIndex === r.selectedIndex) score += q.marks || 1;
  }

  res.json({ score });
});

// Seed MCQs
router.post("/seed-mcqs", (req, res) => {
  const { mcqs } = req.body;
  if (!mcqs || !Array.isArray(mcqs)) {
    return res.status(400).json({ error: "Invalid MCQ format" });
  }

  questions = mcqs.map((q, i) => ({
    _id: String(i + 1),
    text: q.text,
    options: q.options,
    correctIndex: q.correctIndex,
    marks: q.marks || 1,
  }));

  const exam = {
    _id: "exam1",
    title: "General Knowledge",
    description: "20-question general knowledge test",
    duration: 30,
    questions: questions.map((q) => q._id),
  };

  exams = [exam];
  console.log("✅ Exam seeded:", exam.title);
  res.json({ message: "Exam seeded successfully", exam });
});

export default router;
