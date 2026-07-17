import express from "express";
import { generateCoverLetter } from "../services/aiService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { resumeSkills, jobDescription } = req.body;

    const response = await generateCoverLetter({
      resumeSkills,
      jobDescription,
    });

    res.json(JSON.parse(response));
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
