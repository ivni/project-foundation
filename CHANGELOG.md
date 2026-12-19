# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [4.0.2] - 2026-12-19

### Fixed

- Claude Code can start reviews again. The review schema now uses the CLI's default dialect
  and keeps all validation rules for the review result.

## [4.0.1] - 2026-12-17

### Changed

- Review loops distinguish task defects from unrelated discoveries. A missed requirement or
  regression still needs attention at any severity. Optional suggestions and other low-severity
  findings alone no longer prolong a completed review.

## [4.0.0] - 2026-12-09

### Changed

- **Breaking:** the 18 commands keep their names and use outcome-based instructions. If your
  project requires a particular document set, review report format or HTML lesson, specify that
  deliverable in the project or task. Existing project acceptance criteria still apply.
- `clean-project` deletes spent agent artifacts directly, including superseded screenshots from
  ongoing work. Ask for an audit to preview candidates. Disposable output needs no backup.
- Delivery modes and review providers share their core instructions. A subphase can span a context
  change, and independent review and required QA still cover the final substantive changes.
- Native model modes can reuse context and overlap independent work. The optional catalog selector
  accepts a shortlist without task scores, alongside the existing schema-2 selection interface.

## [3.13.3] - 2026-11-25

### Changed

- Fix rounds start with the observed failure. The workflow owner checks the actual scope and cost
  of broad verification and runs required acceptance on the assembled candidate.
- After two consecutive rounds with recurring causes or substantial fix-induced regressions, phase, feature
  and review workflows require a bounded trial and verified recovery evidence before another round.

## [3.13.2] - 2026-11-23

### Changed

- UX and UI critics independently assess shared evidence. After fixes, they review affected
  scenarios against the previous reviewed tree and can request missing observations.
- Codex Review Loop uses `gpt-6.2-sol` with `xhigh` reasoning for native and CLI reviewers.

## [3.13.1] - 2026-11-16

### Changed

- Claude review uses the `opus` model alias with `xhigh` effort and verifies Opus-only runtime
  model usage, allowing the Opus version to follow the CLI alias.

## [3.13.0] - 2026-11-15

### Added

- Separate `run-feature-models` and `run-phase-models` workflows with native build, fix,
  investigation, UI and architecture-advisor roles, task-based model/effort selection/fallback and
  existing independent review loops.
- Explicit complexity, uncertainty and risk assessment before each job; choose an adequate
  model/effort pair by relative quota cost then latency, with supported-effort and review-profile
  guards. The main chat remains the orchestrator; no model-rating history is used.
- Shared checkout ownership for the new workflows and installer/runtime-boundary coverage.

## [3.12.0] - 2026-11-11

### Added

- `run-discovery-interview` proactively researches relevant international practices and useful ideas,
  then proposes concrete adaptations for the current task with sources, benefits, and trade-offs.
- Discovery records preserve research evidence and idea dispositions, linking accepted adaptations
  to stakeholder decisions while keeping unaccepted suggestions outside implementation scope.

### Changed

- Discovery integrates researched ideas into the current decision without adding extra questions,
  and distinguishes verified observations from original proposals or unvalidated hypotheses.

## [3.11.1] - 2026-11-11

### Changed

- UI acceptance uses observable criteria and focused re-review of fixes and affected interactions,
  while preserving required project gates and independent reviewer roles.
- Discovery, planning, phase and feature workflows share guidance for reusable UI verification
  environments and evidence, with explicit tested-state identity and refresh rules after changes.

## [3.11.0] - 2026-11-10

### Added

- `analyze-tests` inventories test database and E2E settings, their effective values and local/CI
  differences, and proposes configuration improvements with explicit correctness tradeoffs.

### Changed

- Test analysis prioritizes expensive E2E and low-value tests, including unique and historical
  regression checks, with explicit retained protection and residual risks. Related candidates can
  share one rationale, and reports rank decisions by impact and confidence.
- Phase, subphase, feature and stage completion includes cleanup of unnecessary affected tests and
  unused test helpers/fixtures before final checks, independent review and commit. `clean-project`
  includes this bounded test cleanup, with consistent application and reviewer rules across the suite.

## [3.10.0] - 2026-11-04

### Added

- `clean-project` identifies and removes obsolete completed-work materials and disposable project
  files while retaining current documentation, active work and necessary recovery data.

### Changed

- Phase and feature workflows clean up temporary materials after each verified increment and at the
  end of the run. Cleanup preserves active recovery evidence and safely reconciles result pointers.

## [3.9.0] - 2026-11-03

### Added

- `run-feature-direct` and `run-phase-direct` execute successive stages in the current agent, with
  independent CLI review, completion gates, and interruption recovery.
- A checkout-wide writer lease coordinates all four phase and feature workflows; feature dispatch
  verifies the reservation under the same guard.

## [3.8.2] - 2026-11-03

### Changed

- Feature and phase orchestration carry scoped Codex review authority through workers and repeated
  passes, without treating file-count changes as a new consent request. Host permission decisions and
  review of the final substantive tree remain required.
