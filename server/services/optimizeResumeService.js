import axios from "axios";

export async function optimizeResume(resume, jd) {
  const prompt = `
You are a professional ATS Resume Writer and Technical Recruiter.

Your task is to optimize the candidate's resume specifically for the given Job Description.

STRICT RULES:

- Never invent work experience.
- Never invent internships.
- Never invent projects.
- Never invent companies.
- Never invent certifications.
- Never invent education.
- Never invent achievements.
- Never add skills that are not already present in the resume.

You SHOULD:

- Rewrite the Professional Summary.
- Rewrite Experience bullet points using strong action verbs.
- Rewrite Project descriptions.
- Reorder Skills according to the Job Description.
- Reorder Projects according to relevance.
- Improve ATS keyword usage.
- Improve readability.
- Improve formatting.
- Make the resume look professional.

Return ONLY the optimized resume.

Resume:

${resume}

Job Description:

${jd}
`;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3.2",
      prompt,
      stream: false,
      options: {
        temperature: 0.8,
        top_p: 0.95,
        num_predict: 2500,
      },
    });

    return response.data.response.trim();
  } catch (error) {
    console.error(error);
    throw new Error("Failed to optimize resume.");
  }
}
