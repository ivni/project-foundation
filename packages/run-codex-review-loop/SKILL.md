---
name: run-codex-review-loop
description: Independent Codex review and bounded fixes for uncommitted changes. Use when explicitly requested or delegated by a user-started delivery workflow.
---

<!-- host:intro -->
# Codex Review Loop

Invocation authorizes the Codex reviewer for the specified repository and task. Use its installed adapter for the current host.
Standalone invocation includes one new bounded run for a diagnosed technical failure with a changed
approach and the same reviewer. Retain the original findings and stop at an actual host denial.
<!-- /host:intro -->

[Codex](references/codex.md) · [Claude Code](references/claude-code.md) · [Pi](references/pi.md) · [OpenCode](references/opencode.md) · [Hermes](references/hermes.md)

<!-- shared:review-loop -->

Review the task's current changes, including staged, unstaged and relevant untracked work. Separate
unrelated local work and protect secrets. Give the independent reviewer the task, acceptance
criteria, scope, relevant evidence and prior findings. Keep the implementer's conclusions out
of its context.

The primary agent owns validation, fixes and checks within the caller's chosen mode. Fix confirmed
defects in scope. Defer a defect only under an accepted project policy or user decision and record
it durably. Escalate a fix that crosses the agreed authority. Report optional improvements separately.
A substantive fix needs fresh review of its effects on the resulting tree.

Keep the reviewer's original envelope. Derive the terminal outcome from the latest complete review
and the evidenced dispositions. A clean outcome requires every blocking finding to be resolved or
permissibly deferred and review to cover the final substantive changes. Report every deferral.
In-scope fixes include a necessary compatible dependency upgrade for an audit finding. Standalone
review grants no staging, commit, publication or production authority.

Respect the adapter's pass budget (ten completed passes per run). A blocked, partial or malformed
review cannot establish completion. Investigate [recurring failures](references/fix-rounds.md)
before another attempt. Carry open findings and evidence across interruptions. Orchestrated delivery
can begin a distinct bounded run after diagnosis and a changed approach. Standalone review ends
at its bounded stop unless the caller or selected provider explicitly authorizes recovery.
Honor host denials.

Report the final reviewed state and `Review: CLEAN`, `Review: CLEAN (N deferred)` with the recorded
deferrals, or `Review: BLOCKED` with the concrete reason. Report checks and remaining risks separately.

<!-- /shared:review-loop -->

<!-- shared:working-principles -->

Own the requested outcome. Choose the approach and depth of work using the evidence available.
Bring the user decisions that materially change the product, scope, cost or accepted risk, with a recommendation.
Honor the project's acceptance criteria and permission boundaries. Leave the facts someone needs to
use the result or resume unfinished work.

<!-- /shared:working-principles -->
