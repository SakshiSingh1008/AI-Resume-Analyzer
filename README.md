<div align="center">

# 🎯 AI Resume Analyzer

**Screen resumes against job descriptions in seconds — powered by local AI.**

Upload a resume, paste a job description, and get an instant skill-gap breakdown, hiring verdict, learning roadmap, tailored interview questions, and a personalized cover letter — all processed locally, with zero API costs.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Ollama](https://img.shields.io/badge/AI-Ollama%20%2F%20Llama%203.2-black?logo=ollama&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

[Features](#-features) • [Tech Stack](#️-tech-stack) • [Getting Started](#-getting-started) • [API](#-api-documentation) • [Roadmap](#-future-improvements)

</div>

---

## 📖 Overview

**AI Resume Analyzer** is a full-stack application that compares a candidate's resume against a job description using a locally-run LLM (Llama 3.2 via Ollama). It goes beyond simple keyword matching — the AI reads both documents, extracts real skills and context, and returns a structured, recruiter-style evaluation: what matches, what's missing, whether the candidate is a fit, and what to do next.

No external AI API keys. No per-request costs. Everything runs on your machine.

---

## 🚀 Features

| Feature | What it does |
|---|---|
| 🧩 **Skill Gap Checker** | Compares resume vs. JD and returns matched skills, missing skills, and a match percentage |
| ✅ **AI Fit Verdict** | Classifies the candidate as `Qualified`, `Almost There`, or `Not Yet`, with recruiter-style reasoning |
| 🗺️ **Learning Roadmap** | Generates a personalized, prioritized plan to close the candidate's skill gaps |
| 🎤 **Interview Question Generator** | Produces technical interview questions tailored to the resume, JD, and required stack |
| ✉️ **Cover Letter Generator** | Drafts a personalized cover letter based on the candidate's skills and the target role |
| ✨ **AI Resume Tailoring** | Rewrites and optimizes the resume according to a specific job description by improving bullet points, highlighting relevant skills, and making it more ATS-friendly |
| 📄 **Downloadable PDF Report** | Exports match %, verdict, skills, feedback, roadmap, and interview questions as one PDF |

### Example: Skill Gap Checker

**Resume skills**
```
React, JavaScript, TypeScript, Redux, HTML, CSS
```

**Job description requires**
```
React, TypeScript, Redux, AWS, Docker
```

**Output**
```
✔ Matched:   React, TypeScript, Redux
✘ Missing:   AWS, Docker
📊 Match:    60%
```

### Example: AI Fit Verdict

```
Verdict: Almost There

Reasons:
• Strong experience with React, TypeScript, and Redux
• Good match for frontend development requirements
• Missing AWS and Docker experience
```

---

## 🛠️ Tech Stack

<table>
<tr>
<td valign="top" width="33%">

**Frontend**
- React 19
- Vite
- React Router
- Axios
- Tailwind CSS 4
- jsPDF

</td>
<td valign="top" width="33%">

**Backend**
- Node.js
- Express 5
- Multer
- pdf-parse-new
- CORS
- dotenv

</td>
<td valign="top" width="33%">

**AI**
- Ollama (local runtime)
- Llama 3.2
- `POST http://localhost:11434/api/generate`

</td>
</tr>
</table>

---

## 📂 Project Structure

```
AI-Resume-Analyzer/
├── client/                 # React + Vite frontend
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── services/
│
├── server/                 # Express backend
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Prerequisites

- **[Node.js](https://nodejs.org)** (v18 or later recommended)
- **[Ollama](https://ollama.com)** — runs the AI model locally

Pull the model once Ollama is installed:

```bash
ollama pull llama3.2
```

> ⚠️ Ollama must be running in the background before you start the backend — otherwise AI calls will fail.

---

## 📦 Getting Started

### 1. Clone the repository

```bash
git clone <your-github-repository-url>
cd AI-Resume-Analyzer
```

### 2. Set up the backend

```bash
cd server
npm install
```



Start the backend:

```bash
npm run dev
```

Backend runs at → `http://localhost:5000`

### 3. Set up the frontend

In a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at → `http://localhost:5173`

### 4. You're ready 🎉

Open `http://localhost:5173`, upload a resume, paste a job description, and click **Analyze**.

---

## 🔄 Application Workflow

```
 1. Upload resume (PDF)
          │
 2. Extract text from PDF
          │
 3. AI extracts skills from resume
          │
 4. User enters job description
          │
 5. AI extracts required skills from JD
          │
 6. Compare skill sets → compute match %
          │
  7. AI generates:
      • Hiring verdict + recruiter reasons
      • Personalized learning roadmap
      • Tailored interview questions
      • Custom cover letter
      • JD-specific resume improvements
      • ATS-friendly resume suggestions
          │
 8. Generate an optimized resume version tailored for the job
          │
 9. Export everything as a PDF report
```

---

## 🤖 How the AI Is Used

The app runs **Llama 3.2 through Ollama** for every analysis step:

- **Resume analysis** — extracts technical skills, technologies, projects, and experience
- **Job description analysis** — extracts required skills, technologies, and role expectations
- **Candidate evaluation** — compares resume against JD, scores the match, and generates a verdict with improvement suggestions
- **Resume tailoring** — analyzes the target job description and suggests optimized resume content by improving professional summaries, project descriptions, and skill alignment while keeping the candidate's actual experience unchanged

### Prompt engineering principles

The prompts are written to:
- Return **structured JSON**, not free-form text
- Never fabricate candidate experience that isn't in the resume
- Stay focused on relevant technical skills
- Read like concise, recruiter-style feedback — not generic AI filler

**Example AI response:**

```json
{
  "matchedSkills": ["React", "TypeScript"],
  "missingSkills": ["AWS", "Docker"],
  "matchPercentage": 75,
  "verdict": "Almost There",
  "reasons": [
    "Strong frontend experience",
    "Good React knowledge",
    "Needs cloud deployment experience"
  ],
  "resumeTailoring": {
    "summary": "Frontend developer experienced in building scalable React applications...",
    "improvedBullets": [
      "Developed responsive React applications using TypeScript and reusable components",
      "Integrated REST APIs and optimized frontend performance"
    ],
    "keywordsToAdd": [
      "Docker",
      "AWS",
      "CI/CD"
    ]
  }
}
```

---

## 🔌 API Documentation

### `POST /api/analyze`

Analyzes a resume against a job description.

**Request** — `multipart/form-data`

| Field | Type | Description |
|---|---|---|
| `resume` | File | Resume as a PDF |
| `jobDescription` | String | Full job description text |

**Response**

```json
{
  "matchedSkills": [],
  "missingSkills": [],
  "matchPercentage": 0,
  "verdict": "",
  "reasons": [],
  "roadmap": [],
  "interviewQuestions": []
}
```

### `POST /api/cover-letter`

Generates a personalized cover letter.

**Request**

```json
{
  "resumeSkills": [],
  "jobDescription": ""
}
```

**Response**

```json
{ "coverLetter": "..." }
```
### `POST /api/tailor-resume`

Generates a JD-specific optimized resume version.

**Request**

```json
{
  "resumeContent": "",
  "jobDescription": ""
}
{
  "optimizedSummary": "",
  "improvedExperience": [],
  "recommendedSkills": [],
  "atsKeywords": []
}
### `GET /`

Health check — confirms the backend is running.

---

## 📌 Assumptions & Trade-offs

**Assumptions**
- The resume is a PDF with selectable (not scanned/image) text
- The job description contains enough detail to identify required skills
- Evaluation prioritizes technical compatibility

**Trade-offs**
- Ollama was chosen for a **free, local, offline-capable** AI setup — no external API costs
- Output quality depends directly on the quality of the input resume and JD
- The current version weighs technical skills more heavily than soft skills

---

## 🔮 Future Improvements


- [ ] ATS compatibility score
- [ ] Built-in resume builder
- [ ] User authentication & saved history
- [ ] Resume version history
- [ ] LinkedIn profile analyzer
- [ ] Voice-based mock interviews
- [ ] Job application tracker
- [ ] Optional cloud AI model integration


---

## 📸 Screenshots

### Home Dashboard

![Home Dashboard](./screenshots/home.png)

---

### Resume Analysis Dashboard

![Resume Analysis](./screenshots/dashboard.png)

---

### AI Resume Tailoring

![Resume Tailoring](./screenshots/resumetailor.png)

---

### AI Cover Letter Generator

![Cover Letter](./screenshots/coverletter.png)

---

### Interview Question Generator

![Interview Questions](./screenshots/interview.png)

---

### Download AI Report

![PDF Report](./screenshots/download.png)


## 🚀 Deployment

| Layer | Suggested platforms |
|---|---|
| Frontend | Vercel, Netlify |
| Backend | Render, Railway |

> Note: since the AI runs through a **local** Ollama instance, cloud deployment of the backend requires either a hosted Ollama instance/VM or swapping in a hosted LLM API.

---

## 🤝 Contributing

Contributions are welcome. Please open an issue to discuss significant changes before submitting a pull request.

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes
4. Open a pull request

---

## 📄 License

Distributed under the MIT License.

---

<div align="center">

## 👩‍💻 Author

**Sakshi Singh**
Full Stack Developer | AI Enthusiast

</div>