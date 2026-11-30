---
id: joint-prompt-configuration-search
title: "Joint Prompt Configuration Search"
summary: "Joint prompt configuration search evaluates combinations of module instructions and demonstrations because their end-to-end effects can interact."
type: concept
tags: [ml/llm/programming]
prereqs: [prompt-program-optimization]
sources: [https://dspy.ai/current/api/optimizers/MIPROv2/]
status: explained
created: 2026-12-01
updated: 2026-12-01
---

# Joint Prompt Configuration Search

## Meaning

An instruction and a demonstration are different adjustable parts of a model-driven program. Joint search selects their combination, potentially across several modules, by running the whole task. The best instruction in isolation need not pair well with the best demonstration set.

## Mechanism

Within [[prompt-program-optimization]], define a configuration as the instruction choice and demonstration-set choice for each module. Generate bounded candidate pools, choose a combination, execute the program and score its outcome. Later selections can use those observations, but the score does not by itself explain which component caused the outcome.

DSPy’s documented MIPROv2 implementation first bootstraps example candidates, then proposes instruction candidates using program and data context, then optimizes their prompt-parameter combinations. It supports validation minibatches and periodic fuller evaluations. Its proposal and search settings are implementation choices: do not assume every optimizer performs diagnostic repair, optimizes model weights or searches every possible program structure.

With k instruction choices and d demonstration choices for each of n modules, an unrestricted Cartesian search has (kd)^n combinations. Real procedures reduce that space with budgets and adaptive sampling. Those savings do not guarantee finding the best combination. Small minibatches can rank candidates noisily; verify finalists on comparable cases and keep a separate final evaluation.

## One example

All scores here are invented counts on the same ten tasks. Instruction A with demonstration set X scores 8, A with Y scores 5, B with X scores 6 and B with Y scores 9. Choosing A because it won against B under X would miss the B/Y configuration. The interaction explains why comparing components in different contexts can mislead; it does not establish that a more expensive joint optimizer always wins.

Across modules, a rewrite can expose different retrieval evidence to an answering step. An instruction that helps the answerer under one rewrite distribution may fail under another. Preserve module configurations and execution traces, not only a final scalar score.

## Validation and check

Compare joint search with independent tuning, demonstration-only and instruction-only controls under the same total execution budget. Report held-out task quality, regressions, variability, search calls, context length and final inference cost. Reject combinations that break an unchanged interface or weaken the evaluator. Does an interaction prove that both parts must change? No. The measured trade-off may favor a simpler fixed component when its quality is adequate and tuning cost matters.
