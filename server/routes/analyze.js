import express from "express";
import upload from "../services/upload.js";
import { extractPdfText } from "../services/parser.js";
import {
  analyzeResume,
  generateRoadmap,
  generateInterviewQuestions,
  generateCoverLetter,
} from "../services/aiService.js";

import { extractSkills } from "../utils/extractSkills.js";
import { compareSkills } from "../utils/compareSkills.js";

const router = express.Router();

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Resume file is required.",
      });
    }

    // Extract Resume Text
    const resumeText = await extractPdfText(req.file.buffer);

    // Job Description
    const jobDescription = req.body.jobDescription;

    // Extract Skills
    const resumeSkills = extractSkills(resumeText);
    const jdSkills = extractSkills(jobDescription);

    // Compare Skills
    const analysis = compareSkills(resumeSkills, jdSkills);

    // Calculate Verdict
    let verdict = "";

    if (analysis.matchPercentage >= 80) {
      verdict = "Qualified";
    } else if (analysis.matchPercentage >= 50) {
      verdict = "Almost There";
    } else {
      verdict = "Not Yet";
    }

    console.log("Analysis:", analysis);
    console.log("Verdict:", verdict);

    // Recruiter Reasons
    const aiResponse = await analyzeResume({
      ...analysis,
      verdict,
    });

    const ai = JSON.parse(aiResponse);

    // Learning Roadmap
    const roadmapResponse = await generateRoadmap(analysis);
    const roadmap = JSON.parse(roadmapResponse);

    // Interview Questions
    const interviewResponse = await generateInterviewQuestions({
      resumeSkills,
      missingSkills: analysis.missingSkills,
    });

    const interview = JSON.parse(interviewResponse);

    // Cover Letter


    // Final Response
    res.json({
      matchedSkills: analysis.matchedSkills,
      missingSkills: analysis.missingSkills,
      matchPercentage: analysis.matchPercentage,
      verdict,
      reasons: ai.reasons,
      roadmap: roadmap.roadmap,
      interviewQuestions: interview.questions,
     
    });
  } catch (error) {
    console.error("Analyze Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;
