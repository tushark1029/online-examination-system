import express from "express";
import cors from "cors";
import examRoutes from "./src/routes/examRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/exams", examRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
