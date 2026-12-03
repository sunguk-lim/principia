---
id: graph-query-user-defined-function
title: "Graph Query User-Defined Function"
summary: "A graph-query user-defined function embeds registered custom computation in query evaluation, extending expressiveness while adding a separately versioned execution and resource boundary."
type: concept
tags: [data/graphs]
prereqs: [graph, first-class-function, query-semantic-validation]
sources: [https://docs.falkordb.com/udfs/index.md]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Graph Query User-Defined Function

## Meaning

A user-defined function (UDF) lets a graph query call registered application logic alongside built-in operations. It can transform values, calculate scores or inspect permitted graph objects, depending on the database interface. Expressiveness does not establish that the function is efficient, deterministic, safe or available in every graph engine.

## Mechanism

A [[first-class-function]] is registered under a name with input, output, null, exception and side-effect semantics. The database invokes it during query execution. FalkorDB documents JavaScript UDF libraries and graph object interfaces; these are product-specific capabilities, not an assurance that arbitrary browser or host APIs are available. Library replacement changes executable behavior and needs explicit version and permission controls.

[[query-semantic-validation]] applies to the complete query, not only a successful function return. A similarity score must preserve the intended candidate and aggregation semantics. A function called after an expansive match can consume far more work than the same function after a selective indexed filter. Query planners may have less information about opaque custom logic than built-in predicates.

## One example

A fictional normalized-name function maps “ ALICE ” to “alice” before a comparison. Calling it for one million candidate nodes differs from filtering to 30 authorized candidates first and then normalizing. Both can return identical final matches, but their invocation count differs by orders of magnitude. The filter must be semantically valid; pushing it earlier must not discard candidates the task actually needs.

Version the function and test empty strings, missing properties, non-string inputs and Unicode policy. If it examines neighbors, define direction, edge types and traversal bounds. No function should infer broader data authority merely because it executes inside the database.

## Boundaries and check

Inspect the engine's actual sandbox, execution timeout, memory limits, allowed APIs and exception propagation. Treat them as verified configuration, not inherent UDF properties. Benchmark invocation counts and whole-query latency, and compare with a built-in operator or preprocessing when suitable. Can a convenient pre-built UDF library remove every need for custom correctness checks? No. It supplies code, while the application still owns semantic acceptance and resource policy.

## Prerequisites

- [[graph]]
- [[first-class-function]]
- [[query-semantic-validation]]

## Sources

- <https://docs.falkordb.com/udfs/index.md>
