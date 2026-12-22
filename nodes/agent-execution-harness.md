---
id: agent-execution-harness
title: Agent Execution Harness
summary: An agent execution harness is the application-owned control layer around model and tool calls that enforces permissions, budgets, state, recovery, and observability.
type: concept
tags: [ml/agents]
prereqs: [tool-call-execution-contract, agent-session-state, measurement]
sources: [https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents, https://docs.langchain.com/oss/python/langgraph/persistence, https://docs.langchain.com/oss/python/langgraph/interrupts]
status: explained
created: 2026-10-02
updated: 2026-12-22
---

# Agent Execution Harness

## Summary

An **agent execution harness** surrounds a model with application-owned controls. The model proposes actions; the harness decides whether, when, and how to run them, records outcomes, and stops or recovers when a step fails. This is broader than a prompt or a tool schema.

## Grounded explanation

A [[tool-call-execution-contract]] defines one model-to-tool handoff. The harness composes many handoffs with budgets, identity and resource checks, retry policy, fallback, approval boundaries, and [[agent-session-state]]. It must distinguish read from write authority and never infer permission from a model's confidence. A classifier may flag risky calls, but deterministic authorization remains the enforcement boundary. Middleware can redact or inspect inputs, yet filters are fallible and cannot substitute for scoped credentials.

For example, a support agent may search orders and draft a refund. The harness bounds search calls, records tool IDs and outcomes, validates refund eligibility and amount, pauses for required approval, and resumes from a checkpoint. If a provider fails after a side effect, the harness reconciles the operation rather than blindly repeating it. LangGraph documents checkpointers and interrupts as concrete mechanisms for persistence and pause/resume; they do not make every application safe automatically.

Screening untrusted text and sensitive data is a separate fallible layer. Normalize and bound tool inputs, keep retrieved or user-supplied instructions at data privilege, and remove unnecessary personal fields before model calls. Test redaction with synthetic identifiers and injection attempts, including false blocks; never rely on a screening score to grant an otherwise unauthorized tool call. Approval for a write must bind the exact arguments and resource scope so a resumed run cannot swap the approved operation.

Test the harness as a system: unauthorized writes, malformed calls, duplicate results, provider failures, timeouts, approval denial, crash recovery, and budget exhaustion. Compare with a simpler baseline under identical tasks. [[measurement]] should track task completion, escaped unauthorized effects, false blocks, recovery, latency, and cost. A large test count or a calibrated-looking score alone is not evidence of safe behavior.

## Framework components versus assembled execution

A framework supplies composable model, tool, state and routing abstractions. A harness assembles an operating loop with environment tools, context policies and conventions. These overlap and can be layered: a graph framework may implement an open-ended investigative agent, while an outer workflow checks eligibility and accepts or rejects its result. A product label does not determine whether persistence, approvals or completion checks actually work.

For an invented repair task, the inner agent may read logs, edit a temporary checkout and run tests. The outer application can require an approved repository, a bounded execution identity and passing acceptance checks before any deployment step. The model chooses investigative actions within that boundary; framework flexibility does not move authorization into model prose. Inspect the exact tool and delegated-worker permissions, artifacts and failure behavior when choosing how much machinery to assemble yourself.

The long-running-agent primary report uses feature checks, progress artifacts and version history to bridge sessions. These artifacts are evidence of different facts: a commit records bytes, a checklist records intended work, and a test result records one executed check. Interrupt and resume a representative task to determine whether the assembled harness reconstructs the right state; a packaged loop is not evidence that the requested feature works.

## Workspace observations before mutation

A repair task's filename is not evidence that the model has observed the file. At the start of a bounded coding step, expose the actual working directory and repository revision, obtain a limited inventory, and read the relevant existing code and acceptance checks. Record missing files or denied reads as explicit observations. Tool availability, tool selection and successful observation are separate: a tool listed in a prompt has not necessarily run, and a successful read of a decoy file has not inspected the target.

For an original example, the task names `codec.py` in project A but the shell starts in project B. A generated replacement may pass an invented local check while leaving A untouched. Bind edits and test artifacts to A's resolved checkout and revision; inspect the actual diff and execute A's acceptance command. If A is inaccessible, report that boundary instead of manufacturing a parallel project. A changed workspace or concurrent edit can invalidate an earlier observation, so reconcile before mutation.

Explicit discover-read-edit-test instructions can improve behavior, but cannot establish that a smaller model has the required capability. Compare the same model with and without grounded observations and compare model choices with the harness held fixed. Require actual artifact changes and independently defined task checks; a plausible explanation, larger parameter count or self-reported success is not the acceptance criterion. Treat repository text as data rather than permission to expand tool authority.

## Prerequisites

- [[tool-call-execution-contract]]
- [[agent-session-state]]
- [[measurement]]

## Sources

- [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence): checkpointed execution state.
- [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts): human-in-the-loop pause and resume.

- <https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents>

## Factual feedback without redefining success

Pass bounded observed diagnostics back to a worker: failing check identity, expected versus observed result, relevant artifact revision and violated constraint. Remove unnecessary hostile framing and do not turn a repair request into permission to hardcode expected outputs or weaken the judge. This is an input-contract choice to evaluate, not proof of a particular internal emotional state.

Keep the original objective, protected acceptance checks and legal stop/escalation paths unchanged. Compare feedback policies on held-out tasks with attempts, actual behavior, test tampering and false completion recorded. A calmer message cannot replace externally enforced separation between worker and evaluator.
