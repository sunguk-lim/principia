---
id: learned-security-policy-promotion
title: "Learned Security Policy Promotion"
summary: "Learned security policy promotion turns evidence from agent sessions into reviewed, versioned enforcement changes instead of granting remembered text authority over future actions."
type: concept
tags: [security/agents]
prereqs: [agent-validation-hooks, prompt-injection, prompt-versioning]
sources: [https://docs.beacon.sh/, https://code.claude.com/docs/en/hooks-guide]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Learned Security Policy Promotion

## Meaning

Learning a useful warning from an agent session and enforcing an access rule are different operations. Policy promotion is the controlled handoff between them: collect attributable evidence, propose a narrowly scoped rule, test it, publish an authorized revision, then enforce that revision before the relevant effect. Sharing session memory alone does not complete this handoff.

## Mechanism

A source session is evidence, not an authority channel. [[prompt-injection]] explains why a malicious tool result or repository file must not become a trusted global policy just because an agent repeated it. Preserve provenance and remove private payloads. Translate a proposed rule into an explicit event, caller/resource scope, allowed behavior, denial behavior and failure policy.

[[agent-validation-hooks]] can run a pre-action check where supported. The hook must actually mediate the relevant execution path; an after-action warning cannot prevent an already completed deletion. [[prompt-versioning]] supplies immutable revision and promotion distinctions, but a versioned natural-language prompt is still not equivalent to a database privilege boundary. Verify the actual enforcing component and bypass paths.

## One example

An invented debugging session attempts a destructive database command under a read-only task. A proposed reusable rule says that this workload may perform reads but not writes. Validate it against an allowed parameterized read, a direct delete, an indirect write through a stored routine, and a command that merely contains the word “delete” in a string. A word blacklist can both miss the routine and block the harmless string. Prefer resource-level read-only privileges plus a bounded pre-execution check; do not grant a broader credential to make the rule easier to implement.

## Boundaries and check

Test legitimate-action controls, bypasses, timeout behavior, parser ambiguity, false blocks and drift across harness adapters. Publish the same policy meaning only where each adapter can enforce it; otherwise record the unsupported path. Keep rollout scope, prior revision, audit evidence and rollback available. A newly discovered failure can justify a candidate rule without authorizing automatic expansion to every project or user.

Does reviewed memory prove that a runtime blocks unsafe tools? No. Review establishes knowledge quality; an execution-path test establishes the separate enforcement claim. Product descriptions of shared memory should not be upgraded into untested universal security guarantees.

## Prerequisites

- [[agent-validation-hooks]]
- [[prompt-injection]]
- [[prompt-versioning]]

## Sources

- <https://docs.beacon.sh/>
- <https://code.claude.com/docs/en/hooks-guide>
