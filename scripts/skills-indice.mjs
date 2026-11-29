#!/usr/bin/env node
/** Regenera public/skills/index.json y los .md de cada skill a partir de
 *  BUILTIN_SKILLS (src/lib/forja/skills-data.ts). Es el espejo «publicado» del
 *  catálogo que el test catalogo-skills.test.ts valida. */
import { mkdirSync, writeFileSync } from "node:fs";
import { BUILTIN_SKILLS } from "../src/lib/forja/skills-data.ts";

const DIR = "public/skills";
mkdirSync(DIR, { recursive: true });

const skills = BUILTIN_SKILLS.map((s) => ({
  id: s.id,
  name: s.name,
  description: s.description,
  icon: s.icon || "🧩",
  url: `/skills/${s.id}.md`,
  kinds: s.kinds,
}));

for (const s of BUILTIN_SKILLS) {
  const md = `# ${s.name}\n\n${s.description}\n\n## Instrucciones\n\n${s.instructions.trim()}\n`;
  writeFileSync(`${DIR}/${s.id}.md`, md, "utf8");
}

writeFileSync(`${DIR}/index.json`, JSON.stringify({ skills }, null, 2) + "\n", "utf8");
console.log(`public/skills: ${skills.length} skills escritas`);
