---
id: on-demand-tool-discovery
title: "On-Demand Tool Discovery"
summary: "On-demand tool discovery searches a catalog for relevant tool definitions before execution, reducing exposed schema volume while adding retrieval, freshness and authorization obligations."
type: concept
tags: [ml/agents]
prereqs: [tool-call-execution-contract, lexical-retrieval]
sources: [https://redis.io/docs/latest/develop/ai/context-engine/context-gateway/concepts, https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool]
status: explained
created: 2026-12-04
updated: 2026-12-05
---

# On-Demand Tool Discovery

## Meaning

On-demand tool discovery replaces a permanently expanded catalog in model context with a smaller discovery interface. The agent searches for relevant tools, reads the returned names and input schemas, then proposes an execution. The architecture changes how capabilities become visible; it does not grant new authority or establish backend availability.

## Mechanism

Build a versioned catalog from registered upstream tools and retain stable namespaces. A search query ranks names, descriptions or other indexed metadata; [[lexical-retrieval]] is one documented implementation, not a requirement that discovery always use embeddings. Return enough schema and constraints to construct valid arguments. Execute through the [[tool-call-execution-contract]] with independent authorization and resource validation. A hidden tool is not necessarily forbidden, and a discovered tool is not necessarily allowed.

Redis Context Gateway documents a full mode and a search mode with `search_tools` and `run_tool`. It serves discovery from a stored catalog, so a successful search does not prove that the upstream is currently reachable. Refresh metadata when tools change and reject stale or unknown schema versions according to an explicit policy.

## One example

In an invented support workflow, the full catalog has 100 tools. A ticket question retrieves three ticket definitions; the next step needs billing and triggers a second search. Count both searches, both schema responses, execution inputs, results and any retries. If the right billing tool is absent from the top results, a smaller prompt is not a successful task. A fallback can broaden the search within a budget, but must not expand caller permissions.

## Boundaries and check

Measure task-conditioned tool recall, selection accuracy, argument validity, execution success, complete-turn tokens and tail latency. Compare full-catalog, fixed-subset and on-demand configurations at the same model, task set and backend state. Include ambiguous descriptions, colliding names, catalog updates, unavailable upstreams and unauthorized tools. Catalog descriptions are untrusted metadata and must not override execution policy.

Does removing most schemas guarantee the same percentage saving in input tokens? No. Multi-step discovery, output size, cached context and failures all contribute. The reusable contribution is staged capability retrieval, not a portable promotional reduction ratio.


## Separate references, definitions and execution

Discovery can return a reference rather than the full callable contract. The runtime must resolve the reference against a trusted registry and make the definition available before the model fills arguments. Anthropic's tool-search documentation specifies references that the API expands into definitions; a custom integration must implement its own corresponding handoff rather than assume a returned name is sufficient. Inspect the actual next model input when diagnosing this boundary.

Three catalog arrangements have distinct costs. Eager exposure places all definitions in the initial input. A visible compact directory exposes capability names and short descriptions while deferring detailed schemas. Search over a hidden catalog instead requires a query before relevant names become visible. A visible directory is not free at large scale; a hidden catalog can miss a capability through poor query or ranking. Hybrid arrangements can keep a few frequent tools eager and defer the rest. These are architectural choices, not interchangeable protocol guarantees.

## Diagnose the stage that actually failed

In an invented read-only incident investigation, discovery returns a log-search reference. First verify resolution into the correct definition. Then ground the deployment ID in an observed inventory, not a guessed string. Validate the time range, check caller authority, execute the request, and associate its result with that call. Only the returned logs can motivate the next search for a deployment inspection tool.

Label failures separately: no relevant search result, unresolved reference, missing or stale definition, wrong argument identity, denied authority, unavailable backend and misleading result interpretation. A search hit can coexist with failure at any later stage. Prompting the model to select better cannot repair a runtime that never supplies the discovered schema. Redact diagnostic traces while preserving enough stage identity to reproduce the failure.

## Bound the lifetime of discovered definitions

Discovery need not be repeated on every step: a runtime may retain definitions for later decisions. But accumulating every discovered schema eventually recreates context growth. Make retention and eviction an explicit application policy, keyed to tool identity and schema version. Before invoking a formerly loaded tool, enforce current permissions and freshness; a remembered definition is not a cached authorization grant. Redis's stored catalog and Anthropic's reference expansion are primary examples of discovery mechanisms, not evidence that every runtime uses the same persistence policy.

Compare retaining all discovered tools with a bounded working set or rediscovery, including repeated tasks, schema changes and revoked access. Measure complete-task tokens, cached versus uncached input where applicable, discovery calls, latency, wrong-schema calls and task completion. Eviction can save later context while adding search work. Report those opposing costs rather than inferring total savings from the initial prompt alone.

## Prerequisites

- [[tool-call-execution-contract]]
- [[lexical-retrieval]]

## Sources

- <https://redis.io/docs/latest/develop/ai/context-engine/context-gateway/concepts>

- <https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool>
