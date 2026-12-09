# Native model selection

The main chat orchestrates. Use explicit user choices and the approved project or personal profile
(`${XDG_CONFIG_HOME:-$HOME/.config}/project-foundation/model-profile.json`). Use the host's available
native executors for implementation, investigation or advice. Only the approved review loop may use
its isolated CLI. Verify the selected identity, effort and route are available. An authorization for
one provider or role does not extend to another. Without an existing choice, propose the available
native and review candidates once and obtain approval for their use. An explicit scoped selection
is sufficient without creating a catalog file.

Choose adequate candidates for the job using engineering judgment. Among adequate pairs prefer
lower relative cost, then lower latency. Reuse an executor when continuity helps. Separate conflicting
writes and give independent reviewers a fresh context. Available roles describe possible uses rather
than positions to fill. Give each executor its scoped job. The parent owns commits, independent
review and updates to the issue or phase checklist.

For a schema-2 catalog the optional selector orders your shortlist using its approved estimates.
Run `bun <skill-root>/scripts/model-routing.ts REQUEST.json`. Request action `choose` takes
`profile`, `role`, `suitable` (pairs with `id` and `effort`), and `available` (observed
`id`, `host`, `model`, `route`, `efforts`, plus `loop` for reviewers). Existing numeric
`select` requests and saved profiles remain readable. A choice outside the approved profile needs
actual authorization. An unavailable candidate is a reason to consider another approved and capable
one. Honor real host denials.

Keep the selected profile and pending work in `.agents/work/features/<feature-id>.models.json` or
`.agents/work/phases/phase-<N>.models.json`. The parent is the sole checkpoint writer. Reserve each
job before launch, bind its actual handle and remove the reservation only after terminal observation.
Keep pending or live jobs (including read-only critics) in `active_jobs`, an array, and reconcile
any legacy `active` owner too. Set legacy `active` to null after it stops. Retain the checkout lease until every owned job and command has
stopped. After interruption reconcile job handles, review evidence and attributed changes against the actual checkout.
