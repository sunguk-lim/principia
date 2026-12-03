---
id: graph-workload-benchmarking
title: "Graph Workload Benchmarking"
summary: "Graph workload benchmarking compares equivalent graph queries and service contracts under a declared dataset, execution state and offered load rather than promoting one latency ratio to an architectural law."
type: concept
tags: [data/graphs]
prereqs: [graph, load-testing, query-semantic-validation, memory-hierarchy]
sources: [https://grafana.com/docs/k6/latest/testing-guides/test-types/, https://docs.falkordb.com/cypher/return.md]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Graph Workload Benchmarking

## Meaning

A graph database benchmark measures a specific workload and service contract. Graph size alone does not describe that workload: edge types, degree distribution, selected start vertices, traversal depth, updates and result size can change the work dramatically. An architectural explanation is a hypothesis for a result, not a substitute for an equivalent comparison.

## Mechanism

First establish [[query-semantic-validation]]: both systems must return the same intended records, multiplicities and ordering conventions. Count, existence and materialized-path queries are not interchangeable. Record versions, query plans, indexes, constraints, durability, isolation, hardware and client placement. State whether planning, data loading, conversion and client transfer are inside the timing boundary.

Then perform [[load-testing]] with a declared arrival model, concurrency, warmup, duration and failure policy. Record throughput, latency quantiles, timeouts, errors and saturation. Include realistic degree skew and read/update mixtures. [[memory-hierarchy]] motivates cold-cache versus warm-cache trials and explains why resident data and disk-backed data are different conditions, not merely implementation quality.

## One example

A fictional system A returns a two-hop count in 8 ms while B returns 10,000 complete paths in 40 ms. The ratio 40/8=5 is not an equivalent-query speedup: the output contracts differ. After matching both to the count query, suppose A takes 8 ms and B 12 ms at the same load. That observed ratio is 1.5 for this condition. If A times out at higher concurrency while B remains stable, the low-load ratio still does not rank their capacity.

## Boundaries and check

Measure total memory including index and runtime overhead, not only adjacency values. Retain query text, generator seed, raw samples and failure denominators. Tail quantiles require enough requests; excluding timed-out requests can make the apparently fastest system the one that dropped difficult work. Repeat across representative query families and report uncertainty rather than selecting a best-case multiplier.

Can one vendor's “hundreds of times faster” headline establish universal performance? No. It requires reproducible matched evidence, and even a valid measurement remains scoped to its workload. Do not infer strict language compatibility or tenant isolation from benchmark speed.

## Prerequisites

- [[graph]]
- [[load-testing]]
- [[query-semantic-validation]]
- [[memory-hierarchy]]

## Sources

- <https://grafana.com/docs/k6/latest/testing-guides/test-types/>
- <https://docs.falkordb.com/cypher/return.md>
