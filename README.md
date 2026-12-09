# Project Foundation

Project Foundation is a suite of 18 independently installable commands for nine kinds of work.
Each skill describes the outcome, who owns consequential decisions and how to recognize completion.
The agent chooses the approach within the user's authorization and the project's acceptance criteria.

| Task | Commands |
|---|---|
| Establish or audit a project foundation | `project-foundation` |
| Find consequential assumptions | `find-blind-spots` |
| Settle product choices | `run-discovery-interview` |
| Publish an implementable feature issue | `plan-feature` |
| Deliver a feature, phase or one increment | `run-feature`, `run-phase`, their `-direct` and `-models` modes, `run-feature-stage`, `run-subphase` |
| Independently review and repair a change | `run-codex-review-loop`, `run-claude-review-loop`, `run-qwen-review-loop` |
| Understand and reduce test cost | `analyze-tests` |
| Retire obsolete project materials | `clean-project` |
| Learn across sessions | `teach` |

The Bun installer supports Codex, Claude Code, Pi, OpenCode and Hermes Agent.

## Quick start

Install [Bun](https://bun.com/docs/installation), then run:

```bash
bunx @ivni/project-foundation
```

Choose `Install / update`. The wizard reuses an existing installation's agents, scope, and method,
or lets you choose different settings. On a first installation, all eighteen skills are preselected.
For an existing installation, updates are preselected and absent skills are optional additions.
You can update installed skills and add others in one run, with one complete preview before writing
anything.

The skill registry is the source of truth: each registry key is also the package directory, native
target name, managed-store name, and receipt `skillId`. Adding another skill does not require a new
installer code path.

You can also open a flow directly:

```bash
bunx @ivni/project-foundation install
bunx @ivni/project-foundation@latest update
bunx @ivni/project-foundation remove
```

`install` and `update` open the same wizard. Both update existing managed installations and offer
absent skills for installation; running both commands is unnecessary.

Nothing is installed globally as an executable. `bunx` downloads and runs the package for that
invocation. Use `@latest` for updates when you want to bypass ambiguity around cached package
resolution.

## Small-feature delivery

Use `$run-discovery-interview` when product decisions are open. Use `$plan-feature` to publish the
agreed behavior, discovery snapshot, stage checklist and acceptance criteria to one issue. One stage
is enough for a small feature. The issue owns scope and progress. Repeating publication resumes the
same issue and preserves existing work.

`$run-feature-stage` delivers one stage. `$run-feature` orchestrates fresh stage workers and uses
the installed stage skill and Codex review loop. `$run-feature-direct` completes the remaining stages
in the current agent using the independent Codex CLI review adapter. A recovered local commit resumes
at its pending issue update. Push, merge, release and deployment have separate authority.

## Phase delivery

A prepared phase's slice owns scope, dependencies and acceptance. `$run-subphase` delivers one
subphase. `$run-phase` delegates each subphase to a fresh worker using the installed subphase skill.
`$run-phase-direct` delivers the phase in the current agent with an independent CLI reviewer.
Use an installed review loop for phase execution. Choose subphases for their independently verifiable
outcomes. The workflow ends at the selected phase boundary.

## Model-based execution

Use `$run-feature-models` or `$run-phase-models` to keep the main chat responsible for the outcome
and delegate implementation and advice through the host's approved native models. The agent chooses
sufficient model/effort pairs for the work, preferring lower relative cost and then speed. It may
reuse an executor or run independent jobs concurrently. Conflicting writes stay serialized and
independent reviewers receive a fresh context. Existing schema-2 catalogs and in-flight selections
remain supported. See [runtime compatibility](docs/compatibility.md#native-model-role-variants).

## Test-suite analysis

`$analyze-tests` identifies where changes would save time or maintenance and which failures the
suite would still detect. Select the proposals to apply in a subsequent request.

## Project cleanup

`$clean-project` deletes spent screenshots, traces, build output, unused project container images
and obsolete tests, starting with the largest accumulations. Disposable artifacts need no backup.
Keep the specific material still used by the product, a test or an open task. Ask for an audit
to receive recommendations only.

## Supported environments

| Agent | User scope | Project scope |
| --- | --- | --- |
| Codex | `~/.agents/skills` | `.agents/skills` |
| Claude Code | `~/.claude/skills` | `.claude/skills` |
| Pi | `~/.pi/agent/skills` | `.pi/skills` |
| OpenCode | `~/.config/opencode/skills` | `.opencode/skills` |
| Hermes Agent | `~/.hermes/skills` | Not supported |

The installer understands cross-agent discovery. For example, Codex, Pi, and OpenCode can share
one `.agents/skills` target instead of receiving redundant copies.

## Safety model

- Every mutation is preceded by a preview.
- A multi-skill operation uses an outer compensating transaction, so a later skill failure rolls
  back earlier skill mutations from the same confirmation.
- Existing unmanaged content is never overwritten silently.
- Locally modified managed installs can be shown as a diff, kept, removed, or backed up first.
- Multi-path operations use compensating rollback when a write fails.
- Downgrades are rejected.
- The installer never writes `.git` or mutates the index, branches, commits, or worktrees. Project-scope files can change the working tree and remain the user's Git responsibility.
- No telemetry is collected.

## Documentation

- [Installation](docs/installation.md)
- [Targets and scopes](docs/targets-and-scopes.md)
- [Copy vs link](docs/copy-vs-link.md)
- [Updating](docs/updating.md)
- [Removing](docs/removing.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Compatibility sources](docs/compatibility.md)
- [Development](docs/development.md)
- [Release process](docs/release.md)

## Development

```bash
bun install --frozen-lockfile
bun run check
```

The public package is the repository root. The private workspaces under `packages/` separate the
CLI source from the eighteen raw skill payloads. See [Development](docs/development.md) for the full
layout and verification workflow.

## License

[MIT](LICENSE)