- Review capability and isolation are preflighted before implementation. All Codex CLI host
  adapters share the same content-free Linux sandbox probe and permission guidance; the probe does
  not establish model access or guarantee approval of the subsequent review.
- Review guidance distinguishes read-only filesystem access from restrictions on reading secrets.

## [3.8.1] - 2026-10-30

### Changed

- Standalone Codex review can recover once from a diagnosed technical failure using a changed,
  authorized approach while retaining the earlier run and its findings. The Codex adapter probes
  Linux read-only sandbox startup and carries the user's explicit review authorization and the
  launcher's actual boundaries into host permission requests.

## [3.8.0] - 2026-10-30

### Changed

- Dependency vulnerabilities identified by a security audit during feature/phase execution or review
  may be fixed through targeted dependency upgrades and required installation without a repeated
  approval; the audit and relevant compatibility checks must be rerun.
- Codex-hosted independent review uses the packaged Codex CLI wrapper as a standard path when native
  delegation cannot provide the required controls, without requesting a separate fallback approval.
  Runtime, authentication, sandbox and actual permission requirements remain in force.

## [3.7.0] - 2026-10-23

### Added

- Run Feature supervises worker progress with operation deadlines, recurring-error fingerprints,
  corrective instructions and diagnosed same-stage replacement. Failure/recovery history survives
  fresh attempts, and the command helper retains actual check logs. Watchdog stops require terminal
  ownership confirmation; explicit cancellation and all completion/review gates remain unchanged.
  Managed shell commands use Linux subreaper/pidfd supervision; other systems require a verified
  native command lifecycle with equivalent telemetry and termination evidence.

## [3.6.0] - 2026-10-15

### Added

- Run Phase orchestrates the remaining subphases of one prepared phase with fresh workers, verified
  checklist/acceptance/check/review/commit evidence and durable recovery. It stops at the phase
  boundary and distinguishes completed subphases from pending phase-wide delivery gates. Native
  workers require actual host lifecycle support; Pi/Hermes require an existing process supervisor.

### Changed

- Run Subphase accepts a pinned packet from a user-started Run Phase, includes checklist/status
  closeout in its completion commit, and reconciles committed work instead of duplicating it.
- All three review loops support diagnosed new bounded review cycles delegated through Run Phase,
  retaining unresolved findings and task-wide history. Standalone calls retain their bounded stops.

## [3.5.0] - 2026-10-13

### Added

- Run Feature orchestrates one published feature through sequential fresh stage workers, verified
  progress, recovery and new bounded Codex review cycles that retain findings and history. Adapters
  cover Codex, Claude Code, Pi, OpenCode and Hermes; non-Codex authenticated runtime checks were
  omitted by the feature owner's decision, with documentation/contract evidence reported separately.
  The bundled Pi/Hermes process supervisor requires Linux; installation remains portable.

### Changed

- Standalone Run Feature Stage still completes one stage and stops. A user-started Run Feature can
  delegate subsequent stages and review cycles without repeated commands or manual compaction.

### Fixed

- Orchestration fixtures use canonical checkout paths on macOS and Windows, preserving strict
  identity checks when temporary directories have aliases or short names.

## [3.4.0] - 2026-10-01

### Changed

- Install and update now open one wizard that reuses existing agent, scope, and method settings.
  Installed updates and optional absent skills can be selected and applied together, with one
  preview and rollback boundary. Current installations still offer additions, and existing
  configurations do not preselect omitted skills. The main menu exposes a single Install / update
  action, while both direct commands remain supported.
- Combined plans preserve local-change decisions and existing installation methods, report update,
  addition, and skip counts, and default breaking-update confirmation to cancel.

## [3.3.0] - 2026-10-01

### Added

- Plan Feature creates a staged implementation issue from completed discovery and publishes its
  discovery snapshot. Run Feature Stage restores the selected issue, completes one stage with
  agent-owned verification, Codex review, and a local commit, then records progress and stops.
  Shared recovery metadata supports bare invocations after compaction and partial publication failures.
  Both skills resolve the actual issue forge and share GitLab, GitHub, and other-platform operation
  guidance, including self-managed hosts, nested namespaces, and authenticated discovery readback.
  Repeated planning reuses the published issue and preserves execution/review checkpoints; explicit
  replanning retains completed stages and the original base while updating unstarted work.

### Changed

- Review loops accept the review step delegated by a user-started Run Feature Stage workflow.

## [3.2.2] - 2026-09-30

### Changed

- Codex Review Loop now uses `gpt-6.1-sol` with `xhigh` reasoning for native and CLI reviewers.

## [3.2.1] - 2026-09-24

### Fixed

- All three review wrappers now detect content edits to untracked files between passes, respect Git
  ignores and narrow run-state exclusions, and keep tracked changes visible. Versioned snapshots
  report unknown for legacy comparisons or read failures. Shared snapshot code prevents wrapper drift.

## [3.2.0] - 2026-09-23

### Added

- Analyze Tests skill reports safe removal or consolidation, parallelization opportunities, and other
  test-runtime improvements with evidence and validation plans. Analysis uses code, existing results,
  and bounded safe local measurements. A separate command applies selected proposals and verifies
  correctness and performance. The installer registers it as an independent ninth skill.

