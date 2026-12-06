---
id: search-trajectory-evaluation
title: "Search Trajectory Evaluation"
summary: "Search trajectory evaluation compares best validated candidate quality over a declared resource axis, separating fixed-budget outcomes from target-hitting time and accounting for unsuccessful runs."
type: concept
tags: [ml/evaluation]
prereqs: [population-program-search, multi-seed-model-comparison]
sources: [https://numbbo.github.io/coco-doc/experimental-setup/]
status: explained
created: 2026-12-07
updated: 2026-12-07
---

# Search Trajectory Evaluation

## Meaning

A search method produces a sequence of evaluated candidates, not just a final winner. A **search trajectory** records the best acceptable quality found as resources are consumed. This lets an evaluation distinguish finding a useful solution early from finding a slightly better solution only after a much larger budget. [[population-program-search]] supplies the candidate-generation process; the trajectory evaluates that process without changing its selection rule.

## Mechanism

Choose the quality measure, feasibility checks and resource axis before comparing methods. At each completed evaluation, record cumulative cost and the best feasible score found so far. Count rejected proposals, evaluation overhead and restarts in the appropriate budget. Number of candidate evaluations, elapsed time and model tokens are different axes: equal evaluation counts need not mean equal cost.

A fixed-budget comparison asks what quality each method reaches by a declared budget. A fixed-target comparison asks when it first reaches a predefined quality threshold. If a run never reaches the target, retain its failed or budget-exhausted outcome; averaging only successful hitting times selects favorable runs. COCO uses objective-evaluation counts and target-hitting runtimes in its black-box benchmark protocol. For agent search, report wall time and token cost separately when evaluations differ in expense. This adaptation is an accounting choice, not a claim that COCO evaluates agents.

Use [[multi-seed-model-comparison]] to preserve entire independent trajectories and report their variation. Do not present the best seed's curve as typical. A curve of best-so-far tuning scores is monotone by construction, not proof of steady generalization. Keep a final independent evaluation; repeatedly consulting a test score to choose parents or stop search makes it selection data.

## One example

In an invented maximization experiment, scores after 10, 20 and 30 evaluations are A=[60,75,76] and B=[68,70,80]. At a budget of 20, A is better by 75-70=5 points. For a target of 78, only B reaches it within the observed budget, at 30 evaluations; A is an unreached run, not a 30-evaluation success. If A's evaluations each take two seconds and B's take five, B's observed hit costs 150 seconds. These answers cannot be collapsed into a universal winner.

## Check your understanding

Does a higher final score establish a faster optimizer? No. Fix the target or budget and resource unit first. Preserve failed runs, model and evaluator versions, stopping rules and task-family holdouts. A mean curve may also hide that different seeds reach the target at different times.

## Prerequisites

- [[population-program-search]]
- [[multi-seed-model-comparison]]

## Sources

- <https://numbbo.github.io/coco-doc/experimental-setup/>
