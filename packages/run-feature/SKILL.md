---
name: run-feature
description: Deliver a published feature with a fresh worker per stage. Start when explicitly invoked.
---

# Run Feature

Own the active issue through the last agreed stage. Delegate each stage to a fresh `run-feature-stage`
worker and verify the reported outcome before advancing. Use the [worker protocol](references/protocol.md)
for reservations, result evidence and settlement, the [Codex](references/codex.md) or [other host adapter](references/hosts.md) to start
and await the worker, and the [checkout lease](references/checkout-lease.md) to protect its writes.
The issue owns scope and progress. Publish and verify the stage result once. Use the installed
`run-codex-review-loop` for independent review.

<!-- shared:delivery -->

Use the project's agreed scope, dependencies and definition of done. Preserve attributed work on
resume. Choose implementation steps and checks that demonstrate the promised behavior. Run required
QA and independent review against the final substantive changes. Retain unresolved findings and [reproduce recurring failures](references/fix-rounds.md).
For [UI acceptance](references/ui-verification.md), honor the project's design references,
critic independence and quality thresholds.

Record the local commit and acceptance evidence at the agreed boundary. Reuse verified results for
the same scope and state. Reconcile a pending progress update after interruption before repeating a
commit or publication. Push, merge, release and deployment require their own authority.

<!-- /shared:delivery -->

<!-- shared:working-principles -->

Own the requested outcome. Choose the approach and depth of work using the evidence available.
Evaluate findings and suggested remedies independently. Account for the effects of your work.
A finding alone does not expand the assignment.
Bring the user decisions that materially change the product, scope, cost or accepted risk, with a recommendation.
Honor the project's acceptance criteria and permission boundaries. Leave the facts someone needs to
use the result or resume unfinished work.

<!-- /shared:working-principles -->
