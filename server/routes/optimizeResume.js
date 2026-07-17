import express from "express";
import multer from "multer";
import pdf from "pdf-parse-new";
import fs from "fs";
import { optimizeResume } from "../services/optimizeResumeService.js";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const pdfBuffer = fs.readFileSync(req.file.path);

    const pdfData = await pdf(pdfBuffer);

    const resumeText = pdfData.text;

    const jobDescription = req.body.jobDescription;

    const optimizedResume = await optimizeResume(resumeText, jobDescription);

    fs.unlinkSync(req.file.path);

    res.json({
      optimizedResume,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      error: "Failed to optimize resume",
    });
  }
});

export default router;
