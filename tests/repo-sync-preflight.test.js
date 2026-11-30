import assert from "node:assert/strict";
import test from "node:test";

import { syncRepo } from "../scripts/sync-dependent-repos.js";

test("repo sync never pulls a dirty worktree", () => {
  const calls = [];
  const git = (repoPath, args) => {
    calls.push(args);
    if (args[0] === "rev-parse" && args[1] === "--show-toplevel") return repoPath;
    if (args[0] === "remote") return "https://github.com/teampurpose/advanceon.git";
    if (args[0] === "status") return " M local-change";
    throw new Error(`Unexpected git command: ${args.join(" ")}`);
  };

  const result = syncRepo({
    repoName: "advanceon",
    repoPath: "/repos/advanceon",
    exists: () => true,
    git,
  });

  assert.deepEqual(result, { status: "blocked", reason: "worktree_dirty" });
  assert.equal(calls.some(([command]) => command === "pull"), false);
});

test("repo sync fast-forwards the configured origin branch", () => {
  let pulled = false;
  const calls = [];
  const git = (repoPath, args) => {
    calls.push(args);
    if (args[0] === "rev-parse" && args[1] === "--show-toplevel") return repoPath;
    if (args[0] === "remote") return "https://github.com/teampurpose/advanceon.git";
    if (args[0] === "status") return "";
    if (args[0] === "branch") return "main";
    if (args[0] === "rev-parse" && args[1] === "--abbrev-ref") return "origin/main";
    if (args[0] === "rev-parse" && args[1] === "--short") {
      return pulled ? "def5678" : "abc1234";
    }
    if (args[0] === "pull") {
      pulled = true;
      return "Fast-forward";
    }
    throw new Error(`Unexpected git command: ${args.join(" ")}`);
  };

  const result = syncRepo({
    repoName: "advanceon",
    repoPath: "/repos/advanceon",
    exists: () => true,
    git,
  });

  assert.deepEqual(result, {
    status: "ready",
    result: "updated",
    branch: "main",
    before: "abc1234",
    after: "def5678",
  });
  assert.ok(calls.some((args) => args.join(" ") === "pull --ff-only"));
});

test("repo sync reports missing GitHub authentication without exposing git output", () => {
  const git = (_repoPath, args) => {
    if (args[0] === "rev-parse" && args[1] === "--show-toplevel") return "/repos/engineering";
    if (args[0] === "remote") return "git@github.com:teampurpose/engineering.git";
    if (args[0] === "status") return "";
    if (args[0] === "branch") return "develop";
    if (args[0] === "rev-parse" && args[1] === "--abbrev-ref") return "origin/develop";
    if (args[0] === "rev-parse" && args[1] === "--short") return "abc1234";
    if (args[0] === "pull") {
      const error = new Error("could not read Username");
      error.stderr = Buffer.from("fatal: could not read Username for '<private-url>'");
      throw error;
    }
    throw new Error(`Unexpected git command: ${args.join(" ")}`);
  };

  const result = syncRepo({
    repoName: "engineering",
    repoPath: "/repos/engineering",
    exists: () => true,
    git,
  });

  assert.deepEqual(result, {
    status: "blocked",
    reason: "github_auth_required",
    branch: "develop",
    commit: "abc1234",
  });
  assert.equal(JSON.stringify(result).includes("private-url"), false);
});
