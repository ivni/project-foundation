# Project checks

Expose the actual commands and acceptance conditions a contributor needs. Reuse existing CI and
local checks. For a release, agree what proves the artifact works and what recovery looks like.
For projects with UI requirements, preserve the agreed [acceptance](ui-verification.md).
When a project uses a canonical agent contract and harness pointers, the optional
[contract check](../templates/check-agent-contract.sh) verifies their size and consistency.
