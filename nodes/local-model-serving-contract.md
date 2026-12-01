---
id: local-model-serving-contract
title: "Local Model Serving Contract"
summary: "A local model serving contract binds an application to an explicit model endpoint, request/response behavior and resource boundary independently of where inference runs."
type: concept
tags: [ml/llm/inference]
prereqs: [local-llm-inference, http]
sources: [https://docs.ollama.com/api/introduction]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Local Model Serving Contract

## Meaning

A local model serving contract binds an application to an explicit model endpoint, request/response behavior and resource boundary independently of where inference runs.

## Mechanism

[[local-llm-inference]] says where numerical execution happens. A serving contract says how an application reaches that execution over [[http]]: base URL, route family, model identifier, request schema, streaming behavior, completion/error markers and supported options. A compatibility endpoint and a native endpoint can live on the same server without supporting identical fields.

Treat endpoint selection and model selection as separate configuration. A request reaching localhost may still select a cloud-backed model or trigger external tools; local addressing alone does not establish offline processing. Establish actual model identity, loading behavior, memory/concurrency limits and timeout/cancellation handling. Bind a listener only within its intended trust boundary; absence of local authentication is not authorization to expose it widely.

## One example

An application expects one JSON response but a server returns newline-delimited streaming events by default. It may parse the first event as a complete answer and silently truncate output. Select a documented nonstreaming mode or implement event assembly and verify the terminal event. Similarly, a native /api/chat route and a compatibility /v1 route need their own schema tests.

## Validation and check

What should an integration test prove? Correct model identity, complete responses, invalid-option errors, interrupted-stream handling and resource-bound behavior under representative concurrency. Monitor actual outbound traffic and log retention separately from functional correctness. A successful greeting request establishes reachability, not API equivalence, privacy or production capacity.

## Prerequisites

- [[local-llm-inference]]
- [[http]]

## Sources

- <https://docs.ollama.com/api/introduction>
