---
id: catastrophic-forgetting
title: "Catastrophic Forgetting"
summary: "Catastrophic forgetting is degradation of previously learned task performance when subsequent parameter training changes a shared model."
type: concept
tags: [ml/training]
prereqs: [fine-tuning, loss-function]
sources: [https://arxiv.org/abs/1612.00796]
status: explained
created: 2026-12-08
updated: 2026-12-08
---

# Catastrophic Forgetting

## Meaning

**Catastrophic forgetting** is a loss of previously learned capability during later training. The new task can improve while an old task deteriorates because both depend on shared parameters. This differs from a conversation leaving the context window: the learned function itself has changed.

## Mechanism

[[fine-tuning]] changes parameters to reduce a new [[loss-function]]. That objective need not preserve the parameter values useful for earlier tasks. Shared representations can be repurposed, so old-task quality is a separate measurement rather than a consequence of low new-task loss. Forgetting is possible, not inevitable for every update.

In an intentionally simplified one-parameter model, let the parameter be w. Task A has loss (w−2)² and task B has loss (w+1)². After fitting A, w=2 gives A loss 0 and B loss 9. Fitting only B moves w to −1: B loss becomes 0 while A loss becomes 9. The old data have not changed; the shared solution did. Training against both objectives equally minimizes their sum at w=0.5, where each loss is 2.25. That compromise improves retention relative to complete replacement but does not achieve either isolated optimum.

## Mitigation choices

Replaying authorized earlier examples makes old behavior visible to the training objective. A retention penalty discourages changes to parameters important for previous tasks; elastic weight consolidation is a researched example using estimated parameter importance. Separately stored adaptations can reduce which parameters change. None eliminates the need to measure retention, and freezing the base does not prove that an attached adaptation preserves every output.

Preserve the baseline checkpoint and deployment mapping. Rollback can restore the old artifact, but it does not keep the new improvement at the same time. Likewise, the toy joint optimum is not evidence that one generic penalty solves conflicting real tasks.

## Validation and check

Measure an old/new task matrix before and after each update, using fixed held-out data and uncertainty across appropriate runs. Separate old-task degradation from changed evaluation data or execution settings. Compare new-task gains, retention, training cost, memory and authorized replay requirements. The cited paper demonstrates selective protection on its evaluated sequential tasks, not guaranteed preservation for arbitrary language-model fine-tuning.

**Check:** Does an improved new-task score establish safe adaptation? No. It leaves prior capability unmeasured.

## Sources

- <https://arxiv.org/abs/1612.00796>