### Changed

- Subphase and review guidance now reuses or adapts existing checks before adding tests for concrete
  gaps in regression protection. A new test is not required for every slice; low-risk changes can use
  planned acceptance probes while substantive repeatable behavior retains automated protection.
- Affected obsolete and duplicate tests are maintained with explicit criteria for preserving unique
  regression protection. Reviewers assess missing and redundant tests by concrete risks, not test count
  or coverage growth. Required project gates remain in force; generated agent contracts include the
  maintenance guidance, while existing project contracts still require deliberate adoption.

## [3.1.1] - 2026-09-23

### Changed

- Codex Review Loop now uses `gpt-6-sol` with `xhigh` reasoning for native and CLI reviewers.

## [3.1.0] - 2026-09-20

### Changed

- Review fixes now require evidence proportional to the affected behavior. A focused regression
  check and inspection of related paths can establish a local fix; universal detectors, exhaustive
  search ledgers, repeated mutation runs, and permanent invariant entries are no longer mandatory
  for every finding. Permissions, concurrency, migrations, and recovery still require relevant
  failure-state verification, and required repository gates remain in force.
- The first independent review assesses the complete change. Later passes focus on fixes and their
  effects while retaining access to the entire change and related code. Broad changes renew the full
  assessment. Inspected administrative completion records may follow a clean review without another
  pass; code, tests, contracts, decisions, and operational instructions may not.
- Review convergence is assessed across the task's runs. A new run-id does not erase recurring
  defects or authorize repeating an unsuccessful approach. Reports distinguish demonstrated fix
  regressions from uncertain attribution and use the existing review record instead of new registers.
- Foundation guidance and templates keep documentation for a reader's decisions and actions, reference
  existing implementation and verification evidence, and avoid review histories in permanent rules.
  Subphases no longer require an exhaustive sweep solely because syntax appears twice. Updating skills
  leaves existing project contracts unchanged; the update guide explains how to adopt revised rules.

### Fixed

- Reviewer contracts assess executable examples, operator procedures, and external contracts by their
  actual effects even in Markdown, instead of capping dangerous operational findings at `MEDIUM`.

## [3.0.0] - 2026-09-08

### Added

- The agent contract now has a size gate. `templates/check-agent-contract.sh` fails when the
  canonical contract is missing, exceeds 300 lines or 15 KB, when a configured harness file
  (`CLAUDE.md` and equivalents) is missing or is anything other than the single line importing that
  contract, or when a configured budget is not a positive integer. The pointer is compared as a
  whole document rather than searched for the import, because a rule can be added below one, beside
  one, or inside a comment, and the contract path is compared as text rather than as a search
  pattern. A project with no harness file declares that by configuring an empty pointer list, and a
  budget that arrives as a typo stops the run instead of being skipped by the shell comparison that
  cannot read it. It is a dependency-free shell script, runs from the single local
  verification entry point and therefore in CI through the same path, and is covered by
  fixture-driven tests that run the shipped script. `references/gates.md` states why the budget
  exists (the contract is re-read in full every session, and nothing in day-to-day work resists
  its growth) and that the remedy is moving detail into `docs/`, while raising the limit is a
  deviation that needs an ADR.

### Fixed

- `verify:package` reads the `npm pack --json` manifest from both shapes: the array of npm 11 and
  the object keyed by package name that npm 12 returns. Under npm 12 the check failed outright
  ("npm pack returned an unexpected result"), so packaging was unverified for anyone on a current
  npm. The parser is a separate module with a table of rejected shapes under test, and an
  unrecognized shape still fails loudly rather than reporting an empty file list as a clean package.

### Changed

- The agent contract is one canonical `AGENTS.md`; harness-specific instruction files hold its
  import and nothing else, instead of `CLAUDE.md` for Claude Code and `AGENTS.md` for Codex as
  parallel choices. An existing contract elsewhere is migration input, keeping another canonical
  path is a deviation that needs an ADR, and there is no richer harness adapter: a harness file
  carrying rules is a second contract that drifts from the first.
  `references/artifacts.md` records the file layout, the size budget, and that the contract is a
  contract and not a development log — the status line is rewritten, never appended to.

## [2.1.0] - 2026-09-02

### Added

- `shared/` is now the canonical home for the five host-independent doctrine sections of the review
  loops and for the reviewer contract. They are generated into each payload as marked blocks, and
  `verify:skills` fails when a copy drifts, when text outside a shared block or a declared host region
  differs between the three loops or between the three reviewer contracts, or when any registered
  payload's YAML frontmatter does not parse. Marker structure is validated first: a shared block a file is
  not registered to carry, an opener without its closer, or a closer out of order fails the check, because
  an unregistered region collapses to the same placeholder in every copy and would hide divergent bodies; nesting is checked with one stack so crossed regions fail too. The frontmatter ends at a line that is exactly `---`, so a line merely beginning with three dashes no longer truncates what the parser sees.
  Host regions are registered per file, so a new host boundary is a registry edit rather than a marker anyone can add, and they hold only what differs by host — the context-file lifecycle, the reviewer's read-only rule, capability negotiation, and native-path bookkeeping are now common text, where one loop had already lost the `finally` cleanup rule behind a host boundary. Each residue group is compared on its own, so an unrelated failure no longer hides a drift report. A drift report names the source line in each file. `sync:shared` reads and validates every whole-file copy and every marked destination, assembles them in memory as one plan, validates the assembled output as well as the input, and writes only when the plan has no errors, so a malformed file refuses the run whole instead of the tree being partly rewritten on the way to the error. One table-driven test covers every copy. A rule added to two of the three loops used to pass CI in silence, and two
  divergences already in the tree were found and closed by the new check.

