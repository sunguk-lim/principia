---
id: recursive-language-model
title: Recursive Language Model
summary: A recursive language model treats a long input as external program-accessible state and uses bounded model subcalls over selected or computed pieces rather than feeding the entire input to one call.
type: concept
tags: [ml/agents]
prereqs: [context-window, interpreter, agent-execution-harness]
sources: [https://arxiv.org/abs/2512.24601, https://alexzhang13.github.io/rlm/]
status: explained
created: 2026-12-30
updated: 2026-12-30
---

# Recursive Language Model

## Meaning

A recursive language model (RLM) is an inference-time scaffold, not a new transformer architecture or an enlarged attention window. A long input lives in external state. The root model sees a way to address that state and can decide which operations and subqueries to perform. Every individual model invocation still has its finite [[context-window]].

## Mechanism

The implementation in Zhang, Kraska, and Khattab's work exposes the input as a variable in a persistent code environment. An [[interpreter]] executes operations chosen by the model: inspect a bounded sample, filter or slice the input, transform data, and invoke a child model on a constructed subproblem. It can retain intermediate values in that environment and return bounded execution observations to the root model. Child calls can themselves use the scaffold, or simply be ordinary bounded model calls; a deep recursion tree is not required for every query.

Unlike compressing the entire history into a summary, the input remains available for later targeted inspection. Unlike a single retrieval pass, a program can iterate over partitions, combine intermediate results or revisit evidence; it still needs a correct search or decomposition strategy. It does not guarantee every relevant input is examined.

## One example

Consider an invented collection of 20,000 records, each with a category, timestamp and free-text note. The task asks how many distinct records from a specified month describe a delayed shipment. A program can select records by timestamp exactly, partition those records, and ask child models to label ambiguous notes. Store classifications keyed by record identity, verify coverage of the selected set, and count unique positive labels in code. The root model need not ingest all their full text.

If the filtering code excluded relevant records or the child labels are inaccurate, the final count is wrong even if its arithmetic is exact. Comparing the chosen IDs against an independent reference isolates selection from classification failures.

## Boundaries and validation

The [[agent-execution-harness]] must enforce isolation, access restrictions and an explicit cumulative budget for iterations, recursion depth, child calls, tokens, wall time and retained state. Document text is untrusted data; placing it in a variable does not remove injection risk or authorize arbitrary code/network operations. A child can return errors or unsupported claims; the root must reconcile partial coverage and stop on budget exhaustion instead of declaring a complete result.

Evaluate on tasks that require sparse retrieval, evidence distributed across the full input, and cross-partition joins. Compare direct long-context processing, a search-only scaffold and a nonrecursive chunked baseline at matched budget and task coverage. Report success, evidence completeness, total token and resource cost, child-call distribution, and tail latency; fewer root-context tokens do not establish lower total cost. The paper's benchmark improvements are task- and model-dependent, not a general unlimited-context guarantee.

## Prerequisites

- [[context-window]]
- [[interpreter]]
- [[agent-execution-harness]]

## Sources

- [Zhang, Kraska, and Khattab, Recursive Language Models](https://arxiv.org/abs/2512.24601): external input state and programmatic model subqueries.
- [Authors' implementation overview](https://alexzhang13.github.io/rlm/): persistent code environment and recursive query interface.
