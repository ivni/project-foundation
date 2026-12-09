# Worker supervision

The parent retains ownership until the worker and its commands have stopped. Use the host's
completion signal or a bounded wait. The watchdog supplies evidence when a worker appears stuck.
An idle timeout or a growing log alone cannot decide whether to replace it.

## Running commands

On Linux, use the bundled supervisor to track and cancel the whole owned process tree:

```sh
bun <run-feature-root>/scripts/worker-command.ts /absolute/command-request.json
```

The request takes `cwd`, `state_path`, `run_id`, `attempt_id`, `argv`, `phase` and `summary`.
Optional fields are `timeout_ms`, a project-relative `directory` and a stable description of
relevant environment changes in `context`. The helper records operation boundaries, output and
terminal receipts automatically. Keep credentials out of these records. It requires Linux /proc,
libc subreaper support and pidfds. A native equivalent must observe and cancel owned descendants.

For native tools that run outside the helper, the orchestrator's `report` accepts
`{run_id, attempt_id, event}`. An event carries the next integer `sequence`, a `summary` and a
`kind`. A `progress` event links a nonempty `evidence_ref`. An `operation-start` includes
`operation: {id, key, inputs, phase, summary, timeout_ms}`; the matching `operation-end` includes
`operation_id`, `evidence_ref` and a stable `failure` fingerprint on error. Use actual milestones
and command results. The worker need not emit periodic messages during a synchronous call.

## Interpreting signals

`observe` takes the run and attempt IDs and returns `watchdog.assessment`. Defaults in
`start.input.watchdog` are a 60-second polling interval, five minutes idle, three matching
failures, a two-minute correction window and a 20-minute command budget. Set `poll_ms`, `idle_ms`,
`repeat_limit`, `grace_ms` and `command_timeout_ms` to fit the actual workload. A command deadline
is a signal for inspection.

When an `inspect` assessment indicates a real problem, `intervene` accepts
`{run_id, attempt_id, mode: "nudge", diagnosis, instruction, evidence_ref}`. Deliver the correction
through the host. For a persistent failure with a `replace` assessment, use `mode: "replace"`,
stop the actual owner and settle its terminal result. On a verified resolution, use
`observe.input.resolution: {failure, diagnosis, evidence_ref}` with the current
`watchdog.last_failure`. A replacement dispatch requires
`recovery: {diagnosis, approach, evidence_ref, commit_sha?}`. Preserve any existing stage commit and
open review findings. User cancellation takes precedence over automated recovery.
