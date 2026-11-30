---
status: planned
summary: Integrated English QA process from development and manual acceptance to Appium automation on Sauce Labs physical devices and release evidence.
---

# AdvanceOn QA Process

_Updated: 2026-11-09. Proposed operating process, not approved team policy. Proposed accountable owner: QA Lead, to be confirmed._

Follow the [language contract](../../../README.md#language-contract): write playbook and Jira
content in English, while conversation with the QA may be in their preferred language. Follow the
[continuity contract](../../../README.md#continuity-contract) at the start of each session.

## 1. One Process, Not a Parallel Workflow

This document describes a proposed QA lifecycle, not established team policy. Its read-only
pilot covers intake, source checks, readiness and case drafts; later stages are background only.

This is the operational entry point for the read-only pilot. The broader lifecycle described
below is proposed background only; execution, acceptance, automation and release are outside
the PMV. The historical supporting analysis, tracker and visual map are not included in this copy.

The [AON-271 pilot proposal](./pilot-aon-271.md) contains six consolidated manual Test drafts,
required Android/iOS coverage, Jira field/link proposals and unresolved expectations. It is a
local review artifact, not published Tests, execution evidence or team approval.

Before distributing the first review/design PMV, use the
[read-only pilot startup and pause/resume experiment](../../qa-onboarding-guide.md#read-only-pmv-pilot).
Its per-work record protocol prevents using one local handoff as a shared multi-QA queue.
Publishing and automatic cloud persistence are not implemented by these instructions.

**Pilot boundary:** The earlier Appium prototype and its reports are not included in this copy.
No prior execution is evidence that this PMV, a product build or either mobile platform passed.
This draft does not grant access or approve team policy.

| Existing process element | Integration |
|---|---|
| Story review and entry criteria | Retained; add the development/CI evidence and precise build handoff. |
| Feature QA owner and backup | Retained; add automation maintenance, UAT, release and provider owners. |
| Manual Test and linked defect | Retained; capture physical device/OS/browser and distinguish case definition from execution. |
| QA recommendation | Retained; business acceptance remains a separate explicit decision. |
| Automation candidate | Retained; accepted, stable UI journeys move to the proposed Appium/RDC backlog. |
| QA-owned repository and workflow | Retained; no product source or product CI changes. |
| Playwright local/Sauce proof | Historical only; replace the pending implementation path with Appium/WebdriverIO on RDC. |
| Reporting and operations | Add full traceability, first-attempt results, failure categories, release evidence and feedback. |

## 2. End-to-End Flow

```mermaid
flowchart TD
    R[Refine AC, design and risk] --> DEV[Development, lower-level tests and PR review]
    DEV --> BUILD[Existing product CI/BVT and identified dev build]
    BUILD --> INTAKE[Confirm story, scope and QA owner]
    INTAKE --> STRATEGY[Propose test layers, types and applicable platforms]
    STRATEGY --> DESIGN[QA reviews strategy and directs case drafting]
    DESIGN --> READY{Entry criteria complete?}
    READY -->|No| GAP[Record gaps; request exact partial-scope approval or wait]
    GAP -->|Explicit safe partial approval| PART[Execute approved subset; disclose uncovered AC]
    PART --> GAP
    GAP -->|Readiness resolved| READY
    READY -->|Yes| MAN[Execute reviewed cases and applicable exploratory checks]
    MAN --> RESULT{Agreed coverage passes?}
    RESULT -->|No| FIX[Linked defect or blocker; fix and retest]
    FIX --> BUILD
    RESULT -->|Yes| QA[QA evidence and recommendation]
    QA --> UAT[Human business acceptance on identified build]
    UAT --> SELECT{Accepted, stable and valuable for regression?}
    SELECT -->|Yes| AUTO[Reviewed Appium/WebdriverIO tests in QA repo]
    AUTO --> RDC[Sauce physical Android/Chrome and iPhone/Safari]
    RDC --> TRIAGE[Private evidence, failure triage and maintenance]
    SELECT -->|No| KEEP[Keep manual or resolve acceptance gaps]
    UAT --> RELEASE[Human release assessment; no automatic acceptance]
    TRIAGE --> RELEASE
    RELEASE --> USE[Authorized operations and user feedback]
    USE --> R
```

These are process steps, not newly created Jira statuses. Confirm the authoritative Jira/GitHub board and permitted transitions before mapping them. `READY-FOR-QA`, `QA-IN-PROGRESS` and `READY-FOR-ACCEPTANCE` were observed; this document does not authorize transitions.

Developer unit/component/API tests and existing regression run during development. The manual-verification/UAT gate applies to promoting new maintained UI journeys, not to all automation. New automation is not universally required before release: the release owner must explicitly decide whether any missing coverage is acceptable.

## 3. Development and Build Handoff

| Gate | Required evidence | Decision owner to confirm |
|---|---|---|
| Requirements ready | Measurable approved AC; role/tier rules; applicable designs, API contracts, loading/empty/error states; dependencies and risk. QA reviews testability early. | Product, with Engineering/QA and Security for sensitive changes. |
| Development reviewed | PR linked to the requirement; appropriate unit/component/API results; review and existing CI/BVT evidence; known limitations and configuration changes. | Engineering. QA does not modify product source or workflows. |
| Build available | Exact approved dev URL, build/commit, deployment time, backend/API versions, flags, sandbox dependencies, safe account/data/reset references and known issues. | Engineering / Environment Owner. |
| QA ready | Scope, owner, case coverage, design access, physical-device matrix, safe data, permissions and observable expected outcomes confirmed. | QA Lead. A merged PR or status alone is not readiness. |

Changes to code, AC, APIs, flags, data or device scope require impact assessment. Rerun affected checks and identify the new build; do not combine incompatible historical results into a complete pass.

## 4. Story Intake and Readiness

Default intake remains the active sprint and current QA assignment. Verify actual sprint membership; an earlier sprint in history, assignment alone or `READY-FOR-QA` alone does not include a story. Expand scope only when explicitly requested. Report unknown sprint/assignee instead of inferring it.

An explicitly requested story may be reviewed individually without first establishing a wider
assignment list. Record its observed status and scope; do not infer active-sprint membership or
readiness from the request or status.

```jql
project = AON AND assignee = currentUser() AND issuetype = "User story" AND sprint in openSprints() ORDER BY key ASC
```

Inspect the full story, AC, comments, links and linked work items. A development clarification is not proof of QA preparation. Check that designs open and correspond to the current screens/AC; a URL alone is insufficient. Confirm VPN/connectivity and reload before treating a Jira `403 Page access forbidden` as lack of permission.

Before requesting story content from the QA, retrieve the issue with the most complete authorized
view available rather than stopping at a summary. Check truncation indicators; read every page of
comments until the source reports the last page; inspect the attachment and link inventory and open
relevant sources available through authorized tools. A summary or first-page response is not a
complete review when a fuller view or later page is available. If a response is truncated, try
available detailed views and pagination before asking the QA to copy content or grant access.
Distinguish a tool output limit from missing Jira permissions. Report exactly which sections,
comments, attachments and linked sources were read and which remain unavailable. Never reconstruct
missing content or bypass permissions; if no authorized view provides it, explain the limitation
and the specific access or text needed.

#### Required source connections for story review

Use authorized read operations; do not write to Jira as part of review.

| Connection | Required capability / when it is needed | If unavailable |
|---|---|---|
| Jira / Atlassian for the story's site | Baseline for every review: read the complete story, parent Epic, relevant linked issues, fields, comments through the final page, attachments and link inventory. Inspect project/board/sprint context when the question depends on current assignment or workflow. | Do not call the review complete. Name the missing capability or item and request the narrowest approved access or source text. |
| Business requirements / product source of truth | Normally required when the story traces to a BR/FR, product goal, or external requirement record. Open the linked Intake Tracker/requirements item and verify its current text/status; don't rely only on Jira's copied traceability snapshot. | Mark business scope/traceability unverified and identify the exact BR/FR or source needed. |
| Decision records / technical or product documents | Required when a behavior, architecture choice, exception, or approval depends on a decision. Read the linked approved ADR/TSD, BRD, decision log, or authoritative team record from its actual system (for example Confluence, SharePoint, or the approved repository). Separate approved decisions from proposals and meeting reports. | Mark the decision or approval unknown; do not convert comments, drafts, or an assignee into approval. |
| Team ownership / role source | Required before assigning responsibility, directing a question to a named person, or claiming who can approve. Use the approved feature-owner/backup map, team directory, or explicit decision record; Jira assignee alone is not the decision-owner map. | State that the role/person is unconfirmed and ask the QA or accountable owner; do not guess or contact/assign people. |
| GitHub / source repository | When a PR, repository, commit, implementation behavior, or code/test claim matters to scope/readiness. Read the referenced PR and relevant files/checks; independently verify status when available. | Mark the implementation evidence unavailable; do not infer merge, build, or test status from a link or comment. |
| Figma or other design source | When the story links a design relevant to affected UI behavior. Open the relevant frame/state and compare it with the story's scope. | Mark the design evidence unavailable; do not infer expected UI behavior from a URL or screenshot mention. |
| CI, deployment, Sauce Labs, or other execution-evidence source | When current build, deployment, test-run, device, or environment evidence is needed for the requested readiness/execution assessment. | Mark execution/environment evidence unknown; a ticket comment or historical report is not current independent proof. |
| Security, privacy, and test-data policy | When the story handles sensitive data, logging, authentication/authorization, or a security test. Verify the applicable policy and approved test-data source, plus the required Security/Privacy approval source. | Mark policy/approval/data readiness unknown and stop the dependent sensitive test; don't invent a policy or use real customer data. |

The source connections are conditional beyond Jira, but business traceability, decision context
and ownership must be assessed for every story; report `not applicable` only with a scope-based
reason. Use the source of truth linked by the project, not a similarly named source from another
program. A URL, an available MCP server, or a successful OAuth handshake does not prove access to
that resource. Do not request broad desktop/computer permissions when an authorized source
connector can provide the evidence; if no suitable connector is available, state the limitation
and ask for the narrowest approved alternative.

#### Session repository sync preflight

At the beginning of every new or resumed assistant session, before using AdvanceOn or Engineering
source files, run `npm run preflight:repos` from the QA playbook root (or
`node scripts/sync-dependent-repos.js` if npm is unavailable). It uses the local, gitignored
`.qa-preflight-repos.json` to find both checkouts. Each QA sets that file once with absolute
repository roots:

```json
{
  "advanceon": "/absolute/path/to/advanceon",
  "engineering": "/absolute/path/to/engineering"
}
```

The script validates that each path is the expected `teampurpose/advanceon` or
`teampurpose/engineering` GitHub repository, has a clean worktree, and tracks an `origin` upstream.
It then runs `git pull --ff-only` on the checked-out branch. It does not change branches, merge
other branches, stash, reset, force-pull, print remote URLs, or expose Git error output that could
contain credentials. A successful pull reports only branch and before/after commit IDs.

If either checkout is missing, dirty, divergent, has no valid upstream, points to another origin,
or lacks GitHub authentication, mark repository freshness `blocked`, report the safe next step,
and do not claim the source is current. Never discard local work to make the sync pass. The human
must complete `gh auth login` and approve any repository or branch changes. Re-run the sync after
the blocker is resolved. A successful pull updates source files only; it does not refresh MCP
OAuth, AWS tokens, installed Engineering plugins or a running extension. Reload/reconnect and
perform the normal live MCP/read checks afterwards.

| Sync result | Meaning | Safe next action |
|---|---|---|
| `github_auth_required` | Git cannot authenticate to GitHub in this terminal. | The QA runs `gh auth login` in a trusted terminal, completes the browser flow, and enables Git authentication when prompted; rerun the preflight. Never paste the token or one-time code into chat. |
| `worktree_dirty` | Local tracked or untracked work exists. | Stop. The owner reviews/saves that work through their normal Git workflow, then reruns; the preflight never stashes or discards it. |
| `branches_diverged` | A fast-forward cannot safely update the current branch. | Stop and ask the repository owner to resolve the branch; do not merge or rebase automatically. |
| `repository_path_missing_or_invalid` | A local checkout path is absent or not absolute. | Correct `.qa-preflight-repos.json` to point to each repository root. |
| `unexpected_origin` | The checkout is not the expected TeamPurpose repository. | Stop and verify the clone with its owner; do not pull from an unverified remote. |
| Other blocked result | Git checks or the pull failed for another reason. | Preserve the error as blocked, inspect it without exposing credentials, and ask the owner before changing branch or remote configuration. |

This is a session-start check, not a per-story pull. Within a session, record the branch and commit
for both repositories and reuse that result for stories in that session. If a session ends, or
either repository changes during it, run the sync again before relying on those sources.

#### Repository-specific connection routes

These repositories use different MCP registration systems. Keep each source in its owning
configuration; do not copy server definitions between repositories or add duplicate entries.
The links below are the configuration and setup references, not proof that a server is connected
in the current assistant session.

| Source | AdvanceOn checkout | Engineering checkout | QA workflow |
|---|---|---|---|
| Jira / Atlassian | The AdvanceOn Dev Console registers `atlassian-mcp` from its tracked `.purpose_financial/mcp.json`; OAuth is completed by the human in VS Code. | Do not add a separate Jira server just because Engineering is open. Use the approved existing Atlassian connection. | This playbook's `.mcp.json` is a standalone read-only Atlassian option. In a multi-root session with the AdvanceOn extension, start only one Atlassian registration. Verify access to the actual site, issue, parent and linked work. |
| Business requirements / Intake Tracker | The Dev Console registers the hosted server from `.purpose_financial/mcp.json`. It needs `INTAKE_TRACKER_MCP_TOKEN` in the AdvanceOn repo's gitignored `.env.local`; the documented source is AWS Secrets Manager secret `intake-tracker-mcp-access-token-prod`, profile `intake-tracker`, region `us-east-1`. Reload VS Code after setting it, then verify a read of the linked requirement. Never paste or print the token into chat or commit it. | Not registered by Engineering's two-server plugin config. Use the owning AdvanceOn setup. | Required when a story traces to Intake Tracker requirements, goals or decisions. A missing token/resource permission makes that context unverified, not inferable. Do not run broad `./start_here.sh` setup solely for this credential; it also bootstraps dependencies, local environment and services. |
| AdvanceOn business/code reference tools | The Dev Console provides its local `advanceon-tools` stdio server from the open checkout; the repo documents it as no-network/no-credential. Verify its live status and use its read tools for business rules, API routes, schema, docs or scenario-user definitions. These are not proof of a live deployment or business approval. | Not part of Engineering's MCP config. | Use only for questions those repository sources can answer; cite the file/tool output and distinguish static source from current runtime evidence. |
| Figma | The Dev Console registers the hosted Figma MCP; the human completes OAuth. | No separate Figma server is declared by Engineering's `eng` plugin config. | Conditional on a linked/relevant design. Verify the exact file/frame and access; an OAuth success alone is insufficient. |
| Array documentation | AdvanceOn declares this separately with a token reference in its own MCP config. | Not part of Engineering's `eng` plugin config. | Conditional on a story that depends on the Array integration. Do not request or expose its token for unrelated work. |
| Organization catalog/help | Not an AdvanceOn-specific registration. | The `eng` plugin's `.teampurpose/plugins/eng/mcp.json` registers `IO Catalog` and `IO Help` through the company gateway. Use the gateway/plugin path; do not register every catalog server separately. | Conditional on company-wide standards, published capabilities or approved organization guidance. The catalog tool being present does not prove authorization to every listed resource. |
| Repository, PR and CI evidence | Read the linked AdvanceOn repository/PR/checks through the authorized GitHub connection. | Read Engineering source/PR/checks through the same authorized GitHub connection when relevant. | Confirm the exact repository and commit/PR, then read the required checks. A repository connection does not establish access to a separate Jira, Figma, runtime or deployment environment. |

AdvanceOn setup references: [MCP configuration](https://github.com/teampurpose/advanceon/blob/main/.purpose_financial/mcp.json),
[MCP connection runbook](https://github.com/teampurpose/advanceon/blob/main/.teampurpose/plugins/advanceon/skills/mcp-server-connection/SKILL.md),
and [extension install guidance](https://github.com/teampurpose/advanceon/blob/main/tools/vscode-extension/README.md).
The MCP runbook says `.purpose_financial/mcp.json` is the only registration point for that
checkout. Avoid running `./start_here.sh` solely to connect an MCP: it installs/builds the
extension and starts a broader development bootstrap. For Engineering, see its
[MCP workspace setup skill](https://github.com/teampurpose/engineering/blob/main/.teampurpose/plugins/eng/skills/mcp-workspace-setup/SKILL.md)
and [gateway MCP config](https://github.com/teampurpose/engineering/blob/main/.teampurpose/plugins/eng/mcp.json).

Do not use a server's write tools to "test" connection or permissions. The QA preflight uses
read-only calls only, even when a server also exposes write operations. OAuth, AWS SSO, local
extension installation and token storage are human-controlled setup steps; report the exact step
that remains rather than asking for credentials in chat.

#### MCP connection preflight

Run this preflight before beginning or resuming a story review or test-design workflow. It is
session-specific: `npm run continuity:check` validates local files, not MCP connectivity,
authentication or service permissions.
Run the session repository sync preflight first whenever the current session has no successful
sync result; a failed pull must not be reported as current source evidence.
Every new QA should first complete the one-time
[connection onboarding checklist](../../qa-onboarding-guide.md#connection-onboarding-for-every-new-qa).
Onboarding prepares that person's account/workstation; it does not skip this live, story-specific
preflight or imply that conditional resources are universally required. When no approved
completion record exists for the current QA, treat onboarding as incomplete and run it before
story analysis or case design. Do not reuse another person's completion receipt.
For every new or experienced QA, follow the
[readiness and contact plan](../../qa-onboarding-guide.md#readiness-and-contact-plan-for-every-qa):
show current checks and maintain the missing-items action list with safe remedies, impact,
verified owner/contact source or `unknown`, and recheck. A previous receipt is not a live check;
the list is manual unless an approved shared tracker exists.

1. **Announce the check.** Tell the QA which source connections are being checked and that checks
   use read-only operations. Show progress as each dependency is checked, for example:
   `Comprobando Jira/Atlassian (lectura del ticket)...`.
2. **Check Jira first.** Confirm the Atlassian MCP tools are available in this assistant session,
   then make a low-impact read of the requested issue using the fullest view available. Verify the
   requested key/site, description completeness and truncation indicators. Read comments page by
   page until Jira reports the final page. Inspect attachment and issue-link inventories, and read
   the parent Epic plus relevant linked Jira issues. Do not treat tool presence alone as successful
   access.
3. **Build the context map.** From the story, parent, links and requested decision, identify the
   business requirement, product goal, approved decision/documents, team/approval authority,
   implementation evidence, design, current environment/run evidence and security/privacy/test-data
   policies that actually apply. Record the authoritative source and owner role for each.
4. **Discover applicable connections.** Use that map to decide which requirements/Intake Tracker,
   GitHub, Confluence/SharePoint, team-directory/decision, Figma, CI, Sauce Labs, policy, or other
   source connections are needed. Do not require or probe unrelated connectors. Check each
   necessary connection with a read-only request against the specific linked resource.
5. **Report separate outcomes.** For every dependency, state `ready`, `partial`, `failed`, or
   `not required`, the MCP server/tool used, the safe read attempted and the evidence it returned.
   Distinguish server availability, authentication, permission to read the specific resource,
   and completeness of the returned content. `ready` means the needed resource was actually read,
   not merely that the server appeared or authenticated. Also report context coverage for business
   requirements, Jira/project links, decisions, team/authority, implementation, and current
   execution evidence as `verified`, `unknown`, `unavailable`, or `not applicable`, with source/date.
6. **Resolve or gate.** If the baseline Jira read fails, stop before reviewing or designing cases.
   If a necessary contextual source fails, mark the dependent review scope `partial` or `blocked`,
   identify the missing evidence, and give the likely cause and quickest safe resolution. Do not
   infer the missing content or present the context as complete.
7. **Build the readiness action list.** For each missing applicable item, follow the contact
   lookup guide; distinguish a verified resource owner from a candidate role. Present a draft
   request for human review, never send or grant access automatically. Recheck the resource
   before marking it ready and carry unresolved actions into the approved work record.

Use concise, actionable failure guidance:

| Observed result | Possible cause | Quick next step |
|---|---|---|
| MCP server or required tool is absent | Server is not installed, enabled, started, or exposed to this assistant session | Add/enable or start the approved server in the active Copilot session, reload its MCP tools, then rerun the read check. |
| Authentication prompt, 401, or expired-session response | OAuth is incomplete or expired | Ask the QA to complete/retry the provider's sign-in flow in its supported UI; never request a password or token in chat. |
| 403 or one project/document is unreadable | Account lacks project, issue, space, site, repository, or file permission; the wrong account/site may be active | Verify the connected account and site, then request the narrowest read permission from the resource owner. |
| Issue/comment/attachment output is incomplete or truncated | Compact view, response-size limit, missing pagination, or attachment content tool unavailable | Use the full/detail view, continue pages to the reported end, and try an authorized attachment-specific read. If still unavailable, report the exact missing part. |
| Linked URL opens no content | Stale/private link, wrong tenant, or missing provider connector/resource permission | Confirm the URL and provider, use the matching authorized connector, and ask the owner for access if needed. |
| Timeout, rate limit, or provider error | Transient service/network issue or request throttling | Retry once after a short wait; if it persists, check server output/provider status and mark the dependency unavailable rather than looping. |

Never test write permissions by creating or editing a Jira item, comment, document, or setting.
Readiness preflight does not authorize writes. If a later explicitly requested action needs write
access, verify its capability separately and obtain the exact approval required by that workflow.
Do not ask the QA for broad computer access as a default remedy; ask only for a narrowly scoped,
approved alternative when source connectors cannot provide the needed evidence.

#### Per-story QA progress checklist

For every story workflow, show and update the checklist in the response as work proceeds. It is a
visible working aid, not a Jira record. Include the evidence/source and date for completed checks,
the reason and recovery action for blockers, and the next step for unknowns. Keep process progress
separate from QA execution results, acceptance and release readiness. Do not pre-mark future,
unperformed stages as complete.

| Mark | Meaning and how to fill it |
|---|---|
| ⬜ | Not started / not checked yet. |
| 🔄 | In progress; state the current action. |
| ✅ | Check/action completed with cited evidence and date; this does not itself mean a test passed or a story was accepted. |
| ⛔ | Blocked; record the exact missing access/evidence, likely cause, quick safe fix, and confirmed owner if known. |
| ❔ | Unknown; state what evidence or decision is needed next. |
| ➖ | Not applicable; give the reason based on story scope. |

Use the stages below and expand or omit individual checks only with a reason:

1. **Connections and context:** Jira ticket/parent/links/comments/attachments; BR/FR and product goal;
   approved decisions and documents; team owner/approval source; repository/PR; applicable design,
   environment/run evidence, and security/privacy/test-data policy.
2. **Story review and readiness:** scope/exclusions; each AC and its confidence; applicable entry
   criteria; unknowns, blockers, and any explicitly approved partial scope.
3. **Test strategy and design:** affected surfaces; test levels/types/platforms; proposed scenarios
   and AC mapping; QA direction and case review.
4. **Manual execution:** separate execution approval; identified build/environment; safe data and
   reset; actual run, evidence, defects, and retest.
5. **Acceptance and release:** QA recommendation; separate business acceptance for exact build and
   scope; release decision and remaining risks.
6. **Automation and operation:** promotion decision; owner/data/cleanup; reviewed code and runs;
   first-attempt results, triage and maintenance.

Start each story's checklist from this compact template; add one row per applicable evidence item:

```text
Story / reviewed scope / as-of date:
Overall workflow progress: <n of applicable stages complete>; QA execution result: <not assessed unless actually run>

| Stage / check | Mark | Evidence/source + date | Missing evidence / next action |
|---|---|---|---|
| Connections and context | ⬜ | | |
| Story review and readiness | ⬜ | | |
| Test strategy and design | ⬜ | | |
| Manual execution | ⬜ | | |
| Acceptance and release | ⬜ | | |
| Automation and operation | ⬜ | | |
```

Update the same checklist in each response for that story. A `✅` records completed review work,
not a `PASS`; a `❔` or `⛔` must remain visible until resolved or explicitly accepted by the
appropriate human. If context or scope changes, reopen affected checks rather than carrying
forward stale completion.

Classify the change as `Frontend`, `Backend`, `Full-stack` or `QA not applicable`. Assess impact, failure likelihood, sensitive/financial data, authorization and regression scope. A Developer may recommend a second backend review; QA Lead decides coverage and reviewer allocation. A not-applicable decision needs a concrete reason and the agreed approver, not merely an absent test.

Maintain an approved `feature/Epic -> QA owner -> backup` map. Never infer ownership from a meeting, comment or name mentioned in a ticket. Confirm responsibility before mentioning or assigning someone.

### Story Review Output

Before drafting cases, present one review for the human QA to check:

1. **Story and sources:** key, title, observed status, review date, and descriptions, comments,
   links or attachments actually inspected. List sources that could not be opened.
2. **Scope:** objective, affected surfaces and explicit exclusions. Attribute statements to the
   story or a comment; a development report is not independent proof of a QA result.
3. **Criteria and gaps:** list the original AC identifiers and expectations. Flag inferred,
   ambiguous or contradictory criteria as unconfirmed, with the source of each discrepancy.
   Evaluate each applicable entry criterion using the readiness checklist below.
4. **Questions and next action:** prioritize clarifications, identify the appropriate role when
   known, and state what can be drafted versus what remains blocked. Never infer an individual
   owner or approve a partial run on someone's behalf.

For each significant gap, suggest a specific question or action, the evidence that would resolve
it, and its effect on execution. Offer concise English Jira comment drafts where useful; label
them as proposals, not approved criteria. Present the review and choices, then wait for the QA
to direct the next step. The QA may request an authorized source review, revise a draft, bring an
answer, or ask for case drafts. Reassess affected criteria using the new evidence, distinguishing
reported answers from independently verified facts, and wait again before unrelated work.
Before each Jira write, show the exact target and text and obtain separate explicit approval;
verify the write afterwards. Approval to post is not approval to execute or to use partial scope.

The review is not an execution result or an acceptance decision. Distinguish understanding an AC
from coverage by a draft case and from a passed execution. If details cannot be accessed, report
the gap rather than reconstructing them. A Jira comment or test creation remains a separate,
explicitly approved action.

### Readiness Checklist

These are proposed QA entry criteria, not a confirmed team-wide policy. For each item, record
**met**, **not met**, **unknown**, or **not applicable**, with the evidence/source, date and
next action or reason. `Unknown` means evidence is unavailable; it is not proof of failure.
Mark an item not applicable only with a scope-based reason.

| Entry criterion | Evidence to check |
|---|---|
| Scope and expectations | Applicable AC are approved, testable and unambiguous; exclusions, dependencies, risks and expected outcomes are known. |
| Development handoff | Relevant implementation, review and CI/test evidence, known limitations and the exact candidate/build or commit are identified. A merged PR or status alone is not QA readiness. |
| Environment and access | The approved target, deployed version/configuration and necessary permissions are confirmed, including dependencies and connectivity where applicable. |
| Safe starting state | Approved test accounts/data, roles, isolation and setup/reset/cleanup are available as needed; evidence and logs can be reviewed without exposing sensitive data. |
| QA coverage | A responsible QA and reviewed cases or agreed exploratory scope exist, with traceability to the applicable criteria. Cases may be drafted before execution is ready. |
| UI, if applicable | Approved accessible designs and required states, accessibility expectations, and the agreed device/browser or native-app coverage. |
| API/backend, if applicable | Endpoint or invocation, authorization, request/response contract, error behavior, fixtures and observable evidence are defined. |
| Cloud automation, if applicable | Approved device-to-target reachability, provider capacity, protected access and evidence/privacy controls are confirmed. |

For sensitive identifiers, use only provider-documented sandbox fixtures or an organization-approved
deterministic test-data source. Never generate arbitrary valid-format identifiers; keep values out
of recordings, screenshots and logs, and verify masking.

Report the overall scope as **ready**, **not ready**, or **partial scope approved**. Full readiness
requires every applicable entry criterion to be met. If any is unknown or not met, do not claim
readiness; request clarification or an explicit approval for the exact safe subset under
[Missing Criteria and Partial Testing](#missing-criteria-and-partial-testing). A partial approval
does not make the entire story ready or accepted.

### Rapid Story Review Pilot (Proposed)

Lessons from the AON-226 review; validate with the QA Lead before adopting as team policy:

1. Start from the specified board and `READY-FOR-QA` column. Review one story at a time; do not broaden to a project-wide search unless requested.
2. Read the full story, AC, out-of-scope notes, open questions, comments and linked work. Open each relevant screenshot/attachment at full size and inspect linked Figma frames. Record distinct UI states and treat repeated captures as duplicates. Never copy personal values from screenshots into a case or evidence.
3. After the story review, build a draft coverage map using the story's actual AC identifiers
   or original numbered/worded criteria when identifiers are absent. Do not invent identifiers.
   Mark each as covered by a draft, partially covered or blocked; this is not an execution result.
   Derive expected outcomes only from the story and verified design evidence.
4. Present the proposed Test titles, AC identifiers and uncovered AC before creating Jira Tests. Use the existing `[AON-###] TC-AON###-01 - <test objective>` title pattern and the preconditions plus three-column steps table below.
5. Keep case design, Jira Test creation, linking, assignment and execution distinct. Link each Test only to its story with the `tests` relationship, verify the link and assignee, and leave the Test in `NEW` until execution. A created case is not an executed test or a QA result.
6. Report only the tested scope. Partial AC coverage is not full story acceptance; list missing entry criteria and untestable AC separately.

### Missing Criteria and Partial Testing

1. List each missing criterion and available evidence. Describe precisely what action and observable result can be checked safely now.
2. Identify excluded AC/surfaces and limits. Do not claim full coverage or recommend acceptance from a partial result.
3. Request explicit approval from the confirmed responsible person for that story and that exact subset. If the owner is unknown, ask; do not guess.
4. Wait for execution approval. Permission to publish the request is a separate approval and does not authorize partial testing. A meeting agreement applies only to its named stories and scope.
5. Record approver, date, story, allowed scope and outstanding gaps; execute only that subset. Privacy, security and environment restrictions still apply. Without approval, keep the draft and wait.

### Test Scope and Platform Analysis

Before drafting cases, propose a test strategy for each affected behavior or AC. Keep these
dimensions separate:

| Dimension | What to decide |
|---|---|
| Affected surface | Frontend, backend, integration, or a combination; include UI only where there is evidence of an affected UI. |
| Test level | Appropriate unit/component, API/service, integration or end-to-end checks; use existing developer evidence where relevant without presenting it as a QA run. |
| Test type | Functional positive, negative, boundary, regression, accessibility, security/privacy, performance or other types only as justified by scope and risk. |
| Platform | For UI, distinguish iOS, Android, desktop web, native/hybrid and mobile web as applicable; identify browser, model/OS and physical versus virtual coverage when known. Backend checks need no device unless their flow requires it. |

For each proposed scope, record the AC, rationale and source, applicable platforms or reason for
not applying them, and unknowns. Do not infer platform support or mark a platform not applicable
merely because evidence is missing. Identify existing coverage and gaps without duplicating
lower-level checks at UI level unnecessarily. The QA reviews this proposal and directs whether to
refine it or proceed to case drafts; it is not an execution or platform approval.

## 5. Manual Case Design and Controlled Jira Actions

Use the agreed official case store; confirm Jira native Tests, Xray, Zephyr or another tool before introducing fields or creating one issue per case. Draft cases early, but do not execute until readiness or an approved safe subset exists.

| Case field | Required content |
|---|---|
| Identity and coverage | Stable case ID, story/AC references, feature/flow, objective, level, risk and device scope. |
| Preconditions | Objective environment, build, account/data reference and initial state; not a person's unfinished task. |
| Steps and expectations | Repeatable actions and observable expected outcomes, including relevant negative/boundary paths. |
| Execution reference | Separate actual result, build/configuration, physical model/device ID, OS/browser, timestamp, safe evidence and linked defect/blocker. |
| Automation candidate | Value, stability, exclusions, data/reset feasibility and owner; Gherkin is optional specification, not executable coverage. |

Write all process artifacts, cases, comments and reports in English. Use `test data`, not `synthetic data`; this never permits real SSNs, addresses or customer financial records. Do not include personal names, mentions or team-member attributions in the Test content. Keep execution/approval identities in the designated audit metadata, separate from objective case content.

For authorized Jira Tests, use `[AON-###] TC-AON###-01 - <test objective>`. Put objective preconditions before a description table with `Steps`, `Step description`, `Expected results`.

### Draft Test Case Template

The following is a proposed review format based on the existing Jira Test pattern, not a confirmed
requirement to create new Jira fields. Mark unknown or unconfirmed values explicitly; do not
invent them. Use only confirmed or clearly attributed expectations, and label cases dependent on
inferred AC as drafts blocked on clarification.

```text
Title: [AON-###] TC-AON###-01 - <objective>
Story / AC: <references>
Objective: <behavior to verify>
Scope: <surface, level and type; platform/device/browser if applicable>
Preconditions: <approved environment/build, access, test data, starting state and dependencies>
Exclusions / open questions: <what is not covered or must be clarified>
```

| Steps | Step description | Expected results |
|---|---|---|
| 1 | One repeatable action. | The corresponding observable result. |

Add rows for the actual actions and expectations. Describe cleanup when needed. A case draft is
not a result: record actual outcome, evidence, exact build and actual platform separately during
execution. Present proposed titles and AC coverage first, wait for the QA to select what to draft,
and then wait for their review. Before creating or linking any Jira Test, show the exact target and
content and obtain separate approval for each write.

### Jira Operating Sequence

**Outside the read-only PMV:** The following describes a possible later controlled workflow.
This pilot stops at reviewed drafts and does not authorize or perform any Jira write, transition
or test execution, even if a general approval is reported. Use a separately agreed workflow
and obtain the required explicit per-action approvals before any later write.

1. Confirm key, summary, type, assignee, active sprint, status, description, all AC, comments and links. Read the actual scope rather than relying on `FE`/`BE` in a title.
2. Draft a concise English QA comment for that story's scope, gaps and, if needed, explicit partial-execution request. Do not invent endpoints, builds, designs, expected outcomes or mentions.
3. Show the exact text and obtain user approval before posting. Separately obtain story-owner approval before executing with missing entry criteria. Do not change AC, assignee, labels or states without authorization.
4. Wait for save, reload and verify the comment appears once under the correct author with the approved text. If saving is ambiguous, verify before retrying to avoid duplicates.
5. Create a Test only when that separate write is requested/approved and its exact scope is clear. Preserve approved partial exclusions and the objective format above.
6. Link the Test only to the story it covers with the agreed `tested by` relationship. Reopen the story/Test and verify key, link, summary and description. Existence alone does not prove a link or execution.
7. Leave a newly created Test in `NEW` until executed according to the confirmed workflow. Record comment, case creation/linking, execution, QA recommendation and UAT as separate outputs.

AI-assisted text remains a draft until human review. Read and write permissions must be verified per operation. Jira automation is not a prerequisite for manual QA or Appium execution.

## 6. Manual Execution, Defects and Business Acceptance

Execute reviewed cases and exploratory charters against the identified approved build and physical-device matrix. Cover applicable positive, negative, boundary, role/tier, PII masking, error/recovery, mobile UX and accessibility risks. UI checks do not prove server-side enforcement; use approved API/service checks at the appropriate layer. Keep simulated/demo behavior distinct from real integration evidence.

Use `PASS`, `FAIL`, `BLOCKED`, `NOT RUN` and `NOT APPLICABLE` with reasons. An interrupted or ambiguous result is inconclusive, never pass. Capture build/configuration, actual device/OS/browser, case revision, timestamp, scope, safe evidence and uncovered AC. Do not submit real customer data or disrupt shared services to manufacture failures.

For a defect, record reproduction steps, expected/actual outcomes, impact, occurrence rate, environment/build/device, safe evidence, severity, priority and links. Severity is impact; priority is response order. Engineering fixes; QA verifies the fix on the new identified build and runs affected regression. Classify data, environment, provider and test-code failures separately from product defects.

Once all agreed QA scope passes, QA records evidence and may recommend `READY-FOR-ACCEPTANCE` if consistent with the confirmed workflow. This is not a status-write authorization. Partial passes cannot imply full acceptance. The confirmed Product/business approver separately records acceptance, rejection or pending UAT for the exact build/scope and residual risks. A runner cannot accept a story or set it to `DONE`.

### Handoff Record

Reuse one traceable record in the agreed system rather than duplicating it across tools:

```text
Story / AC revision / feature / QA owner and backup:
Build / commit / approved environment / flags / API versions:
Manual case IDs and revisions / required device matrix:
Results by AC and actual device / exclusions / evidence links:
Defects / fix build / retest and affected regression:
QA recommendation / open blockers and residual risks:
Business acceptance decision / approver / date / build and scope:
Automation candidate / priority and rationale / maintenance owner:
Automated test revision / QA workflow / Sauce session IDs:
Release decision reference / approved follow-up actions:
```

## 7. Promotion to Maintained Automation

Promote new UI journeys only after relevant manual verification and explicit business acceptance, with stable observable expectations, regression value, approved repeatable data/reset, access, owner and agreed execution scope. Keep unready cases manual and record the reason. Choose the lowest suitable test layer and inspect existing coverage before duplicating a rule in an expensive UI journey.

| Dimension | Record independently |
|---|---|
| Feature and flow | Agreed feature/Epic and specific user journey. |
| Criticality | Critical flow yes/no, with business/security/compliance impact rationale. |
| Level | Unit/component, API/contract, or UI end-to-end. Physical-device requirements govern the UI layer, not all tests. |
| Suite purpose | Smoke: brief availability/essential paths; sanity: focused change/fix; regression: protection of existing behavior; acceptance: agreed business criteria. Multiple justified purposes are allowed. |
| MoSCoW | Must: unacceptable uncovered risk; Should: important with a temporary alternative; Could: useful lower-priority coverage; Won't this iteration: explicit exclusion and reevaluation condition. |
| Operation | Owner/backup, test revision/location, device scope, cadence, data lifecycle and evidence policy. |

MoSCoW is not defect severity, execution order or automatic gate policy. Do not mark every acceptance case Must. A login-form availability smoke does not authenticate or prove accepted story coverage.

## 8. Appium and Sauce Labs Integration

The Sauce Labs readiness matrix is not included in this read-only PMV. Obtain the approved
current source before planning any provider handoff or execution.

**Earlier proposed stack and scope:** TypeScript + WebdriverIO + Appium on Sauce Labs RDC, targeting the website in Chrome on physical Android and Safari on physical iPhone devices. The current prototype instead targets a Capacitor app; the supported mobile-web versus native/hybrid scope and the incoming framework remain to be confirmed. Native/hybrid apps require suitable binaries, signing and context checks. Playwright profiles and desktop WebKit do not satisfy physical-device coverage.

```mermaid
flowchart LR
    CASE[Accepted manual case and safe data contract] --> PR[Reviewed QA repository revision]
    PR --> RUN[Trusted local or QA GitHub Actions runner]
    RUN --> APP[WebdriverIO client to Sauce Appium endpoint]
    APP --> ANDROID[Physical Android and Chrome]
    APP --> IOS[Physical iPhone and Safari]
    ANDROID --> DEV[Approved AdvanceOn dev website and sandbox APIs]
    IOS --> DEV
    APP --> REPORT[Private job evidence and all attempts]
    REPORT --> HUMAN[Human triage and case/run links]
```

These arrows describe the intended contracts, not live integrations. Implement only after scope/access approvals:

1. Confirm RDC entitlement, administrator/budget owner, region, actual supported devices/OS/browsers, public/private-device policy, concurrency and provider timeouts.
2. Allowlist approved dev URLs, identify app build/configuration and confirm reachability from cloud devices. A developer VPN does not provide cloud connectivity; Platform must approve any required RDC-supported tunnel/network setup.
3. Provision secrets outside source/chat; use reviewed trusted code and protected CI access. Static/type/configuration checks must work without secrets, including untrusted PRs. Fail closed on missing targets, credentials or capabilities; never default to production.
4. Review the incoming independent framework and the current prototype before choosing any migration or reuse. The hosted provider supplies the Appium server; truly local connected hardware requires its own setup.
5. Confirm the agreed native/hybrid and mobile-web device scope, then verify the required credential-free smoke on those actual platforms and, if approved, the private QA workflow. Record actual device IDs/versions and Sauce jobs. The existing iPhone native-accessibility checks are narrower than a complete cross-platform proof.
6. Implement one accepted feature journey with stable identifiers, condition-based waits, useful business assertions, isolated state and cleanup. Authentication/MFA is a separate approved scope; do not weaken controls or reuse customer accounts.
7. Retain private results and all attempts, verify safe video/screenshots/logs and deletion policy, diagnose failures and assign maintenance ownership. Do not silently substitute an emulator or another platform when a required physical device is unavailable.

Local versus CI describes where the runner executes; either may control Sauce physical devices. Truly local attached-device execution is optional and separate. The local prototype uses WebdriverIO/Appium; the incoming independent framework has not yet been assessed.

### Informational First, Blocking Only by Decision

Run initially as informational. Agree an observation window/sample, first-attempt reliability, runtime/queue/cost limits, repeatability, cleanup and supported-device coverage before considering a blocking gate. A single green session is not reliability evidence.

Preserve the first failure and retries; a retry pass is not a clean first-attempt pass. Classify product, test code, data, environment, provider/device and unknown failures. Unknown remains inconclusive. Quarantine requires a linked issue, owner, expiry and manual/replacement coverage; never silently remove critical coverage. Update or retire tests with changing behavior rather than retrying indefinitely.

CRAFT is optional, not the execution dependency. Adopt it only if its owner confirms QA-owned external suites or result ingestion, Appium/RDC compatibility, authentication/scopes, privacy, ownership and maintenance cost. A Python/Playwright dashboard does not establish those capabilities. Do not trigger CRAFT runs or generation during discovery.

## 9. Cross-Cutting Security and Privacy

Security begins in refinement, not after UAT. Keep unit/API authorization checks and existing dependency/secret checks early. Prior CI inspection found dependency auditing and Gitleaks; it did not establish a complete security inventory. Evaluate approved SAST/IaC tooling with Engineering/Security, not by modifying product CI here.

DAST and pentest are separate from Appium, functional QA and cloud-device setup. Before assessment, require a confirmed Security Owner, qualified execution/review and written Rules of Engagement covering exact owned assets and exclusions, approved non-production target, time window, permitted techniques and impact/rate limits, safe accounts/data, monitoring/stop contacts, evidence permissions/retention, finding ownership, remediation and retest. Without these, report blocked and do not scan. Third-party assets need separate authorization; a public URL or QA credentials are not permission.

Security determines risk-triggered assessment timing, such as a future launch or material auth/PII/financial change, and verifies remediation. A functional masking test is not a pentest. Never suppress findings, alter severity or publish sensitive logs merely to obtain a green report. Obtain the approved current security guidance separately.

This read-only PMV does not authorize provisioning, deploying or running tests in any environment.
Release and operational steps below are proposed governance, not permission for production activity.

## 10. Release, Use and Feedback

The release owner receives exact candidate/build/configuration references, AC/device coverage and evidence freshness, UAT, open defects, Security/privacy disposition, operational owner, monitoring/escalation and Engineering-owned deployment/rollback readiness. Missing/blocked/inconclusive checks and accepted residual risks must be explicit, with an authorized approver, compensating controls and expiry where applicable.

QA recommends; Product accepts business behavior; the authorized release owner decides go/no-go. No CI pass, Sauce job or Jira integration grants release approval. A business approver cannot waive risks outside their authority.

After any separately authorized release, Operations/Support reviews approved telemetry, user task outcomes and incidents. Link escaped defects to missed requirements/cases; update manual coverage and automation priority. Do not introduce production probes, real-customer tests or new data collection under this proposal.

## 11. Responsibilities and Measures

| Role to assign | Decision / responsibility |
|---|---|
| Product / Business Owner | Approves AC, scope and UAT; defines supported user/device expectations. |
| Engineering / Platform | Owns implementation, product CI/BVT, build handoff, safe environment/network and reset mechanisms. |
| QA Lead / Feature QA | Owns coverage, feature owner/backup map, manual evidence, partial-scope coordination and QA recommendation. Confirm the story-specific exception approver separately. |
| QA Automation Owner | Owns reviewed Appium code, useful signal, triage, data isolation, maintenance and quarantine. |
| Sauce Administrator / budget owner | Confirms RDC access/capacity, regions/devices, secrets provisioning and cost controls. |
| Security / Data-Privacy Owners | Approve assessments, sensitive-data/evidence handling and findings disposition within their authority. |
| Release Owner / Operations | Decides release risk and owns authorized monitoring/support response. |
| AI assistant / Jira tooling | Produces reviewed drafts and only authorized per-action operations; does not invent owners or cross human decision boundaries. |

Measure readiness/start delay and blocker causes, completed AC coverage with device/build scope and exclusions, UAT decisions, maintained accepted-journey automation, first-attempt results, retries/flakiness, queue/runtime/device costs, escaped defects and quarantine debt. Include denominators and evidence age. Establish a pilot baseline before agreeing numeric SLAs or blocking thresholds; a high pass rate cannot conceal untested iOS coverage.

## 12. Adoption and Open Decisions

| Increment | Completion evidence |
|---|---|
| Agree operating contract | Authoritative board/statuses and case store, owners/backups/approvers, risk/exceptions, approved dev target, device matrix, safe data and evidence/privacy rules. |
| Run one manual pilot | Active-sprint feature, reviewed cases, required physical-device execution, defects/retests, actual build and explicit UAT decision. |
| Assess technical proof | Review the incoming framework and local prototype; validate the agreed device scope and workflow. Keep historical Playwright proof distinct. |
| Automate one accepted journey | Traceable case/code/run links, useful assertions/failure detection, deterministic data/cleanup, repeatability on required devices and maintenance owner. |
| Operate and expand | Baseline reliability/cost, failure response, safe evidence, Must/Should prioritization and maintenance. |
| Consider delivery gates | Explicit human approval of suite scope, threshold/sample, exception path and support ownership; no automatic product CI connection. |

Open implementation blockers remain: team approval, Jira/GitHub workflow reconciliation, official case system, named owners, approved target/build access, physical-device support policy, safe account/data lifecycle, Sauce RDC entitlement/capacity/secrets, networking, evidence controls and review of the incoming framework. CRAFT and Jira synchronization require separate verified contracts, not assumptions.

Historical supporting records are not included in this read-only PMV. Obtain authorized current
sources before making adoption, execution, acceptance or release decisions.
