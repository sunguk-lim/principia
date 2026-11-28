---
id: model-interpretability
title: "Model Interpretability"
summary: "Model interpretability makes a defined aspect of model behavior understandable to a specified audience and task, with evidence for both explanatory faithfulness and usefulness."
type: concept
tags: [ml/evaluation]
prereqs: [measurement]
sources: [https://arxiv.org/html/1702.08608v2, https://arxiv.org/abs/1705.07874]
status: explained
created: 2026-11-29
updated: 2026-11-29
---

# Model Interpretability

## Meaning

Model interpretability concerns whether people can understand a specified aspect of a model's behavior well enough for a stated purpose. It is not a binary property established by publishing source code, showing feature scores or generating a persuasive explanation. Start with the audience and question: debugging a model, anticipating its behavior and reviewing one decision require different evidence.

## Mechanism

Separate the object being explained from the explanation. The object may be the model's general rule, its behavior over a population or one prediction. An explanation may expose a directly inspectable rule or approximate selected behavior afterward. A local approximation need not describe the entire model, and a readable rule can still rely on features whose meaning the audience does not understand.

Two tests are different. **Faithfulness** asks whether the explanation accurately describes the declared model behavior within its scope. **Usefulness** asks whether it helps the intended person complete the intended task. A technically faithful thousand-term rule may be unusable; a memorable two-sentence account may be misleading. Define an observable [[measurement]] for each instead of treating audience confidence as proof of correctness.

## Worked example

Consider a fictional equipment rule: issue an alert when temperature exceeds 80 degrees Celsius and pressure exceeds 5 bar. At 85 degrees and 6 bar it alerts; at 85 degrees and 4 bar it does not. Showing only “high temperature caused the alert” omits a necessary condition. A reviewer given that explanation might wrongly predict an alert in the second case. Presenting the complete two-condition rule supports a test: can the reviewer correctly predict the outputs for both cases and identify which change disables the first alert?

This tests understanding of the model's decision rule. It does not establish that high temperature causes equipment failure, that the thresholds are safe, or that a temperature intervention is physically feasible. Those are separate questions requiring other evidence.

## Evaluation and boundaries

Doshi-Velez and Kim distinguish evaluation with domain experts on real tasks, people on simplified tasks and function-level proxies without people. The strength of a proxy such as rule length depends on evidence connecting it to the intended human task; simplicity alone is not a universal interpretability score.

Preserve the model revision, input, explanation method and scope when testing. Use counterexamples within that scope, compare explanations against actual model outputs and test the target users on held-out cases. Include failures, time taken and inappropriate confidence, not only preference ratings. An explanation of one prediction or one method's feature contributions is one possible instrument, not the definition of all interpretability. Understanding a model does not by itself establish fairness, causality, privacy, safety or regulatory adequacy.

## Check

If users prefer an explanation, is it faithful? Not necessarily. Preference and understanding must be compared with observed model behavior and task outcomes.

## Sources

- <https://arxiv.org/html/1702.08608v2>: task-dependent interpretability and application-, human- and functionally grounded evaluation.
- <https://arxiv.org/abs/1705.07874>: local additive attribution as a specific explanation family, not a universal interpretability definition.
