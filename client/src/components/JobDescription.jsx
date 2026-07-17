function JobDescription({ jobDescription, setJobDescription }) {
  return (
    <div className="w-full">
      <label className="block text-xs font-semibold text-slate-600 mb-2">
        Job Description
      </label>

      <textarea
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        placeholder="Paste job description here..."
        className="
          w-full
          h-60
          resize-none
          rounded-xl
          border
          border-slate-200
          bg-slate-50
          p-3
          text-sm
          text-slate-700
          placeholder:text-slate-400
          outline-none
          focus:border-indigo-400
          focus:ring-2
          focus:ring-indigo-100
          transition
        "
      />

     
    </div>
  );
}

export default JobDescription;
