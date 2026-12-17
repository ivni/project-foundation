---
name: run-phase
description: Deliver one prepared phase with a fresh worker per subphase. Start when explicitly invoked.
---

# Run Phase

Use the prepared phase slice for scope, order and acceptance. Delegate each subphase to a fresh
`run-subphase` worker. The parent owns the [checkout lease](references/checkout-lease.md) and
verifies the resulting commit and evidence before advancing. Use the [host adapter](references/hosts.md)
and [phase record](references/phase-workflow.md) for handoff and recovery.
Stop at the end of the selected phase.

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
