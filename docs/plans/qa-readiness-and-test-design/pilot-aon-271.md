---
status: planned
summary: Six proposed AON-271 manual Tests with required Android and iOS coverage, Jira fields and explicit unresolved cache expectations.
---

# AON-271 manual Test proposal

Updated: 2026-11-27. Local proposal for QA review, not published or executed.

On 2026-11-30, the QA approved including this example in the private PMV for authorized
recipients and reported that the intended QA is authorized to view AON-271. Recipient access
has not been independently verified. This is not authorization to create a repository, change
Jira, execute tests or treat the draft's open expectations as approved requirements.

## Scope and evidence

- Story: [AON-271](https://jira-pf-devops.atlassian.net/browse/AON-271),
  Welcome Screen - Registration Cache and Entry Points [FR-002].
- Full story description, comment, screenshot and Epic description were read on 2026-11-27.
  The screenshot is a reference, not proof of approved design or runtime behavior.
- The three numbered acceptance criteria cover first-launch Welcome, informative content and
  sign-in/account-creation entry points. They have no explicit AC identifiers.
- Preview Check requires HQ `/app` at 360/402/440 px and saved data remaining visible after reload.
- Analytics and Technical Notes describe resume, invalidation and exclusion of email/phone/name.
  They do not fully define cache boundaries, routing or test setup.
- Existing [AON-325](https://jira-pf-devops.atlassian.net/browse/AON-325) describes same-device
  resume with restored data, the last incomplete step and a continuation prompt. Those are
  Test-defined expectations, not independently confirmed business acceptance criteria.
- Intake Tracker BR-001/FR-002/SCN-REG-150, approved design/decisions, accountable owner,
  implementation/build and execution prerequisites remain unverified.
- The QA reported a meeting decision to temporarily unlink the six defects and directed
  excluding them from this analysis. The meeting decision was not independently verified;
  no Jira links were changed.
- The QA required Android and iOS coverage and requested minimizing case definitions without
  dropping conditions. Retain six definitions and separately record every platform/variant.

## Proposed Jira operations and fields

| Draft | Operation | Summary |
| --- | --- | --- |
| 1 | Create Test | [AON-271] Verify Welcome display, content and layout |
| 2 | Create Test | [AON-271] Verify Welcome navigation to sign-in |
| 3 | Create Test | [AON-271] Verify Welcome navigation to account creation |
| 4 | Propose updating AON-325; do not duplicate | [AON-271] TC-AON271-01 - Verify registration data persistence and resume |
| 5 | Create Test | [AON-271] Verify expired registration cache invalidation |
| 6 | Create Test | [AON-271] Verify device-mismatch cache invalidation |

Read-only creation metadata on 2026-11-27 confirmed:

| Field | Proposed value |
| --- | --- |
| Project (required) | AON / PF AdvanceOn (12117) |
| Issue Type (required) | Test (10178), not a sub-task |
| Summary (required) | Exact summary in the draft |
| Linked Issues (required) | Test `tests` AON-271; story `tested by` Test |
| Description | Shared description block below plus the selected case body |
| Assignee, Priority, Sprint, Labels | No value proposed; confirm any later requested change |
| Workflow status | No transition requested |

The existing Test link has type 10043, outward `tests`, inward `tested by`.
Use a Test link, not a parent relationship. Refresh metadata and verify authorized handling of
the required link before creation. Do not invent new TC sequence numbers.

AON-325's latest read reported `descriptionEditable=false`; confirm the authorized editing
mechanism before attempting its update. Preserve its key, existing link and unrelated content.
The proposed replacement summary/description require separate approval.

Description tables follow AON-325's existing textual format. Structured test-management step
storage is not verified; do not claim Description tables configure that separate feature.

No write is authorized by this document. Preview the exact operation, target, fields and links,
obtain explicit approval for each write, and verify the saved fields/link afterward.

## Shared description block

Include this block in each Jira Description, followed by the selected case body.

**Review status:** Proposed for QA review. Not executed.

**Execution prerequisites**

- Approved non-production environment and identified build.
- Approved test-data references and isolated devices/sessions.
- Documented safe setup, reset and cleanup.
- Authorized test analytics access for event checks.
- Approved expected outcomes for the exact scope being executed.
- Environment/build/data/reset/analytics references and approval owner: **Pending confirmation**.

**Platforms and recording**

- Android and iOS are required for the applicable mobile flow in every case.
- HQ `/app` additionally covers specified width and page-reload checks.
- App runtime (native/hybrid/mobile web), build, devices, OS versions, physical/virtual scope
  and HQ browser: **Pending confirmation**.
- Reuse the same Test definition; do not duplicate it per operating system.
- Record platform, build, device, OS, fixture/variant, safe evidence and result separately.
- HQ preview does not replace Android/iOS execution. Widths 360/402/440 and cache boundary
  variants are independent iterations, not a single aggregate result.
- Reuse verified lower-level evidence when appropriate; app integration still needs platform
  results. Six definitions do not mean only six execution checks.

**Exclusions**

- Complete authentication, completed account creation, eligibility and fraud/risk scoring.
- The linked defects excluded from this analysis per QA direction.

**Evaluation rule**

`Pending confirmation` means an undefined requirement or prerequisite. Do not invent its
expected result, execute an unsafe setup, or assign PASS/FAIL to undefined behavior.
An approved case definition is not execution authorization, an execution result or acceptance.

## Draft 1 - Welcome

**Summary:** [AON-271] Verify Welcome display, content and layout

**Objective:** Verify first-launch Welcome, informative content, responsive layout and analytics.

**Traceability:** Acceptance Criteria 1-2; Preview Check; Analytics; Technical Notes.

**Surface / level / types:** Frontend and analytics integration / system / functional, visual,
privacy.

**Platforms:** Android and iOS; HQ `/app` for width checks.

### Preconditions

- Shared prerequisites apply.
- First-launch state is prepared with the approved installation/reset method.
- Approved exact copy, layout and button order: **Pending confirmation**.
- Prepare the applicable Welcome state independently for each preview width.

### Steps

| Steps | Step description | Expected results |
| --- | --- | --- |
| 1 | Open the app for the first time after installation on each required platform. | Welcome is displayed without requiring prior authentication. |
| 2 | Review informative content and primary actions. | Short content blocks explain AdvanceOn. Two clearly identifiable actions offer sign-in and account creation. Exact copy/order: **Pending confirmation**. |
| 3 | Open Welcome in HQ `/app` at 360, 402 and 440 px; record each width separately. | No text is cut off and no content is hidden under the status bar at each width. |
| 4 | Inspect analytics associated with the first-launch render for each mobile platform. | `Welcome Screen Viewed` includes `isFirstLaunch` and `cacheState`. Only the internal pseudonymous identifier is sent; no email, phone or name. Exact property values: **Pending confirmation**. |

**Cleanup:** Reset only the isolated state with the approved procedure.

**Open questions:** Approved design/copy; expected analytics values and observation method.

## Draft 2 - Sign-in entry

**Summary:** [AON-271] Verify Welcome navigation to sign-in

**Objective:** Verify the sign-in entry point without testing authentication.

**Traceability:** Acceptance Criterion 3 - Log In.

**Surface / level / type:** Frontend routing / system / functional.

**Platforms:** Android and iOS.

### Preconditions

- Shared prerequisites apply.
- Welcome is displayed with no authenticated session.
- Expected sign-in entry screen/route for the build: **Pending confirmation**.

### Steps

| Steps | Step description | Expected results |
| --- | --- | --- |
| 1 | Locate the sign-in action on Welcome. | The action is visible and clearly identifiable as the sign-in entry point. |
| 2 | Select the sign-in action. | The app opens sign-in, not account creation. |
| 3 | Compare the destination with the confirmed sign-in entry screen. Stop before entering credentials. | The destination matches the confirmed sign-in entry screen. |

**Cleanup:** Return to or reset Welcome with the approved procedure.

**Open questions:** Which screen/route establishes arrival at the sign-in entry point?

## Draft 3 - Account-creation entry

**Summary:** [AON-271] Verify Welcome navigation to account creation

**Objective:** Verify the registration entry point without creating an account.

**Traceability:** Acceptance Criterion 3 - Create Account.

**Surface / level / type:** Frontend routing / system / functional.

**Platforms:** Android and iOS.

### Preconditions

- Shared prerequisites apply.
- Welcome is displayed in a fresh state with no incomplete-registration cache.
- Expected account-creation entry screen/route: **Pending confirmation**.

### Steps

| Steps | Step description | Expected results |
| --- | --- | --- |
| 1 | Locate the account-creation action on Welcome. | The action is visible and clearly identifiable as the registration entry point. |
| 2 | Select the account-creation action. | The app opens account creation, not sign-in. |
| 3 | Compare the destination with the confirmed registration entry screen. Stop before submitting registration data. | The destination matches the confirmed registration entry screen. |

**Cleanup:** Reset only the isolated session with the approved procedure.

**Open questions:** Which screen/route establishes arrival at account creation?

## Draft 4 - Persistence and resume

**Target:** Existing AON-325; proposed consolidation, not a new Test.

**Summary:** [AON-271] TC-AON271-01 - Verify registration data persistence and resume

**Objective:** Verify saved data after page reload and same-device app resume.

**Traceability:** Preview Check; cache notes; Analytics; existing AON-325.

**Surface / level / types:** Frontend/backend integration / system / persistence, regression.

**Platforms:** Android and iOS for app resume; HQ `/app` for page reload.

### Preconditions

- Shared prerequisites apply.
- Confirm the registration step, saved fields and save trigger.
- Use incomplete registration with valid, unexpired cache associated with the same test device.
- Fixture setup, cache-age verification and approved resume design: **Pending confirmation**.

### Steps

| Steps | Step description | Expected results |
| --- | --- | --- |
| 1 | Start registration using approved partial test data and the confirmed save trigger. Record saved fields/current step. Do not complete registration. | Registration remains incomplete and the confirmed fields are saved. Exact fields/save trigger: **Pending confirmation**. |
| 2 - Reload variant | Reload the applicable registration page in HQ `/app`. | Saved data remains visible as required by Preview Check. Exact fields: **Pending confirmation**. |
| 3 - Resume variant | Independently prepare incomplete registration. Exit and reopen the app on the same device before expiry, on Android and iOS separately. | Existing AON-325 expects restored data, the last incomplete step and a continuation prompt. These are **Test-defined expectations pending requirement/design confirmation**, not explicit story AC. |
| 4 | Inspect analytics when routing to the cached incomplete step on each mobile platform. | `Registration Resumed` includes `lastCompletedStep` and `cacheAgeInDays`; no email, phone or name. Exact values: **Pending confirmation**. |

**Cleanup:** Remove isolated incomplete registration/cache with the approved procedure.

**Open questions:** Saved fields/save trigger; approved destination/prompt; analytics values.

**Variant reporting:** Record reload and app-reopen independently; they are not equivalent actions.

## Draft 5 - Expired cache

**Summary:** [AON-271] Verify expired registration cache invalidation

**Objective:** Verify expired cache is cleared and not reused to resume registration.

**Scenario explanation:** An incomplete registration has saved data whose lifetime has expired.
The trigger is cache age, not device mismatch. Do not assume Welcome, automatic restart or a
specific message after invalidation.

**Traceability:** Cache notes; expiry open question; `Cache Invalidated` analytics.

**Surface / level / types:** Cache/backend and app integration / integration-system / boundary,
negative, privacy.

**Platforms:** Android and iOS for resulting app behavior.

### Preconditions

- Shared prerequisites apply.
- Confirm duration, age calculation, exact-threshold classification and HQ versus code settings.
  The story mentions 30 days in an open question, not a complete approved boundary rule.
- Provide approved fixtures immediately before, exactly at and immediately after expiry.
- Each fixture belongs to the current device to isolate expiry from device mismatch.
- Use approved fixtures/time control; do not change shared clocks or production data.
- All fixture/boundary definitions and post-invalidation routing: **Pending confirmation**.

### Steps

| Steps | Step description | Expected results |
| --- | --- | --- |
| 1 | Load each age fixture independently; verify age and current-device association. Repeat the app integration on Android and iOS. | The fixture represents the intended boundary and matches the current device. Otherwise the iteration cannot be evaluated. |
| 2 | Trigger the documented cache evaluation for each fixture. | Expired cache is cleared and not used to resume registration. Exact-threshold classification and before-threshold handling: **Pending confirmation**. |
| 3 | Inspect analytics for expired-cache invalidation. | `Cache Invalidated` includes `reason` and `cacheAgeInDays`; no email, phone or name. Exact reason/values: **Pending confirmation**. |
| 4 | Observe app behavior after invalidation on each mobile platform. | Required destination/message: **Pending confirmation**. Record observations without PASS/FAIL for undefined behavior. |

**Cleanup:** Remove fixtures and restore any approved test-only configuration.

**Open questions:** Exact expiry rule/time reference/configuration; required post-invalidation
destination/message; analytics conventions.

## Draft 6 - Device mismatch

**Summary:** [AON-271] Verify device-mismatch cache invalidation

**Objective:** Verify cache associated with another device is invalidated and not reused by the
current device.

**Scenario explanation:** Cache evaluation encounters a device association that differs from the
current device. Simply opening another phone with no cache does not reproduce a mismatch.
This is not a cross-device synchronization test.

**Traceability:** Technical Notes; `Cache Invalidated` analytics.

**Surface / level / types:** Device/cache integration / integration-system / negative, privacy.

**Platforms:** Android and iOS for resulting app behavior.

### Preconditions

- Shared prerequisites apply.
- An approved isolated fixture exposes cache associated with a different device identifier.
- Cache is unexpired so expiry does not obscure the mismatch trigger.
- Safe fixture setup and post-invalidation routing: **Pending confirmation**.

### Steps

| Steps | Step description | Expected results |
| --- | --- | --- |
| 1 | Verify the fixture's device association differs from the current device and the cache is unexpired. Prepare Android and iOS iterations independently. | A genuine device mismatch exists. Empty or expired cache does not satisfy setup. |
| 2 | Trigger the documented cache evaluation from the current device. | The mismatched cache is invalidated and not used to resume registration on the current device. |
| 3 | Inspect resulting analytics. | `Cache Invalidated` includes `reason` and `cacheAgeInDays`; no email, phone or name. Exact mismatch reason/values: **Pending confirmation**. |
| 4 | Observe app behavior after invalidation on each mobile platform. | Required destination/message: **Pending confirmation**. Record observations without PASS/FAIL for undefined behavior. |

**Cleanup:** Remove isolated fixtures and restore approved device/session state.

**Open questions:** Safe genuine-mismatch setup; analytics conventions; required destination/message.

## Draft coverage and review checklist

| Source | Draft coverage | Remaining gap |
| --- | --- | --- |
| Acceptance Criterion 1 | Covered by draft 1 | First-launch fixture/build |
| Acceptance Criterion 2 | Partially covered by draft 1 | Approved exact content/design |
| Acceptance Criterion 3 | Covered by drafts 2-3 | Confirm entry screens/build |
| HQ preview widths/reload | Partially covered by drafts 1/4 | Saved fields/setup/browser |
| Welcome/resume/invalidation analytics | Partially covered by drafts 1/4/5/6 | Expected values/access |
| Cache behavior | Partially covered by drafts 4-6 | Approved boundaries, fixtures, routing and design |
| Android/iOS requirement | Included in all six definitions | Exact approved build/device/OS matrix |

Coverage by a draft is not a passed acceptance criterion. Remaining unapproved/unread sources
prevent calling this a complete requirements review or an executable full suite.

| Stage | State as of 2026-11-27 |
| --- | --- |
| Sources and context | Partial; Jira sources read, external requirements/design/build pending |
| Scope and case consolidation | Six definitions; Android/iOS required per QA direction |
| Detailed Jira proposal | Documented locally for review |
| Creation/update/link approval | Not obtained |
| Jira writes | None |
| Manual execution | Not started |
| Acceptance/release/automation | Not started |

Next: QA reviews these exact fields and descriptions. Resolve dependent unknowns and obtain
separate approval for each write before publication; confirm readiness before execution.