### Changed

- `Fix at the root cause` states that a write through a stream editor, heredoc, or script is unproven
  until the region is read back; requires an existing check at a touched seam to be run red before a fix
  is pinned to it; requires the red and green runs to record that their environment was held
  exclusively; requires naming the state the system is left in if execution stops between the steps an
  edit introduces; and records a sweep as the pattern it searched for together with the search that ran.
- A finding that a check does not detect the behavior it names is never an advisory when the ledger
  records that check as the mechanism holding a fix in this run: it is a defect of the mechanism and
  takes one of the three dispositions.
- The context packet carries the sweep pattern each earlier fix recorded, with its hit count, so the
  honesty of a class signature is judged by someone who did not choose it.
- `run-subphase` requires a recorded tree-wide search, run after the last occurrence is written, for any
  pattern the implementation writes more than once, and requires the green run to be recorded against the
  tree it was obtained on; the subphase contract carries the first as a condition of done.

## [2.0.0] - 2026-08-25

### Changed

- **Breaking:** the six explicit-only payloads — the three review loops, `run-discovery-interview`,
  `run-subphase`, and `teach` — no longer set `disable-model-invocation: true`, and their
  `agents/openai.yaml` policies now allow implicit invocation. Hosts that honored the hard flag
  (Claude Code, Pi) also refused to start these skills from a prompt that named them — a loop or
  recurring prompt in particular — and demanded a slash command, breaking the intended "named in a
  prompt counts as explicit" contract. The boundary is now instruction-level: each description is
  cut to a minimum ending with "Use only when invoked by name," and the invocation sections in the
  skill bodies stay authoritative. Adapter references and compatibility documentation describe the
  new boundary; the host-behavior evidence for the hard flag is retained.

## [1.10.0] - 2026-08-24

### Changed

- Fix validation in all three review loops now runs on evidence a later pass can refute instead of
  self-attested prose, closing the gaps an observed 107-pass run traced to. A validated defect on
  code requires a red run: the test or check that reproduces the failure must fail on the current,
  unfixed tree and pass after the fix, with both runs recorded in the ledger — no fix is ever
  reverted, neutralized, or restored to test its own test, and a defect that cannot be reproduced
  locally is escalated or deferred with the missing reproduction named, never closed by an edit
  whose effect nothing demonstrated. Every root cause is swept before the first edit: expressed as
  a search over the whole tree and recorded with its exact command, complete hit list, and a
  disposition per hit, where a hit is a candidate rather than a defect — repaired only where the
  failure path can be shown at that location, recorded as not an instance with the reason
  otherwise. A later pass finding an instance a recorded sweep missed is a sweep failure, not a new
  defect: the signature widens, that pass's other sweeps re-run, and the failure is reported
  against the pass that missed it; both halves of every loop cooperate, since the reviewer
  contracts now mark such recurrences by citing the ledgered fingerprint. Every branch a fix
  touches must account for its inputs — what traveled each side before the edit and what happens
  to it after — and removing or narrowing a branch demands either proof that no reachable state
  enters it, drawn from the system's actual states, or the named path that now serves those
  inputs; likelihood judgments and labels like "ceremony" qualify as neither. Closing a fix batch
  starts with proof the edits landed: every edited region re-read from disk and every hunk seen in
  the diff, because an edit is applied when the file shows it, not when the editing tool exited
  cleanly.

## [1.9.0] - 2026-08-19

### Added

- New `run-qwen-review-loop` payload: the same bounded review-fix-rereview workflow with an
  independent Qwen reviewer. Every host launches the actual Qwen Code CLI through a packaged Bun
  wrapper that pins `qwen3.8-max`, pins `xhigh` reasoning and an empty MCP server list through a
  wrapper-owned system settings file, and sets the `plan` approval mode as the read-only boundary.
  Qwen Code has no structured-output flag, so the output schema travels inside the prompt and the
  wrapper validates the parsed response locally, treating reported model stats as corroborating
  evidence rather than attestation. `run-subphase` now names it among the loops whose reviewer
  runtime is independent of every supported host.

### Fixed

- Four defects the qwen-loop review surfaced verbatim in the two older review loops. The Claude Code
  and Pi adapters of both loops claimed the portable payload omits `disable-model-invocation` and
  prescribed manual hardening, while both payloads embed the field and both hosts honor it — the
  sections now state the host-enforced boundary. The report sections demanded "the user confirmed"
  the ship-blocking areas that the declaration sections forbid asking about; they now report the
  derived areas as settled before pass 1 or supplied by the user. The prompt-leak tests still
  guarded the pre-1.6.0 pass budget of 8 and had gone vacuous; they now assert the current budget of
  10 stays out of the reviewer prompt. And the Codex wrapper registered its signal handlers with
  `process.once`, so a second Ctrl-C killed the wrapper itself and orphaned the detached reviewer
  process group; it now keeps the handlers installed and force-kills the process tree on a repeated
  signal, matching the newer wrappers.

