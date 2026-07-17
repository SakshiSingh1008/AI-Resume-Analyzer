function ResumeUpload({ resume, setResume }) {
  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type === "application/pdf") {
      setResume(file);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-xs font-semibold text-slate-600 mb-2">
        Upload Resume (PDF)
      </label>

      <label
        htmlFor="resume-upload"
        className="
        flex
        items-center
        gap-3
        w-full
        h-20
        px-4
        border-2
        border-dashed
        border-slate-300
        rounded-xl
        cursor-pointer
        bg-slate-50
        hover:bg-indigo-50
        hover:border-indigo-400
        transition
        "
      >
        <div
          className="
          h-10
          w-10
          flex
          items-center
          justify-center
          rounded-lg
          bg-indigo-100
          text-indigo-600
          text-lg
          "
        >
          📄
        </div>

        <div>
          <p className="text-sm font-medium text-slate-700">
            {resume ? resume.name : "Click to upload resume"}
          </p>

          <p className="text-xs text-slate-400">
            {resume ? "Uploaded successfully" : "PDF format only, max 5MB"}
          </p>
        </div>

        <input
          id="resume-upload"
          type="file"
          accept=".pdf"
          onChange={handleChange}
          className="hidden"
        />
      </label>
    </div>
  );
}

export default ResumeUpload;
