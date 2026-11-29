---
id: agent-edit-interface
title: Agent Edit Interface
summary: An agent edit interface turns a proposed file change into a validated, uniquely targeted, reviewable filesystem mutation with explicit failure results.
type: concept
tags: [ml/agents]
prereqs: [tool-call-execution-contract, agent-execution-harness, measurement, optimistic-concurrency-control]
sources: [https://swe-agent.com/latest/background/aci/, https://git-scm.com/docs/git-apply, https://developers.openai.com/api/docs/guides/function-calling]
status: explained
created: 2026-10-11
updated: 2026-11-30
---

# Agent Edit Interface

## Summary

A coding agent needs more than permission to run a shell: it needs a predictable contract for changing files. An **agent edit interface** accepts a structured change request, validates its target and expected old content, applies the change or rejects it without a partial write, and returns a result the agent can inspect. This is a specialization of the [[tool-call-execution-contract]] enforced by an [[agent-execution-harness]].

## Mechanism

A content-anchored replacement can take `path`, `old_text`, and `new_text`. The executor counts exact matches in the current file. If the count is one, it replaces that occurrence and reports the resulting diff; if zero or more than one, it makes no change and reports the count. The caller can then reread the file and choose a larger context or another method. The unique-match rule prevents a plausible-looking edit from silently changing the wrong occurrence. The tool must also bound file size, path scope, encoding behavior, and concurrent modification. A version or content-hash precondition prevents a read–edit race from overwriting a newer file.

A patch-based interface instead supplies context lines and hunks. It is useful for multi-location edits, review, and interoperating with Git. Git's `apply --check` and atomic application behavior illustrate preflight validation; a patch does not inherently require the model to count exact current line numbers, since context helps locate hunks. Neither interface is universally reliable: content replacement is ambiguous for repeated text; contextual patches can fail after surrounding lines change. A new-file operation should be explicit and reject accidental overwrite. The harness should keep exploratory commands separate from authorized writes, then require syntax checks and tests after edits where appropriate.

## Example and validation

Suppose `retries = 3` occurs in both development and production settings. A request replacing that string globally is ambiguous. The tool returns “2 matches, no write.” The agent reads the containing section and supplies a unique surrounding block. If another process modifies the file meanwhile, the version precondition rejects the stale edit. A successful tool response proves only that the requested bytes changed, not that the program is correct.

Compare structured replacement, contextual patching, and shell editing on the same model, repository tasks, and time budget. With [[measurement]], record failed or ambiguous applications, unintended file changes, valid final patches, test outcomes, repair attempts, latency, and cost. Training-format familiarity may affect results, but that is a separate held-out harness-transfer question, not a property proved by any one edit failure.

## Boundary context and transactional validation

A numeric line span identifies bytes only relative to a specific file revision. Return the lines immediately outside a proposed span so the agent can see existing closing delimiters and indentation. After any edit, invalidate old coordinates or require the original revision; a unique-content anchor can reject drift, but repeated text still needs disambiguation. A viewer window is an observation policy, not a proof that the model saw every relevant dependency.

A **lint-gated edit** stages a candidate against a known base, runs bounded parse or lint checks, and publishes only an accepted candidate. A failed candidate leaves the original unchanged and returns the diagnostic, current surrounding lines and current revision. A passing candidate returns the resulting diff and refreshed window. With [[optimistic-concurrency-control]], the final base-version comparison and publication must be one protected operation; checking a hash and later replacing a file without coordination still leaves a race. Keep checks on a disposable candidate from causing unrelated effects.

For an invented file, the agent replaces lines 40–45 and adds a closing brace that already exists on line 46. A syntax gate can reject the duplicate and expose lines 38–48. If the original file already fails a linter, distinguish inherited failures from newly introduced ones using an explicit baseline policy; otherwise the gate can block every useful repair. Missing check dependencies are infrastructure failures, not proof that a patch is invalid.

Immediate feedback localizes repair before later actions depend on broken state. It is distinct from a post-edit hook that merely reports a problem after mutation. Syntax acceptance still does not establish behavior: targeted tests and contract checks remain necessary. Test boundary omissions, stale coordinates, concurrent writers, inherited diagnostics, valid fixes and semantic regressions. Compare false rejections, escaped defects, recovery steps and total latency. SWE-agent documents edit-time lint rejection as one ACI choice; it does not establish a universal smallest fix for all coding agents.

## Prerequisites

- [[tool-call-execution-contract]]
- [[agent-execution-harness]]
- [[measurement]]
- [[optimistic-concurrency-control]]

## Sources

- [Git `apply`](https://git-scm.com/docs/git-apply): patch validation, context, and application semantics.
- [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling): application-owned execution of structured tool calls.

- <https://swe-agent.com/latest/background/aci/>