## [1.8.0] - 2026-08-10

### Changed

- Tightened the root-cause fix rules in both review loops around the three ways a fix batch was
  observed to create the next pass's findings. The invariant must now be stated as the rule the domain
  imposes, with its violation forms enumerated and each covered by the mechanism or recorded as open —
  the negation of the reported symptom is not an invariant, and a check written against one sighting
  leaves the rule's other violations for the next pass to find. The dependent enumeration now includes
  the records that assert the behavior — decision records, requirements, acceptance criteria,
  docstrings, comments — because a fix that corrects the code while a document the same run rewrote
  still asserts the old behavior trades a defect for a contradiction. And a fix batch must be closed,
  not just finished: walk the recorded dependents list against the edited tree, hold everything the
  batch itself introduced to the same contracts the findings were validated against, and reread the
  complete batch diff before the checks run, because the next pass exists to verify the fixes, not to
  be the first reader of their side effects. In an observed run every fix-regression across two
  consecutive passes — 4 of 6 findings, then 3 of 5 — traced to one of these three gaps.

## [1.7.0] - 2026-08-05

### Changed

- Both reviewer contracts now say how to judge a path that carries no executable code — a requirements
  slice, a scope document, a decision record, a register, a glossary, prose. Every finding class they
  had described code behavior, so on a code-free change set the only finding a reviewer could produce
  was a demand that the document describe how the future implementation will work; each demand was
  answered by adding text, each addition enlarged the reviewed surface, and the loop spent its whole
  pass budget without converging. A `DEFECT` on such a path is now exactly three things — an unrouted
  decision an implementer would have to guess at, a contradiction, or an acceptance criterion its named
  verification could not observe — capped at `MEDIUM`, because no code exists yet to measure blast
  radius in. The **guess or derive** test separates a missing decision, which is a finding, from a
  missing mechanism, which is the implementation's job. Every such finding must name the one bounded
  record that closes it; a finding that cannot be closed that way is asking for narrative and stays out.
  Text an earlier pass added in response to a finding is not new surface to mine.
- Both loops now name the fix for a validated defect on a code-free path: the bounded record the finding
  named, which is also the mechanism the root-cause rules require, since no test pins a decision.
  Creating the file that record belongs in is excepted from the no-new-file rule, and a product question
  is recorded with an interim default or asked rather than settled by the loop.

## [1.6.1] - 2026-08-04

### Changed

- Raised the review-loop pass budget from eight to ten completed reviewer passes in both loops. Eight
  was reached in practice on change sets whose fixes legitimately opened new surface, and a run that
  ends `BLOCKED` on budget hands the user an unfinished review rather than a verdict. The wrapper
  limit, the four host adapters per loop, the terminal-state contract, and the pass-10/pass-11
  boundary tests move together, so the budget still has exactly one value.

## [1.6.0] - 2026-08-04

### Changed

- Both review loops now derive the ship-blocking declaration instead of asking the user to confirm it.
  The areas follow from what the change touches, so the confirmation spent a turn restating the
  analysis that had just produced them, and in practice the answer was always the whole proposal. The
  three properties that made the declaration trustworthy are unchanged and now carry it alone: it is
  settled before pass 1 while no finding exists, an area that is unclear blocks rather than defers, and
  it is reported with the outcome beside every deferral it authorized. A declaration the user states
  themselves still replaces the derived one.
- Both review loops now accept an invocation from `run-subphase` as explicit consent. Their boundary
  previously admitted only a direct user invocation and rejected consent inferred from a request for
  implementation, which is exactly what a subphase executor would have looked like. The chain stays
  explicit: `run-subphase` is itself user-invoked only, and the review is a declared step of its
  contract.
- Marked the two review loops and the discovery interview user-invoked with
  `disable-model-invocation: true`, and cut their descriptions to a human-facing line. Each was
  spending roughly ninety words of permanently loaded context asking the model not to fire — a
  request, where Claude Code and Pi offer a switch that also keeps the description out of context
  entirely. The three skills now cost nothing until invoked.
- Pruned the `find-blind-spots` and `project-foundation` descriptions to their distinct triggers.
  Both restated behavior the body already defines, and a description is loaded on every turn.
- Declared `policy.allow_implicit_invocation` explicitly for every payload, and made
  `verify:skills` fail when `SKILL.md` and `agents/openai.yaml` disagree about invocation. Three
  payloads had already declared themselves user-invoked to Codex while remaining model-invocable on
  Claude Code and Pi; nothing could have caught that before.
- Gated discretionary ADRs behind all three of hard-to-reverse, surprising-without-context, and
  the-result-of-a-real-trade-off. The previous list of triggers was a disjunction, so any
  cross-cutting or hard-to-reverse choice qualified alone and the log filled with decisions nobody
  would have questioned. Deviations, spike outcomes, and retro-ADRs remain unconditional.
