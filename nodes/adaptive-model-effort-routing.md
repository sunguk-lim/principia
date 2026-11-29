---
id: adaptive-model-effort-routing
title: Adaptive Model-and-Effort Routing
summary: Adaptive model-and-effort routing selects a model and inference budget per request using expected quality, latency, cost, and switching penalties rather than one fixed model.
type: concept
tags: [ml/llm/inference]
prereqs: [decision-score-action-gate, inference-cost-break-even, prefix-caching, latency-percentile]
sources: [https://docs.planoai.dev/guides/llm_router.html, https://openrouter.ai/docs/guides/routing/routers/auto-router, https://openrouter.ai/typesafe/jev-router]
status: explained
created: 2026-10-03
updated: 2026-11-30
---

# Adaptive Model-and-Effort Routing

## Summary

A routing layer can choose both *which* model handles a request and *how much* reasoning or compute budget it receives. The objective is to satisfy a task-quality target at acceptable latency and cost, not simply to select the cheapest model on every turn.

## Grounded explanation

A router observes permitted request features such as task type, input size, tool needs, and prior failures. A bounded decision then selects a model and effort tier. A [[decision-score-action-gate]] must convert uncertain model predictions into allowed choices and an abstain or fallback path. The routing policy should reject models lacking required modalities or tools before cost optimization.

The decision is sequential. In a continuing conversation, switching models can lose reusable prompt state and [[prefix-caching]] benefits; staying on a slightly more expensive model may cost less than a cold switch. Likewise, raising effort on the current model can improve a hard turn without a provider change. Compare expected gain against extra tokens, latency, cache loss, and the probability of retry or escalation. This is distinct from GPU model residency: routing chooses an endpoint or model policy, while residency manages loaded weights on serving hardware.

Build a fixed-model baseline on the same labeled task mix. Replay or randomize routing decisions with enough overlap to estimate task success, p50/p95 latency, accepted-answer cost, cache-hit rate, switching frequency, and failure rate. A router's explanation metadata is useful for debugging but not proof that its choice was optimal. Monitor distribution shift and keep explicit fallback behavior; a timeout or malformed routing answer needs a documented policy, not an implicit assumption that another router will intervene.

## Fail-closed routing errors

Router errors are policy events, not model choices. A timeout, malformed label, unsupported model, missing required score or invalid effort tier must not silently select an endpoint that bypasses eligibility checks. Reject before downstream dispatch when no authorized decision exists. A fallback is acceptable only if it is separately declared, independently eligible and observable; a convenience default that ignores mandatory constraints is fail-open behavior.

In an invented request, only models A and B satisfy a tenant's processing policy. The router returns nonexistent model C with a valid-looking score. A parser success is insufficient: membership validation fails, so dispatch stops or enters an explicitly authorized fallback to A or B. Sending the request to a cheap global endpoint instead would change the policy boundary, even if that endpoint answers correctly. Failure to obtain a decision need not imply rejection of every request forever; bounded retry and human escalation are separate documented actions.

Inject timeouts, truncated responses, unknown models and stale capability records. Verify that no model request occurs before decision validation, and measure rejected requests, retry cost and fallback frequency alongside quality and latency. Preserve the same region, data-policy, tool and resource constraints in every branch. Product-specific error codes and fallback defaults should be checked against deployed documentation rather than inferred from a generic router name.

## Learned request classification is not the selection policy

A learned router can infer domain and requested action, then map that inference to a declared pool of eligible models. Keep classification, eligibility and optimization separate. A correct label such as “code explanation” does not prove that a cheap candidate supports the needed input or meets the quality target; nor does a preference-aligned router's training label certify task completion.

For an invented request, the classifier predicts “translate” while the request also requires a structured tool response. The application first filters candidates by the required tool/schema contract, then applies its price or latency policy. If the classifier is uncertain or returns an unknown label, use a declared eligible fallback or abstain rather than guessing an unrestricted endpoint. Classifier confidence and a required success probability are not interchangeable.

Evaluate domain/action confusion, ambiguous and shifted requests, multilingual input and unsupported modalities. Tune on one cohort and assess end-to-end outcomes on held-out tasks. Include classifier tokens, latency, retries and cache effects in the accounting; an extremely small router can still cost more than the calls it saves. Primary Plano documentation illustrates preference-aligned domain/action selection and separately configured candidate policies, but model versions and ranking details are implementation contracts, not universal routing laws.

## Prerequisites

- [[decision-score-action-gate]]
- [[inference-cost-break-even]]
- [[prefix-caching]]
- [[latency-percentile]]

## Sources

- [OpenRouter Auto Router documentation](https://openrouter.ai/docs/guides/routing/routers/auto-router): public example of prompt-dependent model selection and cost tiers.
- [OpenRouter Jev Router API](https://openrouter.ai/typesafe/jev-router): documented model-and-effort routing surface; product-specific claims require workload testing.

- <https://docs.planoai.dev/guides/llm_router.html>
