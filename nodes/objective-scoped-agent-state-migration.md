---
id: objective-scoped-agent-state-migration
title: "Objective-Scoped Agent State Migration"
summary: "Objective-scoped agent state migration carries forward only retained knowledge and execution state whose applicability and authority remain valid under a changed task objective."
type: concept
tags: [ml/agents]
prereqs: [agent-memory-reconciliation, agent-session-state, version-controlled-agent-memory]
sources: [https://docs.langchain.com/oss/python/concepts/memory, https://docs.langchain.com/oss/python/langgraph/persistence]
status: explained
created: 2026-12-05
updated: 2026-12-05
---

# Objective-Scoped Agent State Migration

## Meaning

An agent's objective can change while its tools and model remain the same. State migration is the explicit decision about what earlier knowledge, plans, preferences and execution progress may influence the new objective. Reusing every record risks carrying obsolete instructions forward; deleting everything discards still-useful knowledge. Scope, not age alone, determines eligibility.

## Mechanism

[[agent-session-state]] distinguishes current-run progress, conversation meaning and durable cross-session memory. First inventory those lifetimes rather than copying one undifferentiated state object. A fact about a service endpoint, an old-goal ranking preference and a partially executed action have different migration requirements.

For each retained record, keep its owner, origin, applicable task or objective, time bounds and schema revision. Compare its meaning with the new objective using [[agent-memory-reconciliation]]. An old preference can remain historically true while no longer controlling the current action. Revalidate facts that may have changed, quarantine unsupported instructions and preserve uncertainty rather than silently rewriting history.

Use [[version-controlled-agent-memory]] to prepare an inspectable proposed revision against a recorded base. Validate the resulting current view and publish related changes together; detect a changed base before overwriting concurrent updates. A reversible memory revision cannot undo an external side effect. An in-flight action needs receipt-based reconciliation before deciding whether a new run should continue, stop or seek further authorization.

Separate retrieval eligibility from stored provenance. An old-goal plan may remain authorized historical evidence without being inserted as active guidance. An application-owned scope filter can exclude it before semantic ranking. Similarity to the new request is not evidence that the old plan is applicable or permitted.

## One example

An invented maintenance assistant changes from minimizing recovery time to producing a read-only incident report. Its retained records include a current service map, a procedure recommending immediate restarts, a preference for short diagnostic output and a run flag saying that a restart was dispatched.

Keep the service map only after checking freshness. Reevaluate the formatting preference under the report requirements. Keep the restart procedure as historical evidence but exclude it from active instructions because the new goal permits no restart. Do not migrate the dispatched-action flag into a fresh run's completed-step set. Determine the old action's actual outcome from its receipt; the change of objective cannot make a previously issued operation disappear.

## Validation and limits

Test unchanged facts, obsolete plans, valid scoped procedures, corrected preferences, revoked owner access, stale bases and unknown external outcomes. Verify both the retained current view and what the next model request can actually retrieve. Compare full carryover, full reset and selective migration on independent new-objective tasks, reporting regressions as well as retained benefit.

LangGraph documents thread checkpoints, cross-thread namespaces and memory types; those interfaces enable a scoped design but do not automatically infer applicability or supply a universal migration algorithm. The migration policy and example here are independent application design. Merely adding an objective field does not enforce it.

## Prerequisites

- [[agent-memory-reconciliation]]
- [[agent-session-state]]
- [[version-controlled-agent-memory]]

## Sources

- <https://docs.langchain.com/oss/python/concepts/memory>
- <https://docs.langchain.com/oss/python/langgraph/persistence>
