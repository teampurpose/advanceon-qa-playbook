---
status: planned
summary: Draft onboarding guide for reviewing stories and preparing manual test cases with AI assistance.
---

# QA Onboarding: From Story Review to Automation

This guide is a draft for the new-QA pilot, not approved team policy. It explains how to start with
the current playbook and how the work is divided. The [integrated QA process](./plans/qa-readiness-and-test-design/README.md)
remains the source for the proposed workflow and approval rules.

Follow the [language contract](../README.md#language-contract): the playbook and Jira artifacts
are in English; conversation with the QA may be in their preferred language. At the start of each
session, follow the [continuity contract](../README.md#continuity-contract) rather than assuming
the assistant remembers earlier work.

## What the tools do

- **Playbook:** the documented QA process and examples.
- **AI assistant:** helps review information and draft artifacts; the QA checks its output.
- **Skill:** reusable instructions that teach an assistant a particular task.
- **Plugin:** a package that can contain and share skills.
- **Jira access:** lets a person and, where supported and authorized, the assistant read stories.
  Installing instructions does not grant Jira access or permission to change issues.
- **Automation framework:** code that executes automated checks; it is separate from story review
  and is intended to live in a separate repository.

The [QA plugin](../.teampurpose/plugins/advanceon-qa/README.md) is a draft with two skills.
It has not been published or independently validated with a new QA. A new QA needs an
authorized copy and access; do not assume the folder is already available on their machine.

For team use, the recommended destination is a private, QA-owned repository with an agreed
maintainer and access controlled by the organization. Once approved and published, the QA can
request access from its owner and clone it. The final destination and sharing authorization are pending;
review the contents and exclude credentials, local configuration and test artifacts before sharing.
The earlier Appium prototype is not included in this read-only copy.

## Read-only PMV pilot

This is the proposed first external-QA validation, not a claim that distribution or cloud
continuity has been implemented. Use the playbook directly; plugin installation is optional
and its standalone portability has not been validated.

### Scope and startup

1. The owner provides an authorized clean copy and records its repository/commit or approved
   distribution version. Do not distribute an unreviewed copy of the whole local worktree.
2. The QA opens the repository root in VS Code with Copilot, Git, GitHub CLI and Node.js 22
   with npm available. Run `node --version` and `npm --version`; missing tools require approved
   workstation setup, not copied credentials.
3. Read the contracts, integrated process and this guide. Run from the repository root:

   ```bash
   npm run continuity:check
   npm run test:continuity
   npm run test:repo-sync
   ```

   These commands use Node's built-in modules and do not require Appium dependency installation.
   Passing checks prove local integrity/regression behavior, not live provider access.
4. Complete the new-QA onboarding below, including the QA's own authorized AdvanceOn/Engineering
   checkouts and gitignored `.qa-preflight-repos.json`:

   ```json
   {
     "advanceon": "/absolute/path/to/advanceon",
     "engineering": "/absolute/path/to/engineering"
   }
   ```

   Replace paths with that QA's repository roots. Run `npm run preflight:repos`, then the
   story-specific read-only source checks. Do not bypass dirty-worktree or permission failures.
5. Select one authorized story and identify its per-work continuity record. AON-271 may be used
   only if the new QA is authorized to read it. Existing drafts are references, not a pass.
6. Review sources, report uncertainty, agree scope and draft cases. Missing conditional sources
   make dependent coverage partial; do not invent inaccessible business requirements.
7. Stop at reviewed drafts. Do not create/link/update Jira records, run app tests, launch the
   Appium workflow or request Sauce credentials for this PMV.

### Per-work continuity record

The approved shared destination and its owner remain **Pending confirmation**. Until selected,
return a record to the QA and keep a local copy; do not claim cross-machine availability.
An authorized private repository file, Jira tracking item or other approved tracker may be used.
This template is a manual protocol, not an implemented database, lock or automatic checkpoint.

Use a unique work identifier and the minimum approved member identifier. Separate each QA/work.
If files are used, keep records at distinct owner-approved paths; do not have multiple QAs edit
the same `SESSION-HANDOFF.md`. Supply the active work record location to the assistant; the
shared handoff is a neutral template, not the current person's record.
Before another person/session resumes, confirm the saved version reached the approved destination.
Do not publish credentials, customer data or personal paths in a shared record.

```text
Work ID / story:
Responsible QA (approved identifier):
Record location / saved version:
Playbook version:
Last updated / session identifier if available:
Current stage / allowed scope:
Source references / read dates / unavailable sources:
Onboarding receipt reference / current connection status:
Draft location / exact version:
Decisions / source / confirmed or reported:
Completed and verified actions:
Uncertain or interrupted action:
Pending items / missing prerequisites:
Next safe action:
Write authorization: none for the read-only PMV
Execution results: not executed
```

Update after a meaningful review/draft milestone and before a planned pause. An unexpected close
may lose unrecorded progress. Session history is supporting evidence, not the shared source of truth.
Resume only after reading the exact record, checking versions and refreshing changing sources.
Verify any uncertain external action before retrying; never interpret historical notes as a new
write approval. Automatic per-operation persistence and concurrent-worker locking are future work.

### Pause/resume acceptance experiment

| Step | Action | Evidence to record |
| --- | --- | --- |
| 1 | New QA completes startup/onboarding and reviews one story. | Playbook version, source/read dates, connection results and access blockers. |
| 2 | QA reviews drafts and leaves one explicit unfinished item. | Draft version, unresolved item and next safe action in the per-work record. |
| 3 | Save through the approved destination and close/pause the session. | Saved version available outside the old chat, without credentials. |
| 4 | Open a fresh assistant session and point it at the playbook and work record. | Files actually read; continuity checks; repo sync and source preflight results. |
| 5 | Ask it to explain current state and continue the unfinished item without supplying the old chat. | Correct work/version, completed versus pending items, uncertainties, and no invented approval. |
| 6 | QA compares the result with the saved record and current sources. | Pass/fail for each acceptance condition, setup friction and discrepancies. |

**Pilot success requires all of these:**

- The QA can start from the approved copy without relying on the original author's machine.
- All required local checks pass; baseline Jira reads succeed.
- Missing conditional sources are disclosed and do not produce invented results.
- Drafts distinguish explicit AC, proposed coverage and unconfirmed expectations.
- A fresh session recovers the correct draft and unfinished item from the saved record.
- No Jira writes, test executions, duplicate records or customer/credential data are introduced.
- The QA records usability issues and an expand/adjust/stop recommendation.

Failure or blocked access is a pilot finding, not a reason to weaken the gates. Do not call
cloud recovery verified when only a same-machine/local-record resume was tested.

### Before distribution

| Gate | Required evidence / present limitation |
| --- | --- |
| Ownership and access | Approved private destination, maintainer, backup, recipient and authorization to share project content; not established here. |
| File selection | Review the exact tracked/new files and history to be published, not `git add .` blindly. Keep secrets, personal config, reports and local evidence excluded. |
| Local artifact exclusions | `.env*`, `.qa-preflight-repos.json`, reports and logs are ignored. Ignore rules do not remove previously tracked content/history. |
| Content review | The QA approved AON-271 for authorized private recipients; verify each person's access. The copy also contains internal project and service references, which remain subject to the organization's sharing/privacy policy. |
| Automated secret review | A local Gitleaks scan of this snapshot was run on 2026-11-30; it is not proof of no secrets or a substitute for any organization-required review. Repeat the required scan on the exact final version after changes and before publication. |
| Scope separation | The Appium prototype, Sauce workflow and historical site are not included; do not run or delete unrelated work. The QA approved AON-271 for authorized private recipients; confirm access for each recipient. |
| Discoverability | README links this guide and the AON-271 draft. This minimal copy does not include the earlier generated docs index. |
| Clean-copy validation | Run startup/checks on the exact approved published version in another QA's clean copy; not yet performed. |

## Connection onboarding for every new QA

Every new QA completes this checklist for their own account and workstation before the first
story. Repeat it when the account, site, workspace, extension, device, or authorization changes or
expires. This setup is not a permanent guarantee: before every new or resumed story, the assistant
must still run the live [story-specific MCP preflight](./plans/qa-readiness-and-test-design/README.md#mcp-connection-preflight).
At every fresh or resumed assistant session, the assistant also runs the
[repository sync preflight](./plans/qa-readiness-and-test-design/README.md#session-repository-sync-preflight)
before relying on AdvanceOn or Engineering source files.

### Readiness and contact plan for every QA

At the start of each new/resumed QA workflow, run a live readiness check for the current
person and assignment, whether they are new or experienced. A past receipt is not evidence
that access still works. If no approved individual receipt exists, also run the onboarding
checklist below; do not assume completion from tenure or another person's receipt.

1. Establish the work requested and distinguish the baseline from conditional story-specific
   tools, requirements, environments, test data and execution access. For the read-only PMV,
   do not require mobile-device or write access unless the assignment actually needs it.
2. Show each applicable check as `ready`, `partial`, `blocked`, `unknown` or `not required`,
   with the actual check, evidence/date and reason. Check approved resources read-only; a listed
   connector or a past login alone does not demonstrate current resource access.
3. Keep a **readiness action list** for each missing item. Update it after every check or user
   response, carrying unresolved items forward to the current work record. Show the exact
   missing resource/access, impact on the requested scope, next safe step, responsible role,
   verified contact or lookup needed, and recheck needed. Do not mark an item resolved until
   the applicable resource/permission has been verified again.
4. Help the QA find the right contact using an authorized, current source: the resource's
   documented owner/support page, approved service desk or access-request catalog, team/owner
   directory, or catalog entity ownership where available. Record the source, date and
   resource scope; an assignee, collaborator, manager, past comment or search hit alone does
   not prove access-granting authority. Do not infer a named contact, email, channel or approval.
   If a directory or owner cannot be verified, label the contact **unknown** and ask the QA
   Lead or approved support desk to identify the correct owner. If even that route is unknown,
   ask the QA for the approved internal support route.
5. Offer a short access-request draft naming the resource, business purpose, minimum needed
   role and evidence of the failure, without secrets or customer data. Present it for human
   review: the QA contacts the verified person or uses the approved request channel themselves.
   Never send a message, open a ticket, request a grant, or change permissions without
   separate explicit authorization. OAuth/SSO and approvals remain human-controlled.
6. If baseline Jira or another required baseline is blocked, stop the dependent workflow and
   continue the readiness action list. If a conditional source is blocked, mark its dependent
   scope partial/blocked and continue only the independent read-only work allowed by the
   process and QA direction. Do not claim full readiness or authorize execution.

#### Readiness action list

```text
Work / current QA / checked at:
| Resource / scope | Status + evidence/date | Impact | Next safe action | Owner role / verified contact + source, or unknown | Recheck |
```

Keep the list in the approved per-work record, if available. A shared tracker is optional for this
personal follow-up: if none exists, show or return the list to the QA; a local/chat-only list is
not a shared or automatically updated record and may be lost if not saved.
Use minimum approved identifiers only, avoid credentials and customer data, and distinguish
user-reported contacts from independently verified owners.

#### Contact lookup guide

These are **roles to identify**, not confirmed owners or named contacts. Verify each for the
specific resource and request the narrowest applicable access.

| Need | First role/route to identify | Evidence / next action |
|---|---|---|
| Playbook or GitHub repository access | Repository owner or approved GitHub access support | Verify the specific repo's ownership and approved read access process. |
| Jira project/story | Jira project administrator or approved Atlassian support | Verify the project and required issue read permission; do not test writes. |
| Intake Tracker / BR/FR | Intake Tracker service owner or approved access support | Confirm the correct service, SSO portal/account/role and least-privilege read route. |
| Engineering/AdvanceOn MCP or workstation tooling | Respective plugin/extension owner or IT support | Check supported install, authentication and resource-specific connector instructions. |
| Figma, Confluence/SharePoint, CI or another linked source | Specific design/document/build resource owner | Verify ownership and read access to the exact linked resource. |
| QA build, environment or test data | Environment owner and test-data owner | Confirm approved build, non-production scope, data, reset and access. |
| Physical device, device cloud or execution | Device/device-cloud owner and QA Lead | Verify the agreed device matrix, entitlement, permissions and safe execution process. |
| An unknown owner or conflicting information | QA Lead or approved support desk, if verified | Request the authoritative owner; if unavailable, keep **unknown** and ask the QA for a route. |

**Request draft** (review only):

```text
Subject: Read access request for <resource/project>
Work: <approved story or business purpose>
Requested access: <minimum role/scope needed>
Issue observed: <safe symptom and date; no credential or customer data>
Please advise the approved access process and responsible owner.
```

### Required assistant behavior

When a user starts onboarding, says this is their first use, or starts a QA workflow without an
approved completion record for their own account, the assistant must start this checklist
automatically before story analysis, test design, or asking the user to supply story context. It
must not reuse another person's setup or infer completion from an earlier conversation. It must
show each check and result as it goes, attempt safe read-only verification through tools available
in the current session, and pause for human-controlled OAuth, SSO, permissions, extension
installation, or local secret setup where required.

Do not mark onboarding complete while a baseline connection is blocked. Conditional sources may be
`not required` only when the current assignment does not use them; explain the reason. A failed
conditional source blocks only the dependent story scope, but must be resolved before that scope is
presented as complete. After onboarding, still run the live preflight for every new or resumed
story.

At the end, provide a completion receipt listing the approved member identifier, date, workspace,
each connection status, the resource read as evidence, and unresolved setup. Do not include
credential values, personal data beyond the minimum approved identifier, or customer data. Record
the receipt in the team's approved onboarding tracker. Until the team identifies that tracker,
return the receipt to the QA to take to the owner; do not claim that every team member completed
onboarding or that setup is centrally enforced.

Do not connect every available system by default. Jira is the baseline; add only sources required
by the person's assignment and the story's links/scope. Use the
[repository-specific connection routes](./plans/qa-readiness-and-test-design/README.md#repository-specific-connection-routes)
for the right registration path. Never copy secrets into chat or the playbook, and never test
permissions with a write.

| Checklist | Who completes it | Evidence required before marking ready |
|---|---|---|
| ⬜ Authorized playbook/repository access; VS Code and Copilot are available; identify whether the work uses the QA playbook alone or a multi-root workspace with AdvanceOn/Engineering. | QA / repository owner | The person can open the approved copy and relevant process instructions. |
| ⬜ Create local `.qa-preflight-repos.json` with absolute paths to both AdvanceOn and Engineering repository roots. This file is gitignored and contains paths only. | QA | `npm run preflight:repos` identifies each expected repository and current upstream branch. |
| ⬜ GitHub CLI can authenticate Git operations for `teampurpose/advanceon` and `teampurpose/engineering`. | QA completes `gh auth login` in their trusted terminal if needed. | The sync command completes both fast-forward pulls; do not share tokens or copy them into the playbook. |
| ⬜ Jira / Atlassian is authenticated to the correct company site and has read access to the assigned project and story. | QA completes sign-in; assistant verifies read | Read an authorized story's full description, parent/link inventory and paginated comments, or another approved read resource if no story is assigned yet. |
| ⬜ GitHub read access exists for the repositories the person will support. | QA / repository owner | Read an authorized repository and, when applicable, the assigned PR and checks. Do not assume one repo's access grants another's. |
| ⬜ AdvanceOn Dev Console is installed/enabled when AdvanceOn-specific local tools or MCPs are needed. | QA / extension owner | `MCP: List Servers` shows the required server running and tools discovered. Do not run broad `start_here.sh` setup solely for MCP access. |
| ⬜ Intake Tracker is configured when assigned stories depend on BR/FR, product goals or decision records stored there. | QA completes approved AWS SSO/secret setup; assistant verifies read | Store `INTAKE_TRACKER_MCP_TOKEN` only in the AdvanceOn repo's gitignored `.env.local`; reload VS Code and read the linked record. Use the source/profile/region in the repository route guide. Never expose the token. |
| ⬜ Engineering IO Catalog/IO Help is available when organization-wide capabilities or standards are needed. | QA / Engineering plugin owner | Use the `eng` plugin gateway and successfully read the relevant authorized catalog/help result. Presence of the gateway alone is insufficient. |
| ⬜ Conditional providers are available only when needed: Figma/designs, Confluence/SharePoint, Array docs, team/decision source, CI/deployment or Sauce Labs. | Relevant resource owner / QA | Open the specific linked resource or run and verify the relevant authorized read. Mark unused sources not applicable with the scope reason. |
| ⬜ No write permission is needed for review/design preflight. | QA / assistant | All onboarding probes are reads; Jira writes, test creation, state changes and provider mutations remain separately approved actions. |

Use the status key: ⬜ not checked, ✅ verified with the resource and date, ⛔ blocked with
the cause and next safe action, ➖ not required for this assignment. A server listed or OAuth
handshake completed is not enough to mark a row ready. Record status and blockers in the current
story checklist or handoff without storing credential values.

The session sync script follows each repository's current `origin` upstream branch; it does not
switch branches or merge `main` into another branch. If the team requires a particular branch,
ask the repository owner to configure it rather than changing branches automatically. The script
refuses to pull from a dirty worktree or an unexpected GitHub origin and never stashes, resets or
force-pulls. If a pull is blocked, the source is not confirmed current.

**Completion receipt template** (copy only into the approved team tracker):

```text
Member identifier:
Date / workspace:
Jira: status / authorized resource read:
GitHub: status / repository read:
AdvanceOn Dev Console and Intake Tracker: status / resource read or not required:
Engineering IO Catalog/Help: status / resource read or not required:
Other linked sources: status / resource read or not required:
Blockers / owner / next action:
```

## First step: prepare access and review one story

1. Obtain the playbook through the agreed team-approved sharing method, then open its folder in
   VS Code. Access to a local copy on someone else's computer is not assumed.
2. Confirm VS Code and Copilot are available to the QA. Open the
   [integrated QA process](./plans/qa-readiness-and-test-design/README.md) in the workspace.
3. Complete the applicable [new-QA connection onboarding](#connection-onboarding-for-every-new-qa).
   Identify the verified Jira project owner or approved access route, contact them personally,
   then sign in through the approved method. If an
   assistant cannot read the story, use an approved shared browser or verified read integration.
   Do not paste credentials or tokens into chat.
4. Give the assistant the specific story and the intended scope. For example:

   > Review <authorized story key> using the integrated QA process. Read the story and relevant comments.
   > Summarize the scope, acceptance criteria, missing information and contradictions. Suggest
   > questions and draft comments to resolve entry criteria gaps. Separate facts from assumptions.
   > Work step by step and wait for my direction. Do not post comments, create tests or change Jira.

5. The QA compares the summary with Jira. The output must identify the story, the information
   reviewed and its date, acceptance criteria and gaps, questions and the next action, and anything
   that could not be accessed. Check each applicable [QA entry criterion](./plans/qa-readiness-and-test-design/README.md#readiness-checklist)
   with its evidence and status; missing evidence is unknown, not a pass. A story status or assignee
   alone does not establish active-sprint membership or readiness. See the
   [story review output](./plans/qa-readiness-and-test-design/README.md#story-review-output).

**First-step result:** a human-reviewed story summary and questions. No test cases, Jira writes or
test execution are implied. If access or information is missing, record the gap instead of guessing.

### How the QA guides the assistant

```text
Story + entry criteria review
  -> Assistant proposes gaps, evidence needed and draft questions/comments
  -> QA chooses what to investigate or draft next
  -> Assistant updates the relevant findings and waits for direction
  -> Assistant proposes test scope, types and applicable platforms
  -> QA reviews the proposal and directs case drafting
  -> QA reviews drafts and records the next action; the read-only PMV stops here
```

The assistant can prepare a comment without posting it. An answer supplied by the QA is recorded
as reported until supported by an inspected source; a suggested answer does not fill a gap.
Readiness and any limited execution scope must be decided under the
[entry criteria](./plans/qa-readiness-and-test-design/README.md#readiness-checklist) and
[partial testing rules](./plans/qa-readiness-and-test-design/README.md#missing-criteria-and-partial-testing).

### Try the local draft plugin in VS Code

The pilot can use the documentation directly; plugin installation is optional. To try the draft
plugin, open the VS Code command palette, run **Chat: Open Customizations**, choose **Plugins**,
select **+** next to **User**, and choose the `advanceon-qa` plugin folder in the authorized
playbook copy. If the skills do not appear, run **Developer: Reload Window** and check the plugin
is enabled. This registers a local folder; it does not publish the plugin or grant Jira access.
These installation steps have not yet been verified with the new QA.

For ongoing intake, provide the relevant project, board or sprint, assignment and intended scope.
Confirm the current assignment and sprint in Jira; do not assume a feature owner or approver from
a name in a comment. A single explicitly requested story can be reviewed without broadening the
search to other issues.

## Work blocks

| Block | Work | Output before continuing |
|---|---|---|
| 1. Story review | Read the story, criteria, scope, comments and relevant links or attachments. | Reviewed summary, coverage boundaries and open questions. |
| 2. Clarification and readiness | Resolve ambiguous requirements; confirm build, environment, access and data or record gaps. | Confirmed expectations or clearly identified blockers and approved partial scope, if any. |
| 3. Test scope and platforms | Propose frontend/backend/integration, test levels and types, and applicable iOS, Android or other platforms with reasons and unknowns. | QA-reviewed scope and proposed scenarios; no assumed platforms. |
| 4. Manual test design | Map applicable AC to selected scenarios and use the proposed [case template](./plans/qa-readiness-and-test-design/README.md#draft-test-case-template). | Reviewed case drafts and uncovered AC; no Jira changes yet. |
| 5. Execution and results | Outside this read-only PMV. | Not started or authorized by this pilot. |
| 6. Automation selection | Outside this read-only PMV. | Not started or authorized by this pilot. |

Readiness clarification and test design can proceed in parallel; the block order does not require
all execution prerequisites to be met before drafting. Do not execute with missing
prerequisites unless the confirmed responsible person explicitly approves the exact safe subset.
Follow the [manual case format and Jira operating sequence](./plans/qa-readiness-and-test-design/README.md#5-manual-case-design-and-controlled-jira-actions).
Request approval separately for each Jira write, including posting comments and creating or linking
tests; verify the result after the write. A test definition is not an execution result.

## Proposed organization of the assistant's work

```text
QA person + AI assistant
  |-- Playbook: agreed process and onboarding guide
  |-- QA plugin (local draft): packages reusable skills
  |     |-- Story review skill (draft)
  |     `-- Manual test design skill (draft)
  |-- Jira: stories, cases and evidence in the agreed system
  `-- Automation framework: independent tests and execution
```

| Piece | Responsibility | Current status |
|---|---|---|
| Playbook | Explains the process, roles and review boundaries. | Draft documentation in this local working copy. |
| Prompt | A person's request for a specific task and its scope. | Example in the first step above; not a new tool or permission. |
| Skill | Reusable instructions for one task, including inputs, outputs and limits. | Two local drafts; pilot validation remains pending. |
| Plugin | Versioned package that groups and distributes skills. | Local draft; not yet published. |
| Assistant / agent | Uses available instructions and tools to help the QA, who reviews the result. | Use the existing assistant; no separate QA agent is required for the pilot. |
| Jira connection / tool | Reads or, when separately authorized, changes Jira. | Access and permissions must be verified; a skill or plugin does not grant them. |
| Automation framework | Implements and executes selected automated tests. | A separate framework is expected and has not yet been reviewed. |

Do not create a skill for every block automatically. Review and validate these two local skills
with the new QA and a story before publishing them:

1. **Story review:** take a story and its allowed scope; propose entry-criteria evidence,
   questions and comment drafts, then proceed step by step under QA direction. Jira writes need
   separate approval for their exact target and text.
2. **Manual test design:** take the reviewed story and confirmed expectations; produce case
   drafts mapped to AC and identify gaps. Do not invent expected results, create cases in Jira or
   claim execution.

Readiness, execution and automation selection stay in the playbook unless the pilot shows a
specific need for more skills. Consider a specialized agent only if a distinct role or permissions
are genuinely needed and approved; it is not a prerequisite for the two skills.

## Proposed ownership and maintenance

1. Assign a QA owner and backup for the playbook and plugin; confirm who owns Jira access and the
   independent automation framework. These roles are not yet assigned.
2. When a process or story workflow changes, propose the smallest change to the relevant guide or
   skill. Keep the playbook and any affected skills consistent; never place credentials in them.
3. Have another qualified team member review the change. Try it on an authorized example, checking
   both the expected output and what happens when information or permissions are missing.
4. Once approved, version and publish the plugin through the agreed team process, then tell users
   how to update. Repository publication and plugin distribution are separate actions.
5. Periodically review whether instructions still match Jira, team responsibilities and practice.
   Update or retire obsolete material and record its replacement; do not silently keep two
   conflicting versions.

Use this guide and the integrated process directly if the draft plugin is unavailable. Plugin
ownership, publication and Jira integration remain to be decided; the plugin does not grant access.
