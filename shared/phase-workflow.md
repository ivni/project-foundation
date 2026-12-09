# Phase selection and recovery

Use the explicitly selected prepared phase, or resume the unambiguous active one. Its requirements,
ordered checklist, blockers and project acceptance conditions own the work. On existing projects
these usually live under `docs/phase-N/`. Honor recorded entry gates such as `N.0`.
A user's one-subphase request ends with that subphase.

The checkout owner keeps `.agents/work/phases/phase-<N>.orchestrator.json`, `.direct.json` or
`.models.json` for its selected mode. Preserve the existing run identity, checkout, current unit,
owned edits, review evidence and any pending completion. Atomic state writes and the checkout lease
protect a live owner. Inspect unfinished or cancelled work before resuming. Release the lease only
after actual owners and commands are terminal, with an inactive sidecar and accurate status.

For fresh-worker mode, the packet identifies the exact checkout, reserved subphase, installed
`run-subphase` and review skill, agreed scope, constraints, evidence and result paths. The worker
returns one schema-1 result with `run_id`, `attempt_id`, `checkout`, `branch`, `phase_id`,
`subphase_id`, `outcome`, `summary` and `checkpoint_ref`. For `subphase-complete` include commit(s)
and pointers to the checks, acceptance, review ledger and checklist. A retryable error or interruption
identifies remaining work. An exhausted review carries its findings and diagnosis. A user blocker
names the missing decision or access.

Verify the result against the actual commit and evidence before advancing. Reconcile already
committed work, preserving any outstanding findings. A new review run after nonconvergence needs
a changed approach. At phase completion check the phase-wide outcome and retire only temporary
materials whose owners and consumers are finished.
