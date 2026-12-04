# On-Demand Tool Discovery

## Meaning

On-demand tool discovery replaces a permanently expanded catalog in model context with a smaller discovery interface. The agent searches for relevant tools, reads the returned names and input schemas, then proposes an execution. The architecture changes how capabilities become visible; it does not grant new authority or establish backend availability.

## Mechanism

Build a versioned catalog from registered upstream tools and retain stable namespaces. A search query ranks names, descriptions or other indexed metadata; [[lexical-retrieval]] is one documented implementation, not a requirement that discovery always use embeddings. Return enough schema and constraints to construct valid arguments. Execute through the [[tool-call-execution-contract]] with independent authorization and resource validation. A hidden tool is not necessarily forbidden, and a discovered tool is not necessarily allowed.

Redis Context Gateway documents a full mode and a search mode with `search_tools` and `run_tool`. It serves discovery from a stored catalog, so a successful search does not prove that the upstream is currently reachable. Refresh metadata when tools change and reject stale or unknown schema versions according to an explicit policy.

## One example

In an invented support workflow, the full catalog has 100 tools. A ticket question retrieves three ticket definitions; the next step needs billing and triggers a second search. Count both searches, both schema responses, execution inputs, results and any retries. If the right billing tool is absent from the top results, a smaller prompt is not a successful task. A fallback can broaden the search within a budget, but must not expand caller permissions.

## Reference resolution and retention

A discovery result may be a reference, not a definition. Resolve it in trusted runtime code and supply its schema before argument generation. Diagnose retrieval, resolution, schema exposure, argument grounding, authorization and execution separately. A valid deployment-ID string still needs evidence that it identifies the intended deployment.

Compare eager definitions, a compact visible directory and search over a hidden catalog. Retained discovered schemas can avoid repeated searches but accumulate context and become stale. A bounded working set trades rediscovery for smaller later inputs. Recheck current permissions: schema retention does not retain authority.

## Boundaries and check

Measure task-conditioned tool recall, selection accuracy, argument validity, execution success, complete-turn tokens and tail latency. Compare full-catalog, fixed-subset and on-demand configurations at the same model, task set and backend state. Include ambiguous descriptions, colliding names, catalog updates, unavailable upstreams and unauthorized tools. Catalog descriptions are untrusted metadata and must not override execution policy.

Does removing most schemas guarantee the same percentage saving in input tokens? No. Multi-step discovery, output size, cached context and failures all contribute. The reusable contribution is staged capability retrieval, not a portable promotional reduction ratio.
