---
id: bootstrapped-demonstration-search
title: "Bootstrapped Demonstration Search"
summary: "Bootstrapped demonstration search collects metric-accepted program executions as few-shot examples and evaluates alternative demonstration configurations for a reusable program."
type: concept
tags: [ml/llm/programming]
prereqs: [prompt-program-optimization]
sources: [https://dspy.ai/current/api/optimizers/BootstrapFewShotWithRandomSearch/]
status: explained
created: 2026-12-01
updated: 2026-12-01
---

# Bootstrapped Demonstration Search

## Meaning

A bootstrapped demonstration is an example derived from an actual execution, rather than necessarily a human-written input/output pair. A search can collect accepted executions, vary which examples appear in each module’s context, and select the configuration with the strongest measured task outcomes. This is one concrete method of [[prompt-program-optimization]], not weight training.

## Mechanism

Run a student or teacher program on construction examples and evaluate the resulting outputs with a declared metric. When a run meets the acceptance rule, its module inputs and outputs can become demonstration candidates. Then vary example order, count or subset, execute each resulting program on search-validation tasks and retain its exact configuration and task-wise scores.

DSPy’s `BootstrapFewShotWithRandomSearch` implementation includes zero-shot, labeled-example, unshuffled bootstrapped and randomized candidates. Its randomized candidates shuffle training examples and vary the bootstrap count; the precise search space is version-specific. The implementation can reuse training examples for validation when no separate validation set is supplied. That convenience does not make the resulting score independent evidence.

A correct final output does not establish that every intermediate module step is correct. A flawed rewrite may accidentally retrieve a useful passage, so accepting every intermediate value without scrutiny can preserve a brittle shortcut. Decide whether the acceptance metric is sufficient for each module or whether additional local evidence is needed. Exclude hidden answers, private fields and evaluation-only metadata from deployed demonstrations.

## One example

An invented program answers documentation questions. One accepted run produces a useful rewritten query and an answer citing the correct version. Retain their exact associations as possible demonstrations. A second run has a correct answer but silently uses the wrong version’s passage; reject that demonstration under a provenance-aware rule. Compare a configuration using two accepted examples with zero-shot and four-example alternatives on separate cases. More examples can consume context without improving the next decision.

## Validation and check

Test example leakage, incorrect acceptance labels, order sensitivity, token overhead and task-family coverage. Repeat seeds and compare with ordinary labeled few-shot selection under matched budgets. Count execution and evaluator costs, and estimate the selected program on untouched cases. Does a successful teacher run guarantee the student will reproduce its behavior? No: teacher identity and demonstration compatibility are part of the experiment.
