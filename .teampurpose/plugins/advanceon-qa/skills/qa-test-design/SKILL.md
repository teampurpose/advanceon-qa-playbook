---
name: qa-test-design
description: "Propose test scope, platforms and traceable manual cases for a reviewed AdvanceOn story. Use when: a QA asks to classify frontend, backend, iOS or Android coverage, draft test cases, crear casos de prueba, map acceptance criteria to scenarios, or identify uncovered cases."
metadata:
  whenNotToUse: "Do not use this to execute tests, change Jira, or automate an unreviewed story."
  riskTier: R
  category: procedure
---

# Design manual test cases

Draft cases for a human QA reviewer. A case definition is not a test execution, an acceptance
decision or an automated test.

For the shared read-only PMV, follow the
[pilot and per-work record protocol](../../../../../docs/qa-onboarding-guide.md#read-only-pmv-pilot).
Identify the exact QA/work record and draft version before resuming; do not overwrite another
QA's state. Save verified milestones through the approved destination before handoff and
distinguish local drafts from remotely available records. The PMV stops at reviewed drafts.

**Before starting:** Read the playbook's [continuity contract](../../../../../README.md#continuity-contract),
[language contract](../../../../../README.md#language-contract), [session handoff](../../../../../SESSION-HANDOFF.md),
and [integrated QA process](../../../../../docs/plans/qa-readiness-and-test-design/README.md).
Do not rely on memory from an earlier session. Run `npm run continuity:check` from the playbook
root if the integrity of the local continuity files needs to be verified. If the documents are unavailable, tell the QA
and request access or the relevant text before proceeding; do not claim to have read them.

**Language contract:** Write all playbook content and proposed or edited Jira content in English,
including test titles, preconditions, steps, expected results, comments, defects and reports.
Present Jira drafts in English for approval. Conversation with the QA may be in Spanish or their
preferred language. Preserve original quotations when needed for accuracy; do not edit Jira
without explicit authorization.

## When to use this

- Turn a reviewed story and observable expectations into manual case drafts.
- Map acceptance criteria to scenarios and expose gaps before requesting Jira changes.

## When NOT to use this

- Initial story triage: use `qa-story-review`.
- Running tests, creating Jira records, approving a story or implementing automation.

## Steps

1. Before designing cases for a new or resumed story, confirm the MCP connection preflight in the
   [integrated QA process](../../../../../docs/plans/qa-readiness-and-test-design/README.md#mcp-connection-preflight)
   is complete for the current session and start/update the per-story QA checklist in each response.
   At the start of a new/resumed assistant session, first run the
   [session repository sync preflight](../../../../../docs/plans/qa-readiness-and-test-design/README.md#session-repository-sync-preflight)
   if it has not succeeded in this session. If a required source checkout is stale or blocked, do
   not present its contents as current; explain the blocker and next safe action.
   At onboarding or first use, check for this QA's own approved completion record; if missing,
   complete the [new-QA connection onboarding](../../../../../docs/qa-onboarding-guide.md#connection-onboarding-for-every-new-qa)
   before story analysis or case design. Never reuse another person's status or infer completion
   from chat history. Show every check, pause for human-only access setup, and provide a completion
   receipt if no approved team tracker exists.
   If not, run the preflight first. Do not draft expectations dependent on inaccessible required
   content; mark that scope blocked. With QA direction, draft only independent scope supported
   by accessible sources and label the review partial. Confirm the
   [readiness and contact plan](../../../../../docs/qa-onboarding-guide.md#readiness-and-contact-plan-for-every-qa)
   is applied for new and experienced QAs; maintain missing actions, verified contacts or
   unknowns and recheck results without sending requests automatically. Confirm the
   story's business requirement, relevant approved decisions, team/approval authority, current
   implementation evidence, and applicable design, environment, security/privacy and test-data
   sources have been checked or explicitly marked unknown/not applicable with reasons.
2. Identify the story, reviewed scope, actual AC identifiers, sources and confirmed expectations.
   If a criterion is inferred, contradictory or inaccessible, record it as unconfirmed; do not
   invent outcomes. Cases can be drafted before execution prerequisites are ready.
3. Before drafting, propose a per-behavior or per-AC scope: affected surface (frontend, backend or
   integration), test level, justified test types and applicable platforms. For UI distinguish
   iOS/Android, native/hybrid/mobile web or desktop, browser and physical/virtual scope as known.
   Record the evidence, rationale and unknowns; do not treat a platform as not applicable solely
   for lack of information. Backend checks need no device unless the flow requires it. Consider
   existing developer evidence, but do not claim a QA result or duplicate lower-level assertions
   through UI unnecessarily.
4. Present the proposed scope, scenario titles and AC mapping, and wait for the QA to choose
   whether to refine it or draft cases. Choose functional, negative, boundary, regression,
   accessibility, privacy/security or other scenarios as justified by criteria and risk.
   Separate cases when objective, starting conditions or meaningful outcome differs.
   When minimizing case count, group checks with the same objective and attach analytics/privacy
   checks to the action that triggers them. Preserve every width, boundary and starting-state
   variant with an independent result; fewer case definitions do not mean fewer checks.
   Reuse one definition across required Android/iOS platforms rather than duplicating Tests,
   while recording each platform/build/device/OS and variant separately. Preview does not replace
   mobile execution. Check existing linked Tests before proposing new records to avoid duplicates.
5. For each requested draft, supply an English title in the existing Jira Test pattern, story/AC,
   objective, surface/level/type and applicable platform, objective preconditions, safe test-data
   references, exclusions and open questions. Use a table with `Steps`, `Step description`, and
   `Expected results`, matching an observable expectation to each action. Mark unknowns and
   expectations based on inferred AC as unconfirmed; never invent them. Include cleanup if needed.
   Explain cache expiry and device mismatch in plain language, including how to establish a real
   trigger and what remains undefined. A second device with no cache is not a mismatch test.
6. Present the drafts and an AC-to-case map labeled covered by a draft, partially covered, or
   blocked, with reasons and missing information. Draft coverage does not mean the criterion passed.
   Wait for QA review and direction before further work.
7. Identify missing access, approved environment/build, safe data, reset or other execution
   prerequisites. Do not execute with missing prerequisites unless the confirmed responsible
   person explicitly approves the exact safe subset.
8. Suggest automation candidates only when the scenario has regression value and a suitable level;
   note unverified stability, repeatable data, cleanup and ownership. Do not claim it is ready or
   implemented.

## Output and boundaries

Present the per-story checklist with current stage markers, evidence, missing information and next
action, then the proposed scope and case titles, requested drafts, AC map, gaps and questions for QA
review. Update the checklist after each step; a completed design action is not an execution pass or
acceptance. Use `test
data` and do not include credentials, real customer data or personal values. Confirm the official
case system before creating records; show the exact target and content before any Jira write,
obtain separate explicit approval for each write and verify it afterwards. Record execution
results and actual build/platform separately; a case draft does not imply execution.
