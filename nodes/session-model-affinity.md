---
id: session-model-affinity
title: "Session-Level Model Affinity"
summary: "Session-level model affinity reuses a validated model selection across a bounded task session while retaining eligibility checks, expiry and explicit escape paths."
type: concept
tags: [ml/llm/inference]
prereqs: [adaptive-model-effort-routing, agent-session-state, prompt-caching]
sources: [https://docs.planoai.dev/guides/llm_router.html#model-affinity]
status: explained
created: 2026-11-30
updated: 2026-11-30
---

# Session-Level Model Affinity

## Meaning

Session-level model affinity pins a selected model across related calls instead of independently classifying every call. It changes the lifetime of a routing decision, not the meaning of a model alias or the physical replica that serves it. It can preserve behavior and cache opportunities during a tool-using task, but does not itself keep provider state alive.

## Mechanism

On a new authorized task session, run [[adaptive-model-effort-routing]] over eligible candidates and store the accepted selection. Later calls resolve that session and reuse its selection, while still applying current permission and capability checks. Define expiry, capacity eviction, restart behavior, task boundaries and escalation when the chosen model cannot complete the work. [[agent-session-state]] keeps tool results and conversation history correlated; pinning a model does not reconstruct missing history.

Plano documents an affinity identifier and a decision cache, with process-local or shared backends. A multi-replica service must ensure that requests see coherent affinity state. Scope session lookup to the authenticated tenant rather than trusting a caller-supplied identifier as authority. Repeated identifiers across tenants must not expose another tenant's routing or content.

[[prompt-caching]] remains a separate optimization. Compatible model settings, an eligible matching prefix and provider retention rules still determine a hit. Model switching can prevent reuse on the new model without deleting an old model's cache. Conversely, staying pinned does not guarantee a hit after prefix changes or expiration.

## One example

A fictional four-call repair task is first routed to model A. Tool selection and analysis turns look like different intent classes, but the session keeps A. If an escalation requires a modality A lacks, the application validates a new eligible selection, records the transition and preserves tool-result semantics. Starting a distinct task creates a new decision boundary rather than inheriting A forever.

## Check your understanding

Is pinning always cheaper than rerouting? No. An initially poor choice may require more retries than a deliberate switch. Compare full-task cost, success, cache reads and writes, latency and escalation against per-call and fixed-model baselines. Include eviction, expiry, policy changes and failed provider calls. Price ratios alone cannot decide the result, and neither an affinity-cache hit nor a model-name match proves a provider prompt-cache hit.

## Prerequisites

- [[adaptive-model-effort-routing]]
- [[agent-session-state]]
- [[prompt-caching]]

## Sources

- <https://docs.planoai.dev/guides/llm_router.html#model-affinity>
