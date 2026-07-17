import api from "../services/api";

function AnalyzeButton({ resume, jobDescription, setAnalysis, setLoading }) {
  const handleClick = async () => {
    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter the job description.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("resume", resume);
      formData.append("jobDescription", jobDescription);

      const response = await api.post("/analyze", formData);

      console.log(response.data);

      setAnalysis(response.data);
    } catch (error) {
      console.error(error);

      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
    >
      Analyze Resume
    </button>
  );
}

export default AnalyzeButton;
