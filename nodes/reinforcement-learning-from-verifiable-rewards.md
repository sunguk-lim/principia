---
id: reinforcement-learning-from-verifiable-rewards
title: Reinforcement Learning from Verifiable Rewards
summary: RLVR updates a model from sampled outputs scored by executable checks rather than requiring a target reasoning trace for every prompt.
type: concept
tags: [ml/reinforcement-learning]
prereqs: [model-free-learning, verifiable-reward-design]
sources: [https://arxiv.org/abs/2501.12948, https://arxiv.org/abs/2402.03300, https://huggingface.co/learn/training-agents-course/en/unit5/introduction]
status: explained
created: 2026-10-13
updated: 2027-01-02
---

# Reinforcement Learning from Verifiable Rewards

## Summary

**Reinforcement learning from verifiable rewards (RLVR)** samples responses to prompts, scores them with an executable checker, and updates the model to favor higher-scoring behavior. Training examples need a task and a way to check outcomes; they need not provide a complete ideal reasoning trace.

## Grounded explanation

In a math setting, a prompt and reference answer define a narrow check. The policy produces several candidate solutions; a [[verifiable-reward-design]] scores their final answers. A [[model-free-learning]] update uses sampled responses and rewards to change response probabilities. This can discover useful intermediate behavior, but it can also learn output formats or shortcuts that satisfy the checker. It does not prove that the generated reasoning is faithful.

RLVR describes the **feedback source**, not a unique optimizer. Group-relative policy optimization, PPO-like methods, or other policy updates can use verifiable rewards. Supervised fine-tuning instead imitates target responses; DPO uses labeled preference pairs. Which approach is appropriate depends on feedback quality, available compute, exploration needs, and whether reliable executable checks exist. The training procedure should include a reference-policy or update-size control when needed to avoid destabilizing large shifts.

## Response scoring versus interactive episode scoring

A verifiable checker may evaluate one generated response or the outcome of a whole interaction. In an interactive episode, the policy chooses an action, the environment returns an observation, and subsequent actions depend on the resulting state. A terminal reward can be based on a verified end state (for example, whether a sandbox actually contains a correct output), even when no reference action sequence is supplied. This differs from independently grading the first action: a locally plausible action may lead to failure later, and an initially unsuccessful action may be recovered from.

A whole-episode score does not tell the optimizer which individual action caused success. Credit assignment, exploration, changing rollout lengths, timeout handling and reward shortcuts remain separate problems. Preserve the order and provenance of observations, isolate concurrent environments, and distinguish actual environment results from model-emitted tokens. A controlled comparison might hold task set, starting model, tool contract and compute budget fixed while varying whether the reward observes only the first response or the completed episode. Evaluate complete held-out tasks under the same runtime and record failures, cost, recovery and safety as well as terminal success.

Freeze a task-separated held-out set before reward tuning. Compare baseline and trained models at matched inference budgets, report accuracy, invalid-format rate, reward–accuracy divergence, latency, and evaluation contamination checks. Vary prompt wording and task difficulty to test transfer. A vendor workshop run, single benchmark, or rising training reward alone does not demonstrate general reasoning improvement.

## Prerequisites

- [[model-free-learning]]
- [[verifiable-reward-design]]

## Sources

- [DeepSeek-R1 technical report](https://arxiv.org/abs/2501.12948): describes reinforcement learning with rule-based rewards on verifiable tasks.
- [DeepSeekMath](https://arxiv.org/abs/2402.03300): introduces group-relative optimization for math reasoning.
- [Hugging Face, Training Agents — RL environments](https://huggingface.co/learn/training-agents-course/en/unit5/introduction): introduces training with interactive environment episodes rather than single-response scoring.