- Moved the decision-lane and resolution-route taxonomy to one canonical source under `shared/`,
  generated into each payload that needs it and checked for drift by `verify:skills`. The same
  normative list previously existed in several independently edited copies. Payloads still ship their
  own copy, because a user can install one skill without the others.

### Added

- A new skill, `run-subphase`, which fills the gap between a finished requirements slice and an
  existing diff. It takes exactly **one** subphase to done — entry gate, verification seams agreed
  before any code, vertical slices, evidence, an independent review loop, one commit — and then stops,
  naming the next invocation instead of starting it. It never loops: clearing context would destroy
  the state of the skill running the loop, and not clearing it would violate the one-window bound the
  subphase now carries. It creates no slice artifacts and edits no requirements; `project-foundation`
  keeps the phase boundaries and the artifacts.
- A new standalone skill, `teach`, outside the engineering flow: the current directory becomes a
  stateful learning workspace with a mission, curated high-trust sources, a glossary, learning
  records, and lessons. It shares no artifacts with the other skills and does not touch a software
  project's docs. User-invoked, and preselected in the installer like the rest.
- `shared/subphase-contract.md`, the single home for what a subphase is, how large it may be, and when
  it is done. `project-foundation` and `run-subphase` ship the same generated copy, so the agent that
  plans subphases and the agent that executes them cannot hold different definitions of done. Evidence
  in the traceability table is now explicitly a command and its result — "tested manually" and
  "verified" are named as non-evidence.
- A context-window bound on subphases. A subphase must be startable from `scope.md`,
  `checklist.md`, `blockers.md`, and the repository alone, with no conversational history, and
  finishable inside one window. The two existing sizing rules measured calendar time and commit
  count, so neither caught a slice that only a long, degraded session could finish — the case where
  the standard demands the most rigor and the agent has the least. Because a subphase is now one
  window, the twelve-subphase phase limit reads in the same unit, and the two limits cross-check.
- A glossary to the artifact core — `docs/glossary.md` with a template, normative rules, and a place
  in the promotion order **before** every other artifact, because each one after it is written in
  those terms. Every entry records the synonyms it replaces; without them the term drifts back next
  session. The agent arrives with no memory of the previous session, so an unrecorded language is
  re-derived every time, named inconsistently in code, and paid for in context restating what the
  project already has one word for.
- The in-the-moment term challenge in `run-discovery-interview`: a term that conflicts with a settled
  one or carries two meanings is resolved in that turn, with the losing reading named. It counts as a
  clarification of the decision on the table, not a second question. The interview still writes only
  its own record; the glossary is promoted later.
- Naming findings that cite the glossary, in both reviewer contracts. A name contradicting a recorded
  term is checkable against something the project agreed, so it is reportable as an `ADVISORY`
  instead of being suppressed as taste — and stays suppressed where no term is recorded.
- An out-of-scope register (`OOS-N`) as the third table in `docs/registers.md`, with the reason and
  what would put the item back in scope. It is explicitly distinguished from a deferred default,
  which stays in scope and returns on its trigger, and from PRD non-goals, which declare the boundary
  — a rejection that moves the boundary updates both in the same change.
- Dependency edges on unknowns and phase blockers. An unknown is takeable when everything it waits on
  is closed, and the frontier is **derived** from those edges rather than stored beside them.
  Discovery, the interview, and phase slices now ask only takeable questions: answering one that
  rests on an open prerequisite produces a guess, and unwinding it later costs every decision built
  on top of it.
- `bun run sync:shared`, which regenerates payload copies of the canonical files under `shared/`.

## [1.5.0] - 2026-07-31

### Changed

- Gave a validated defect exactly three outcomes in both review-loop skills — fixed, deferred, or
  escalated — and named them in one place. Text that promised every defect gets fixed while also
  telling the loop to stop editing after a clean verdict no longer contradicts itself, and "quietly
  left undone" is explicitly not an outcome.
- Required the ship-blocking areas to be declared and user-confirmed before pass 1. Severity describes
  blast radius and likelihood and cannot describe exposure, so a defect outside every declared area is
  now deferred to the debt register instead of spending the pass budget. A defect inside a declared
  area can only be fixed or escalated, and the reviewer is never told the declaration.
- Required every fix to name the invariant it establishes and the mechanism that holds it — a test,
  type, assertion, or schema constraint. A patch that repairs N places without leaving anything that
  fails for the N+1st is now called a symptom fix regardless of its width, and a test or assertion that
  pins the invariant is exempt from the ban on adding new files and abstractions.
- Excluded derived artifacts from review contents while keeping the fact of their change in scope. Each
  excluded path must name its generator and a reproducing command that actually ran, so a generated
  snapshot no longer consumes reviewer attention on every pass while a hand-edited one stays visible.
- Removed the pass ordinal and the pass budget from the reviewer prompt. Neither is needed to review,
  and both invite holding a finding back near the end or padding an otherwise empty pass. The pass
  number remains in the result envelope as audit data.
