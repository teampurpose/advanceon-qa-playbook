# AdvanceOn QA Playbook — Read-only PMV

This is a draft for a controlled pilot, not approved team policy. It helps a QA review one story,
identify missing access and prepare traceable manual case drafts. It does not create Jira records,
execute tests, publish plugins, provide automated cloud recovery or grant access.

Start with the [pilot and onboarding guide](docs/qa-onboarding-guide.md#read-only-pmv-pilot).
Use the [integrated process](docs/plans/qa-readiness-and-test-design/README.md) and, when authorized
to read it, the [AON-271 example](docs/plans/qa-readiness-and-test-design/pilot-aon-271.md).
The example is a dated draft, not proof of current Jira state or QA execution.

## Language contract

Write playbook and proposed Jira content in English, including cases, expected results and
comments. Conversation with the QA may be in their preferred language. Preview any future
Jira write and obtain explicit approval; this PMV does not authorize writes.

## Continuity contract

At the start of each session read this contract, the language contract, the
[session handoff template](SESSION-HANDOFF.md), the active per-work record and the
[integrated process](docs/plans/qa-readiness-and-test-design/README.md). If a required document
or work record is unavailable, state that fact and ask the QA for access or the relevant text.
Do not claim to remember prior work or treat a previous session as proof of current approvals.

Each QA/work uses a separate [per-work record](docs/qa-onboarding-guide.md#per-work-continuity-record)
in an approved destination. The handoff template is not a shared queue. Record verified progress,
draft version, decisions, unresolved issues and next safe action at meaningful milestones and
before a planned pause. Distinguish reported from verified information. A local/chat-only record
may be lost or unavailable on another machine; cloud persistence is not implemented.

On resume, identify the exact work record and its saved version, reconcile changing facts with
authorized sources, and report unknowns. Verify any uncertain external operation before retrying.
Do not include credentials, customer data or unnecessary personal information in records.

Run `npm run continuity:check` from this repository root to check required local instructions.
A pass does not prove access, team approval, synchronization or successful handoff. At every
new or resumed session, run the
[repository sync preflight](docs/plans/qa-readiness-and-test-design/README.md#session-repository-sync-preflight)
and, for each story, the
[MCP preflight](docs/plans/qa-readiness-and-test-design/README.md#mcp-connection-preflight).
Report blocked or stale repositories; never force-pull, stash or reset another person's work.

For both new and experienced QAs, use the
[readiness and contact plan](docs/qa-onboarding-guide.md#readiness-and-contact-plan-for-every-qa).
The QA contacts the verified owner or approved request channel personally; the assistant may
help find the contact and draft a request, but does not send it or grant access automatically.
If individual onboarding has not been verified, follow the onboarding checklist.

The optional `.mcp.json` config exposes read-only Atlassian tools for standalone use. If the
AdvanceOn Dev Console already registers Atlassian, use one registration, not both. A configured
server does not prove authentication or permission to read the requested resource.

## Local checks

Node.js 22 and npm are required. No Appium or other external dependency is needed:

```bash
npm run continuity:check
npm run test:continuity
npm run test:repo-sync
```

These are local integrity checks, not a QA test of the product. Follow the onboarding guide for
the current person's authorized GitHub/Jira setup and safe `npm run preflight:repos` configuration.
The plugin is a local draft; its installation is optional and not yet independently validated.
