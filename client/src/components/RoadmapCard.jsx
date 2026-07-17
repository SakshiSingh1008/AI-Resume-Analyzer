function RoadmapCard({ analysis }) {
  const roadmap = analysis?.roadmap ?? [];

  if (roadmap.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-center px-4">
        <p className="text-sm text-slate-400">
          No growth steps needed — strong match.
        </p>
      </div>
    );
  }

  return (
    <ol className="space-y-3 min-w-0">
      {roadmap.map((item, index) => (
        <li key={index} className="flex gap-2.5 min-w-0">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600 text-[10px] font-bold mt-0.5">
            {index + 1}
          </span>
          <p className="text-sm text-slate-700 leading-snug break-words min-w-0">
            {item}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default RoadmapCard;
