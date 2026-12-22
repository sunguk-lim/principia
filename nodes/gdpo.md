---
id: gdpo
title: Group Reward-Decoupled Normalization
summary: GDPO normalizes each reward dimension within a prompt group before combining advantages and applying batch-wise scaling, rather than normalizing only a summed scalar reward.
type: concept
tags: [ml/reinforcement-learning]
prereqs: [group-relative-policy-optimization, arithmetic]
sources: [https://arxiv.org/abs/2601.05242]
status: explained
created: 2026-12-22
updated: 2026-12-22
---

# Group Reward-Decoupled Normalization

## Meaning

Group reward-Decoupled Normalization Policy Optimization addresses how multiple feedback dimensions become a training advantage. Correctness, format and length can have different group distributions. Summing their raw rewards first can make different reward combinations indistinguishable to a group-normalized update.

## Mechanism

[[group-relative-policy-optimization]] constructs relative advantages from responses to the same prompt. GDPO instead centers and scales each individual reward across that prompt's response group, combines those normalized components with declared weights, then applies batch-wise advantage normalization. The final batch scaling controls magnitude as the number of reward components changes; it does not restore information already lost before combination.

With [[arithmetic]], distinguish normalize(sum rewards) from sum(normalize each reward). Normalization depends on the other samples, so the operations generally do not commute. Zero-spread rewards need an explicit numerical convention; they provide no centered contrast in that group. Record stabilizers, masks, reward weights, group size and batch boundary rather than infer them from the method name.

## One example

Take four invented responses with correctness rewards [1,0,0,0] and formatting rewards [0,1,1,0]. Raw sums are [1,1,1,0], tying the first three. Using population-standard-deviation normalization for this illustration, correctness gives approximately [1.732,-0.577,-0.577,-0.577] and formatting gives [-1,1,1,-1]. Their equal-weight sums are approximately [0.732,0.423,0.423,-1.577], so the tie is broken. Subsequent shared positive batch scaling preserves that ordering. These are toy conventions, not a claim that every implementation uses this standard-deviation estimator.

## Validation and check

Per-component normalization changes effective priorities: rarity or variance in a sampled group can change a component's influence. It does not define which business requirement should matter most, make rewards correct, or turn safety constraints into optional preferences. Enforce hard constraints independently where needed.

Compare aggregation rules with the same model, data, reward functions and generated-token budget. Track each reward, held-out correctness, constraint violations, zero-spread groups, output lengths and update scale. The primary paper reports results on its tested tasks, not universal dominance. **Check:** Is preserving more reward distinctions sufficient for a useful update? No; the distinctions can be noisy or misaligned.

## Sources

- <https://arxiv.org/abs/2601.05242>
