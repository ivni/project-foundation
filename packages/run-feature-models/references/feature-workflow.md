# Feature identity, publication and recovery

The published issue owns the feature's scope, ordered stages and progress. Its attached discovery
snapshot owns the agreed product decisions. Use explicit selection, otherwise the checkout's
`.agents/work/active-feature.json` pointer (`schema: 1`, project-relative `state_path`) or a single
unambiguous matching record. A resumed run keeps its pinned feature even if the pointer changes.

Keep `.agents/work/features/<feature-id>.json` compatible with existing installations. Its
schema-1 fields are `feature_id`, `forge`, full credential-free `repository`, `discovery_path`,
`discovery_sha256`, `base_commit`, `issue_url`, `discovery_ref` and `status`.
Use null remote fields before publication and retain the published snapshot digest when it differs.
States are `publishing`, `ready`, `in-progress`, `blocked` or `implemented`. Keep an active
`stage_id` and recovery `checkpoint` as needed. Resolve missing legacy forge metadata from the
verified remote. Keep local metadata paths inside the checkout and write atomically.

Use the stable issue marker `<!-- feature:<feature-id> -->` and stage IDs (`S1`, `S2`, …).
On uncertain publication, locate the existing issue, attachment or stage result before retrying.
Read back the persisted change. Preserve other authors' updates. A replan updates the agreed
remaining scope and preserves completed progress. A committed stage awaiting an issue update
resumes with that SHA. Immediately after commit, save the feature record's top-level `stage_id` and
`checkpoint: {"action":"committed-awaiting-issue","commit_sha":"<full SHA>"}` before publishing.
Match the stage and SHA to the persisted issue update and verify QA and review from their own
evidence. The stage executor then atomically clears both `stage_id` and `checkpoint` and sets
`status` to `ready` or `implemented`. Keep the result and its evidence for any parent verifying
completion. The last stage checks the whole promised user journey.

Orchestrated, direct and model modes keep their existing sibling `.orchestrator.json`,
`.direct.json` and `.models.json` records. Keep run identity, real active owner, pending effects
and evidence needed for recovery. Release the lease after owners have stopped and the sidecar has
a terminal or resumable inactive status. Reconcile a pending cleanup record before retiring its
evidence. Clean up completed task-owned temporary materials once no active consumer needs them.
