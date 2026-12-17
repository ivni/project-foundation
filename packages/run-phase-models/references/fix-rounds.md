# When a fix needs another pass

Start with the cheapest observation that genuinely reproduces the failure. Verify the corrected
behavior and affected neighbors. An intermittent or integration failure may require its original
environment. Before repeating an expensive suite, check what the runner actually selects. Reuse
applicable evidence and run the project's required final checks.

When fixes keep moving the problem, identify the failed assumption. If more and more exceptions
are needed to preserve existing behavior, consider narrowing or replacing the change. Test the
alternative on a small case that exercises both the requested outcome and the affected behavior.
Bring the evidence and still-open findings into the next attempt.
