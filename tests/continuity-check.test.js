import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { validateContinuity } from "../scripts/continuity-check.js";

test("the current playbook passes continuity validation", () => {
  const root = path.resolve(import.meta.dirname, "..");
  const result = validateContinuity(root);
  assert.equal(result.ok, true, result.errors.join("\n"));
});

test("continuity validation reports missing required files", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qa-continuity-"));
  const result = validateContinuity(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.startsWith("Missing required file:")));
});

test("continuity validation requires MCP preflight and per-story checklist guidance", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qa-continuity-preflight-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));

  const sourceRoot = path.resolve(import.meta.dirname, "..");
  const requiredPaths = [
    "README.md",
    "SESSION-HANDOFF.md",
    "docs/qa-onboarding-guide.md",
    "docs/plans/qa-readiness-and-test-design/README.md",
    "scripts/sync-dependent-repos.js",
    ".teampurpose/plugins/advanceon-qa/skills/qa-story-review/SKILL.md",
    ".teampurpose/plugins/advanceon-qa/skills/qa-test-design/SKILL.md",
  ];

  for (const relativePath of requiredPaths) {
    const sourcePath = path.join(sourceRoot, relativePath);
    const targetPath = path.join(root, relativePath);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.copyFileSync(sourcePath, targetPath);
  }

  const processPath = path.join(
    root,
    "docs/plans/qa-readiness-and-test-design/README.md",
  );
  const onboardingPath = path.join(root, "docs/qa-onboarding-guide.md");
  const qaProcess = fs.readFileSync(processPath, "utf8");
  fs.writeFileSync(
    processPath,
    qaProcess
      .replace("#### Session repository sync preflight", "#### Repository sync")
      .replace("#### MCP connection preflight", "#### Source checks")
      .replace("#### Repository-specific connection routes", "#### Repo routes")
      .replace("#### Per-story QA progress checklist", "#### Tracking"),
  );
  const onboardingGuide = fs.readFileSync(onboardingPath, "utf8");
  fs.writeFileSync(
    onboardingPath,
    onboardingGuide
      .replace("## Connection onboarding for every new QA", "## First-day setup")
      .replace("### Readiness and contact plan for every QA", "### Preparation")
      .replace("#### Readiness action list", "#### Actions")
      .replace("#### Contact lookup guide", "#### Contacts"),
  );

  for (const skillPath of [
    ".teampurpose/plugins/advanceon-qa/skills/qa-story-review/SKILL.md",
    ".teampurpose/plugins/advanceon-qa/skills/qa-test-design/SKILL.md",
  ]) {
    const filePath = path.join(root, skillPath);
    const content = fs.readFileSync(filePath, "utf8");
    fs.writeFileSync(
      filePath,
      content
        .replace("session repository sync preflight", "repository refresh")
        .replace("MCP connection preflight", "source checks")
        .replace("new-QA connection onboarding", "initial access")
        .replace("per-story QA checklist", "story progress summary")
        .replace("#readiness-and-contact-plan-for-every-qa", "#preparation"),
    );
  }

  const result = validateContinuity(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes("session repository sync preflight")));
  assert.ok(result.errors.some((error) => error.includes("MCP connection preflight")));
  assert.ok(result.errors.some((error) => error.includes("new-QA connection onboarding")));
  assert.ok(result.errors.some((error) => error.includes("repository-specific connection routes")));
  assert.ok(result.errors.some((error) => error.includes("new-QA connection checklist")));
  assert.ok(result.errors.some((error) => error.includes("per-story QA progress checklist")));
  assert.ok(result.errors.some((error) => error.includes("per-story QA checklist")));
  assert.ok(result.errors.some((error) => error.includes("Readiness and contact plan for every QA")));
  assert.ok(result.errors.some((error) => error.includes("Readiness action list")));
  assert.ok(result.errors.some((error) => error.includes("Contact lookup guide")));
  assert.ok(result.errors.some((error) => error.includes("skill does not require the readiness and contact plan")));
});
