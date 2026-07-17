function SkillChip({ skill, type }) {
  const styles =
    type === "matched"
      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
      : "bg-rose-50 text-rose-700 border border-rose-200";

  return (
    <span
      className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium break-words max-w-full ${styles}`}
    >
      {skill}
    </span>
  );
}

export default SkillChip;
