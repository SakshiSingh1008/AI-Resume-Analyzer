import { useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";

export default function ResumeTailor() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [optimizedResume, setOptimizedResume] = useState("");
  const [loading, setLoading] = useState(false);

  const generateResume = async () => {
    if (!resume || !jobDescription.trim()) {
      alert("Please upload resume and enter job description");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("jobDescription", jobDescription);

      const res = await axios.post(
        "http://localhost:5000/api/optimize-resume",
        formData,
      );

      setOptimizedResume(res.data.optimizedResume);
    } catch (err) {
      console.log(err);
      alert("Failed to optimize resume");
    } finally {
      setLoading(false);
    }
  };

  const copyResume = () => {
    navigator.clipboard.writeText(optimizedResume);
    alert("Copied Successfully");
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Optimized Resume", 20, 20);

    doc.setFontSize(11);

    const lines = doc.splitTextToSize(optimizedResume, 170);

    let y = 35;

    lines.forEach((line) => {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }

      doc.text(line, 20, y);

      y += 7;
    });

    doc.save("Optimized_Resume.pdf");
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-center text-indigo-700">
            AI Resume Tailor
          </h1>

          <p className="text-center text-gray-500 mt-2">
            Optimize your resume according to any Job Description
          </p>

          <div className="mt-8">
            <label className="font-semibold">Upload Resume</label>

            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setResume(e.target.files[0])}
              className="w-full mt-2 border rounded-lg p-3"
            />
          </div>

          <div className="mt-6">
            <label className="font-semibold">Job Description</label>

            <textarea
              rows={10}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full mt-2 border rounded-lg p-4"
              placeholder="Paste Job Description..."
            />
          </div>

          <button
            onClick={generateResume}
            disabled={loading}
            className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl text-lg font-semibold transition"
          >
            {loading ? "Generating..." : "Generate Optimized Resume"}
          </button>

          {optimizedResume && (
            <div className="mt-10">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-2xl font-bold">Optimized Resume</h2>

                <div className="flex gap-3">
                  <button
                    onClick={copyResume}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                  >
                    Copy
                  </button>

                  <button
                    onClick={downloadPDF}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
                  >
                    Download PDF
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 border rounded-xl p-6 whitespace-pre-wrap leading-8 shadow-inner">
                {optimizedResume}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
