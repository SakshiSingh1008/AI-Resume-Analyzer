import SkillChip from "./SkillChip";

function SkillGapCard({ analysis }) {
  const renderSkill = (skill) => {
    if (typeof skill === "string") return skill;
    if (typeof skill === "object" && skill !== null) {
      return skill.skill || skill.name || skill.value || JSON.stringify(skill);
    }
    return String(skill);
  };

  const matched = analysis?.matchedSkills ?? [];
  const missing = analysis?.missingSkills ?? [];

  return (
    <div className="space-y-4 min-w-0">
      <div>
        <p className="text-xs font-semibold text-emerald-600 mb-1.5">
          Matched ({matched.length})
        </p>
        <div className="flex flex-wrap gap-1.5">
          {matched.length ? (
            matched.map((skill, index) => (
              <SkillChip
                key={`matched-${index}`}
                skill={renderSkill(skill)}
                type="matched"
              />
            ))
          ) : (
            <span className="text-xs text-slate-400">None detected</span>
          )}
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold text-rose-600 mb-1.5">
          Missing ({missing.length})
        </p>
        <div className="flex flex-wrap gap-1.5">
          {missing.length ? (
            missing.map((skill, index) => (
              <SkillChip
                key={`missing-${index}`}
                skill={renderSkill(skill)}
                type="missing"
              />
            ))
          ) : (
            <span className="text-xs text-slate-400">Full coverage</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default SkillGapCard;
