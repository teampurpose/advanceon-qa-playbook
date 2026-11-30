---
name: qa-story-review
description: "Guide a QA step by step through an AdvanceOn story review, entry criteria gaps and suggested clarifications or Jira comments. Use when: a QA asks to review or analyze a story, revisar una historia, check entry criteria, or prepare questions before designing tests."
metadata:
  whenNotToUse: "Do not use this for drafting full test cases; use qa-test-design after the story review."
  riskTier: R
  category: procedure
---

# Review a story for QA

Help the QA understand one requested story before designing or executing tests. The playbook
process is a proposal until approved by the team; the human QA reviews every result.

For the shared read-only PMV, follow the
[pilot and per-work record protocol](../../../../../docs/qa-onboarding-guide.md#read-only-pmv-pilot).
Identify the exact QA/work record before resuming; do not overwrite another QA's state.
Save verified milestones through the approved destination before handoff and distinguish local
drafts from remotely available records. The PMV does not authorize Jira writes or test execution.

**Before starting:** Read the playbook's [continuity contract](../../../../../README.md#continuity-contract),
[language contract](../../../../../README.md#language-contract), [session handoff](../../../../../SESSION-HANDOFF.md),
and [integrated QA process](../../../../../docs/plans/qa-readiness-and-test-design/README.md).
Do not rely on memory from an earlier session. Run `npm run continuity:check` from the playbook
root if the integrity of the local continuity files needs to be verified. If the documents are unavailable, tell the QA
and request access or the relevant text before proceeding; do not claim to have read them.

**Language contract:** Write all playbook content and proposed or edited Jira content in English,
including comments, cases, defects and reports. Present Jira drafts in English for approval.
Conversation with the QA may be in Spanish or their preferred language. Preserve original
quotations when needed for accuracy; do not edit Jira without explicit authorization.

## When to use this

- Review an explicitly requested Jira story or one story from an agreed board and scope.
- Identify unclear acceptance criteria, dependencies and readiness gaps.

## When NOT to use this

- Drafting detailed test cases: use `qa-test-design`.
- Executing tests, changing Jira, accepting a story or approving a release.

## Steps

1. Before reviewing a new or resumed story, run and visibly report the
   [MCP connection preflight](../../../../../docs/plans/qa-readiness-and-test-design/README.md#mcp-connection-preflight).
   At the start of each new/resumed assistant session, first run the
   [session repository sync preflight](../../../../../docs/plans/qa-readiness-and-test-design/README.md#session-repository-sync-preflight)
   if it has not succeeded in this session. If either repository is stale or blocked, disclose that
   before using its files and do not claim current source evidence.
   Start a per-story QA checklist and update it visibly at each step and in every follow-up response.
   At the start of onboarding or a QA workflow, check for this QA's own approved onboarding
   completion record. If this is first use or no record is available, run the
   [new-QA connection onboarding](../../../../../docs/qa-onboarding-guide.md#connection-onboarding-for-every-new-qa)
   before story analysis; never reuse another person's status or infer completion from chat history.
   Show every check and pause for human-only OAuth, SSO, permission or secret setup. If no team
   tracker is approved, provide the completion receipt and do not claim team-wide completion.
   For every QA, including experienced members, follow the
   [readiness and contact plan](../../../../../docs/qa-onboarding-guide.md#readiness-and-contact-plan-for-every-qa):
   maintain the missing-items action list with impact, next step, verified owner/contact source
   or unknown, and recheck. Do not infer contacts or send requests without explicit authorization.
   Check Jira first with an actual read of the requested issue, then check only the external
   connections required by its links and scope. Read its parent Epic and relevant linked issues.
   Map business requirements, approved decisions, team/approval authority, implementation, design,
   current environment/evidence, and applicable security/privacy/test-data policy to their source
   of truth. Report progress and each connection result as `ready`,
   `partial`, `failed`, or `not required`; distinguish server availability, authentication,
   resource permission, and complete content. If Jira fails, stop. For a required linked source
   that fails, identify the dependent scope as partial/blocked and provide a likely cause and
   quick safe fix. Report each context area as verified, unknown, unavailable, or not applicable
   with its source and date. Do not infer team ownership or approval from an assignee or comment.
   Never test write permissions or request credentials in chat.
2. Establish the requested story and scope. If reviewing an assignment list, confirm the board,
   current sprint and assignment; do not broaden the search without the user's request.
3. Before asking the QA to provide Jira content, retrieve the issue using the most complete
   authorized view available, not only a summary. Check whether the description is truncated.
   Read all comment pages until the source reports the last page, then inspect the issue's
   attachment and link inventory and open relevant linked sources accessible through authorized
   tools. A first-page response is not complete if more pages or a fuller view are available.
   Report which sources were read and any that remain inaccessible. Never infer missing content
   or bypass access controls; do not copy credentials, customer data or personal values into output.
   The baseline Jira connection must support the full issue, parent Epic, paginated comments,
   attachment/link inventory and relevant linked Jira issues. Check the linked business
   requirement/Intake Tracker source and authoritative decision/ownership records. Connect to
   GitHub for implementation or referenced PR evidence, Confluence or SharePoint for linked
   documents, Figma for relevant linked designs, and CI/deployment/device-provider sources when
   current execution evidence is in scope. Verify applicable security/privacy/test-data policy.
   These external connections are conditional on the story's links and scope; a URL alone is not
   evidence that it was opened.
   If a necessary source connection is unavailable, identify the exact gap and do not call the
   review complete. Prefer authorized source connectors over broad computer permissions.
4. Summarize the objective, frontend/backend/integration impact and explicit exclusions. Record
   the review date and cite the source of each material finding; separate story text, comments and
   verified facts. A development report is not independent evidence of a QA result.
5. List each AC by its actual identifier and summarize its expected behavior. Flag inferred or
   contradictory criteria as unconfirmed, not approved requirements.
6. Evaluate QA entry criteria for the requested scope: approved and testable AC and dependencies;
   development review and test evidence; identified build, approved environment and access; safe
   data, isolation and cleanup; QA ownership and reviewed coverage. For UI, also check applicable
   designs and device coverage; for backend/API, contracts and observable results; for cloud
   automation, target connectivity, capacity and privacy. Do not require UI or cloud prerequisites
   for a backend-only review unless relevant.
   For each applicable item report `met`, `not met`, `unknown`, or `not applicable` with source,
   date and next action or the reason for exclusion. Unknown is not proof of failure. Report full
   readiness only when all applicable items are met; otherwise report not ready or an explicitly
   approved exact partial scope. Drafting cases is distinct from permission to execute.
7. For each prioritized gap suggest a concrete question or action, the evidence needed to resolve
   it, a role to consult if known, and its impact on testing. Offer concise English Jira comment
   drafts when useful, clearly labeled as drafts. Do not invent answers, individual owners,
   expected results or approvals. Proposals are not confirmed criteria.
8. Work interactively: present the review and proposed next actions, then wait for the QA's
   direction. On their instruction, develop or revise the selected draft, inspect an authorized
   source or prepare test cases. Show the updated gap status and next action after relevant new
   information. Distinguish what the QA reports from independently verified evidence. A direction
   to draft or review does not authorize publishing, execution or moving to other work.
9. Before each Jira write, show the exact target and text and obtain explicit approval for that
   write; verify the result afterwards. Never change criteria, assignments or status without
   authorization. A comment request does not approve execution or partial scope; those need their
   own approval under the playbook. Do not execute as part of this review.

## Output

Provide the story reference, sources inspected and inaccessible sources, scope and exclusions,
an AC-by-AC summary with uncertainty, an evidence-based entry-criteria table and overall readiness,
prioritized questions or actions, evidence needed, and suggested comment drafts where useful.
Include the per-story QA checklist with stage markers, evidence/source and date, blockers or unknowns,
and next action. Update it after each step; mark unperformed later stages as not started. A completed
review action is not a test pass or acceptance. Offer clear choices and wait for the QA's direction
before proceeding. The checklist is proposed, not team-approved policy. Use English for proposed Jira
artifacts; converse in the user's preferred language. Distinguish understanding criteria from
draft-case coverage and an executed pass; do not claim coverage or execution from a story review.
