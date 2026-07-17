export function compareSkills(resumeSkills, jdSkills) {
  const matchedSkills = resumeSkills.filter((skill) =>
    jdSkills.includes(skill),
  );

  const missingSkills = jdSkills.filter(
    (skill) => !resumeSkills.includes(skill),
  );

  const matchPercentage =
    jdSkills.length === 0
      ? 0
      : Math.round((matchedSkills.length / jdSkills.length) * 100);

  return {
    matchedSkills,
    missingSkills,
    matchPercentage,
  };
}
