export function calculateMatch(
  resumeSkills: string[],
  jdSkills: string[]
) {
  const matched = jdSkills.filter(skill =>
    resumeSkills.includes(skill)
  );

  return Math.round(
    (matched.length / jdSkills.length) * 100
  );
}