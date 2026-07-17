import { useState } from "react";

function CoverLetterCard({ analysis, jobDescription }) {
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(false);
const [copied, setCopied] = useState(false);
  const generateCoverLetter = async () => {
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/cover-letter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          resumeSkills: analysis.matchedSkills,
          jobDescription,
        }),
      });

      const data = await response.json();

      setCoverLetter(data.coverLetter);
    } catch (err) {
      alert("Failed to generate cover letter.");
    }

    setLoading(false);
  };
const handleCopy = async () => {
  await navigator.clipboard.writeText(coverLetter);

  setCopied(true);

  setTimeout(() => {
    setCopied(false);
  }, 2000);
};
const handleDownload = () => {
  const blob = new Blob([coverLetter], { type: "text/plain" });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "Cover_Letter.txt";

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
  return (
    <div className="space-y-4">
      {!coverLetter && (
        <button
          onClick={generateCoverLetter}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
        >
          {loading ? "Generating..." : "Generate Cover Letter"}
        </button>
      )}

      {coverLetter && (
        <>
          <textarea
            readOnly
            value={coverLetter}
            className="w-full h-80 border rounded-lg p-4 text-sm"
          />

          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className={`px-4 py-2 rounded-lg text-white transition-all duration-300 ${
                copied
                  ? "bg-green-500 scale-105"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {copied ? "✓ Copied!" : " Copy Cover Letter"}
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-800 transition-all duration-300"
            >
               Download Cover Letter
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CoverLetterCard;
