import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import analyzeRoutes from "./routes/analyze.js";
import coverLetterRouter from "./routes/coverLetter.js";
import optimizeResumeRoute from "./routes/optimizeResume.js";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/analyze", analyzeRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Backend Running",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
app.use("/api/cover-letter", coverLetterRouter);
app.use("/api/optimize-resume", optimizeResumeRoute);