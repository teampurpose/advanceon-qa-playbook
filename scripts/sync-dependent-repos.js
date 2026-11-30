import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repositories = ["advanceon", "engineering"];

function runGit(repoPath, args) {
  return execFileSync("git", ["-C", repoPath, ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 1024 * 1024,
  }).trim();
}

function originMatches(origin, repoName) {
  try {
    let remotePath;
    if (/^https?:\/\//i.test(origin)) {
      const url = new URL(origin);
      if (url.hostname.toLowerCase() !== "github.com") return false;
      remotePath = url.pathname.replace(/^\/|\/$/g, "");
    } else {
      const sshMatch = origin.match(/^(?:git@github\.com:|ssh:\/\/git@github\.com\/)(.+)$/i);
      if (!sshMatch) return false;
      remotePath = sshMatch[1];
    }

    return remotePath.replace(/\.git$/i, "").toLowerCase() === `teampurpose/${repoName}`;
  } catch {
    return false;
  }
}

function classifyPullFailure(error) {
  const output = `${error?.stdout ?? ""}\n${error?.stderr ?? ""}\n${error?.message ?? ""}`
    .toLowerCase();
  if (
    /could not read username|terminal prompts disabled|authentication failed|could not read password|permission denied \(publickey\)/.test(
      output,
    )
  ) {
    return "github_auth_required";
  }
  if (/not possible to fast-forward|divergent branches|diverging/.test(output)) {
    return "branches_diverged";
  }
  return "git_pull_failed";
}

export function syncRepo({
  repoName,
  repoPath,
  exists = fs.existsSync,
  git = runGit,
}) {
  if (!repositories.includes(repoName)) {
    return { status: "blocked", reason: "unknown_repository" };
  }
  if (typeof repoPath !== "string" || !path.isAbsolute(repoPath) || !exists(repoPath)) {
    return { status: "blocked", reason: "repository_path_missing_or_invalid" };
  }

  const root = path.resolve(repoPath);
  try {
    const actualRoot = path.resolve(git(root, ["rev-parse", "--show-toplevel"]));
    if (actualRoot !== root) return { status: "blocked", reason: "path_is_not_repository_root" };

    const origin = git(root, ["remote", "get-url", "origin"]);
    if (!originMatches(origin, repoName)) {
      return { status: "blocked", reason: "unexpected_origin" };
    }

    if (git(root, ["status", "--porcelain", "--untracked-files=normal"]) !== "") {
      return { status: "blocked", reason: "worktree_dirty" };
    }

    const branch = git(root, ["branch", "--show-current"]);
    if (!branch) return { status: "blocked", reason: "detached_head" };

    let upstream;
    try {
      upstream = git(root, [
        "rev-parse",
        "--abbrev-ref",
        "--symbolic-full-name",
        "@{u}",
      ]);
    } catch {
      return { status: "blocked", reason: "origin_upstream_missing", branch };
    }
    if (!upstream.startsWith("origin/")) {
      return { status: "blocked", reason: "origin_upstream_missing", branch };
    }

    const before = git(root, ["rev-parse", "--short", "HEAD"]);
    try {
      git(root, ["pull", "--ff-only"]);
    } catch (error) {
      return {
        status: "blocked",
        reason: classifyPullFailure(error),
        branch,
        commit: before,
      };
    }

    const after = git(root, ["rev-parse", "--short", "HEAD"]);
    if (git(root, ["status", "--porcelain", "--untracked-files=normal"]) !== "") {
      return {
        status: "blocked",
        reason: "worktree_changed_after_pull",
        branch,
        commit: after,
      };
    }

    return {
      status: "ready",
      result: before === after ? "up_to_date" : "updated",
      branch,
      before,
      after,
    };
  } catch {
    return { status: "blocked", reason: "git_check_failed" };
  }
}

function loadConfiguration(configPath) {
  if (!fs.existsSync(configPath)) return null;
  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  return config;
}

function main() {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const configPath = path.join(root, ".qa-preflight-repos.json");
  let config;
  try {
    config = loadConfiguration(configPath);
  } catch {
    console.error("[repos] blocked: local repo-path configuration is invalid.");
    process.exitCode = 1;
    return;
  }
  if (!config) {
    console.error("[repos] blocked: create .qa-preflight-repos.json with both local repo paths.");
    process.exitCode = 1;
    return;
  }

  let allReady = true;
  for (const repoName of repositories) {
    const result = syncRepo({ repoName, repoPath: config[repoName] });
    if (result.status !== "ready") {
      allReady = false;
      console.error(`[${repoName}] blocked: ${result.reason}.`);
      continue;
    }

    if (result.result === "updated") {
      console.log(`[${repoName}] updated ${result.branch}: ${result.before} -> ${result.after}.`);
    } else {
      console.log(`[${repoName}] up to date on ${result.branch} at ${result.after}.`);
    }
  }

  if (!allReady) process.exitCode = 1;
}

const thisFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(thisFile)) {
  main();
}
