import { TECH_SKILLS } from "./skills.js";

const aliases = {
  "react.js": "React",
  reactjs: "React",

  nodejs: "Node.js",
  "node js": "Node.js",

  express: "Express.js",
  expressjs: "Express.js",

  "rest apis": "REST API",
  "rest api": "REST API",

  tailwind: "Tailwind CSS",

  github: "Git",

  postgres: "PostgreSQL",

  ml: "Machine Learning",

  nlp: "NLP",
};

export function extractSkills(text) {
  let normalized = text.toLowerCase();

  for (const [alias, canonical] of Object.entries(aliases)) {
    normalized = normalized.replaceAll(alias, canonical.toLowerCase());
  }

  const found = [];

  TECH_SKILLS.forEach((skill) => {
    const skillLower = skill.toLowerCase();

    if (normalized.includes(skillLower)) {
      found.push(skill);
    }
  });

  return [...new Set(found)];
}