- Removed the confirmed-clean inventory from the context packet and the reviewer contract. It was
  written by the author of the defects and told a nominally independent reviewer where not to look, so
  a wrong boundary suppressed attention exactly where the author had erred. The finding ledger and the
  fix-path list carry judgment continuity instead, and both are checkable against git history.
- Banned review provenance in code comments. Comments explain the code to a reader who never saw the
  review; the pass and finding live in git history, the phase record, and the test name.
- Made `--run-id` optional and derived it from the repository path and current commit, so passes over
  one working tree accumulate against one budget without caller discipline. Run state moved from the
  temporary directory to `$XDG_STATE_HOME/project-foundation`, expires after a day of inactivity, and
  records each pass with a working-tree digest. `SKILL.md` now states that the limit is self-applying
  and auditable rather than tamper-proof.

### Added

- Added a working-tree digest to each recorded pass. The envelope reports whether the tree changed
  since the previous pass, which makes a pass spent without an edit visible instead of silent, and
  states that the digest covers status entries and tracked-content changes only.

## [1.4.0] - 2026-07-30

### Changed

- Reworked the fix step of both review-loop skills around root causes instead of the smallest
  symptom patch. A fix must now name the root cause separately from the reported symptom, enumerate
  and record the callers, implementers, serialized forms, and tests that depend on the behavior being
  changed, and remove the cause for every dependent. Fixes may no longer add a file, public
  interface, dependency, or abstraction; a finding that needs one is escalated to the user.
- Split reviewer findings into `DEFECT` and `ADVISORY` classes. Every validated defect is fixed at
  any severity, while missing tests and maintainability concerns are reported and left to the user
  instead of driving edits that grow the reviewed surface without removing a defect. A defect at
  `CRITICAL`, `HIGH`, or `MEDIUM` blocks a clean result.
- Withheld the clean-or-findings verdict from the reviewer. Reviewers now report only `REVIEWED` or
  `BLOCKED` plus classified findings, and the wrapper derives the verdict, so the reviewer no longer
  knows which severity blocks and cannot classify to clear or trip that threshold.
- Kept full-diff re-review on every pass but added judgment continuity. The context packet now
  carries a confirmed-clean inventory and the paths each earlier fix touched, and the reviewer
  contract requires materially new evidence before re-reporting code an earlier pass cleared,
  while still re-reading it for regressions introduced through dependencies.
- Raised `schema_version` to 2 in both structured-output schemas for the new status set and the
  required finding `class`.

### Added

- Added `introduced_by_pass` to the finding ledger and a fix-regression ratio to the reported
  outcome, distinguishing fixes that create new defects from a reviewer re-deciding settled code.
- Added a required `--run-id` to both review wrappers with pass state recorded outside the
  repository, so the eight-pass budget is enforced across invocations instead of validated only as
  an argument value. Passes are admitted in sequence and a ninth pass is refused.

## [1.3.2] - 2026-07-29

### Fixed

- Declared the integer type explicitly for `schema_version` in both review-loop result schemas so
  strict structured-output validators accept them, with regression coverage for both packaged
  skills.

## [1.3.1] - 2026-07-23

### Changed

- Raised the maximum completed reviewer passes for both review-loop skills from five to eight,
  including host adapters, wrapper validation, terminal-state contracts, and boundary tests.

## [1.3.0] - 2026-07-20

### Added

- Added `run-codex-review-loop` with an explicit-invocation workflow contract, an independent Codex
  Sol/xhigh reviewer, bounded fix authority, primary-agent testing, a five-pass clean-or-blocked
  loop, host-specific enforcement notes, a deterministic Bun wrapper, and structured results.
- Added `run-claude-review-loop` with the same bounded workflow, an actual Claude Fable/xhigh
  reviewer, a Claude-tool-surface-enforced read-only and test-free allowlist, profile preflight,
  host adapters, a deterministic Bun wrapper, and structured results.

## [1.2.0] - 2026-07-14

### Changed

- Reworked Discovery Interview around a non-technical product-owner track with hard value, behavior,
  experience, business, and handoff gates; technical mechanisms now route to agent research,
  engineering synthesis, ADRs, or bounded spikes.
- Added decision lanes, resolution ownership, product value, functional and UX contracts, and
  separate engineering implications to the discovery records and Project Foundation workflow.
- Expanded the PRD contract with problem evidence, current alternatives, desired value, success
  signals, guardrails, the minimum useful outcome, primary journey, trust, recovery, and business
  constraints.

## [1.1.1] - 2026-07-13

### Fixed

- Included every registered skill's `agents`, `assets`, `references`, `scripts`, and `templates`
  resources in the npm package with npm-compatible recursive file patterns.
- Aligned package verification with the `npm pack` manifest used by the release workflow, preventing
  Bun and npm glob differences from producing a false successful release check.
- Allowed updates to repair a managed installation when its receipt payload differs from the
  packaged payload at the same version.

## [1.1.0] - 2026-07-13

### Added

- Added the read-only `find-blind-spots` skill with evidence-based prioritization and explicit
  resolution routing.
- Added the no-code `run-discovery-interview` skill with one-question decision closure and a single
  scratch-record template.
