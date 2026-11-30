import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const requiredFiles = [
  "README.md",
  "SESSION-HANDOFF.md",
  "docs/qa-onboarding-guide.md",
  "docs/plans/qa-readiness-and-test-design/README.md",
  "scripts/sync-dependent-repos.js",
  ".teampurpose/plugins/advanceon-qa/skills/qa-story-review/SKILL.md",
  ".teampurpose/plugins/advanceon-qa/skills/qa-test-design/SKILL.md",
];

export function validateContinuity(root) {
  const missing = requiredFiles.filter(
    (relativePath) => !fs.existsSync(path.join(root, relativePath)),
  );
  if (missing.length > 0) {
    return {
      ok: false,
      errors: missing.map((relativePath) => `Missing required file: ${relativePath}`),
    };
  }

  const handoff = fs.readFileSync(path.join(root, "SESSION-HANDOFF.md"), "utf8");
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  const qaProcess = fs.readFileSync(
    path.join(root, "docs/plans/qa-readiness-and-test-design/README.md"),
    "utf8",
  );
  const storySkill = fs.readFileSync(
    path.join(root, ".teampurpose/plugins/advanceon-qa/skills/qa-story-review/SKILL.md"),
    "utf8",
  );
  const designSkill = fs.readFileSync(
    path.join(root, ".teampurpose/plugins/advanceon-qa/skills/qa-test-design/SKILL.md"),
    "utf8",
  );
  const onboardingGuide = fs.readFileSync(
    path.join(root, "docs/qa-onboarding-guide.md"),
    "utf8",
  );
  const errors = [];

  if (!/^---\nstatus: current\n/.test(handoff)) {
    errors.push("SESSION-HANDOFF.md must declare status: current");
  }

  for (const section of [
    "## Current task",
    "## Resume procedure",
    "## Session continuity ledger",
    "## Verified evidence",
    "## Decisions",
    "## Completed",
    "## Open questions and pending work",
    "## Next action",
  ]) {
    if (!handoff.includes(section)) {
      errors.push(`SESSION-HANDOFF.md is missing section: ${section}`);
    }
  }

  for (const contract of ["## Language contract", "## Continuity contract"]) {
    if (!readme.includes(contract)) {
      errors.push(`README.md is missing section: ${contract}`);
    }
  }

  if (!qaProcess.includes("#### MCP connection preflight")) {
    errors.push("Integrated QA process is missing the MCP connection preflight");
  }
  if (!qaProcess.includes("#### Session repository sync preflight")) {
    errors.push("Integrated QA process is missing the session repository sync preflight");
  }
  if (!qaProcess.includes("#### Repository-specific connection routes")) {
    errors.push("Integrated QA process is missing repository-specific connection routes");
  }
  if (!onboardingGuide.includes("## Connection onboarding for every new QA")) {
    errors.push("QA onboarding guide is missing the new-QA connection checklist");
  }
  for (const section of [
    "### Readiness and contact plan for every QA",
    "#### Readiness action list",
    "#### Contact lookup guide",
  ]) {
    if (!onboardingGuide.includes(section)) {
      errors.push(`QA onboarding guide is missing section: ${section}`);
    }
  }
  for (const [name, content] of [
    ["README.md", readme],
    ["Integrated QA process", qaProcess],
  ]) {
    if (!content.includes("#readiness-and-contact-plan-for-every-qa")) {
      errors.push(`${name} is missing the readiness and contact plan link`);
    }
  }
  if (!qaProcess.includes("#### Per-story QA progress checklist")) {
    errors.push("Integrated QA process is missing the per-story QA progress checklist");
  }

  for (const skill of [
    ["qa-story-review", storySkill],
    ["qa-test-design", designSkill],
  ]) {
    if (!skill[1].includes("SESSION-HANDOFF.md")) {
      errors.push(`${skill[0]} skill does not reference SESSION-HANDOFF.md`);
    }
    if (!skill[1].includes("MCP connection preflight")) {
      errors.push(`${skill[0]} skill does not require the MCP connection preflight`);
    }
    if (!skill[1].includes("session repository sync preflight")) {
      errors.push(`${skill[0]} skill does not require the session repository sync preflight`);
    }
    if (!skill[1].includes("new-QA connection onboarding")) {
      errors.push(`${skill[0]} skill does not require new-QA connection onboarding`);
    }
    if (!skill[1].includes("per-story QA checklist")) {
      errors.push(`${skill[0]} skill does not require the per-story QA checklist`);
    }
    if (!skill[1].includes("#readiness-and-contact-plan-for-every-qa")) {
      errors.push(`${skill[0]} skill does not require the readiness and contact plan`);
    }
  }

  return { ok: errors.length === 0, errors };
}

const thisFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(thisFile)) {
  const root = path.resolve(path.dirname(thisFile), "..");
  const result = validateContinuity(root);

  if (result.ok) {
    console.log(
      "Continuity check passed: contracts, handoff, new-QA onboarding, repository sync, story preflight and checklist are accessible.",
    );
  } else {
    console.error("Continuity check failed:");
    for (const error of result.errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
  }
}
