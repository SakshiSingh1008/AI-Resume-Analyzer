function VerdictCard({ analysis }) {
  const reasons = analysis?.reasons ?? [];

  return (
    <div className="flex flex-col h-full min-w-0">
      <span className="inline-flex self-start px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold mb-2">
        {analysis.verdict}
      </span>
      <ul className="space-y-1 text-sm text-slate-600 overflow-y-auto min-w-0">
        {reasons.map((reason, index) => (
          <li key={index} className="flex gap-1.5 min-w-0">
            <span className="text-indigo-400 shrink-0">•</span>
            <span className="break-words min-w-0">
              {typeof reason === "string"
                ? reason
                : reason.reason || reason.text || JSON.stringify(reason)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VerdictCard;