- Added suite-level rollback tests and coverage for independent skill targets and optional payload
  resources.

### Changed

- Extended the installer to select, install, update, and remove any combination of the three packaged
  skills through one registry-driven architecture.
- Standardized every payload on `packages/<skill-id>`, every managed store on
  `store/skills/<skill-id>`, and every receipt on schema 2 with a required `skillId`.
- Added an outer compensating transaction for multi-skill confirmations and scoped backup retention
  by skill, agent, and installation scope.

### Removed

- Removed schema 1 receipt support and the special `project-foundation` managed-store path. Older
  installations are treated as unmanaged content and require an explicit install conflict decision.

## [1.0.2] - 2026-07-13

### Added

- Automated verification for public Markdown links, structure, changelog state, release notes, and
  npm package documentation.

### Changed

- Migrated the GitHub Actions release workflow to npm trusted publishing with short-lived OIDC
  credentials.
- Refreshed agent compatibility sources and documented managed-link evidence separately from skill
  path support.

### Fixed

- Included the complete `docs/` directory in the npm package.
- Corrected Windows directory-junction guidance and the private security reporting channel.

## [1.0.1] - 2026-07-13

### Added

- Initial public release of the interactive Bun installer for Codex, Claude Code, Pi, OpenCode, and
  Hermes Agent.
- User and project scopes with copy and managed-link strategies.
- Transactional install, update, and remove operations with conflict previews and backups.
- Cross-platform filesystem adapters for Windows, macOS, and Linux.

### Fixed

- Canonical path handling for managed-link migrations on macOS and Windows.

[Unreleased]: https://github.com/ivni/project-foundation/compare/v4.0.2...HEAD
[4.0.2]: https://github.com/ivni/project-foundation/compare/v4.0.1...v4.0.2
[4.0.1]: https://github.com/ivni/project-foundation/compare/v4.0.0...v4.0.1
[4.0.0]: https://github.com/ivni/project-foundation/compare/v3.13.3...v4.0.0
[3.13.3]: https://github.com/ivni/project-foundation/compare/v3.13.2...v3.13.3
[3.13.2]: https://github.com/ivni/project-foundation/compare/v3.13.1...v3.13.2
[3.13.1]: https://github.com/ivni/project-foundation/compare/v3.13.0...v3.13.1
[3.13.0]: https://github.com/ivni/project-foundation/compare/v3.12.0...v3.13.0
[3.12.0]: https://github.com/ivni/project-foundation/compare/v3.11.1...v3.12.0
[3.11.1]: https://github.com/ivni/project-foundation/compare/v3.11.0...v3.11.1
[3.11.0]: https://github.com/ivni/project-foundation/compare/v3.10.0...v3.11.0
[3.10.0]: https://github.com/ivni/project-foundation/compare/v3.9.0...v3.10.0
[3.9.0]: https://github.com/ivni/project-foundation/compare/v3.8.2...v3.9.0
[3.8.2]: https://github.com/ivni/project-foundation/compare/v3.8.1...v3.8.2
[3.8.1]: https://github.com/ivni/project-foundation/compare/v3.8.0...v3.8.1
[3.8.0]: https://github.com/ivni/project-foundation/compare/v3.7.0...v3.8.0
[3.7.0]: https://github.com/ivni/project-foundation/compare/v3.6.0...v3.7.0
[3.6.0]: https://github.com/ivni/project-foundation/compare/v3.5.0...v3.6.0
[3.5.0]: https://github.com/ivni/project-foundation/compare/v3.4.0...v3.5.0
[3.4.0]: https://github.com/ivni/project-foundation/compare/v3.3.0...v3.4.0
[3.3.0]: https://github.com/ivni/project-foundation/compare/v3.2.2...v3.3.0
[3.2.2]: https://github.com/ivni/project-foundation/compare/v3.2.1...v3.2.2
[3.2.1]: https://github.com/ivni/project-foundation/compare/v3.2.0...v3.2.1
[3.2.0]: https://github.com/ivni/project-foundation/compare/v3.1.1...v3.2.0
[3.1.1]: https://github.com/ivni/project-foundation/compare/v3.1.0...v3.1.1
[3.1.0]: https://github.com/ivni/project-foundation/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/ivni/project-foundation/compare/v2.1.0...v3.0.0
[2.1.0]: https://github.com/ivni/project-foundation/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/ivni/project-foundation/compare/v1.10.0...v2.0.0
[1.10.0]: https://github.com/ivni/project-foundation/compare/v1.9.0...v1.10.0
[1.9.0]: https://github.com/ivni/project-foundation/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/ivni/project-foundation/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/ivni/project-foundation/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/ivni/project-foundation/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/ivni/project-foundation/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/ivni/project-foundation/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/ivni/project-foundation/compare/v1.3.2...v1.4.0
[1.3.2]: https://github.com/ivni/project-foundation/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/ivni/project-foundation/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/ivni/project-foundation/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/ivni/project-foundation/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/ivni/project-foundation/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/ivni/project-foundation/compare/v1.0.2...v1.1.0
[1.0.2]: https://github.com/ivni/project-foundation/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/ivni/project-foundation/releases/tag/v1.0.1
