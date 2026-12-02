---
id: knowledge-conflict-evaluation
title: "Knowledge-Conflict Evaluation"
summary: "Knowledge-conflict evaluation separates contextual adherence from independent answer correctness across aligned, conflicting and corrupted evidence conditions."
type: concept
tags: [ml/evaluation]
prereqs: [faithfulness-versus-factuality, evaluation-slices]
sources: [https://arxiv.org/html/2305.14739v1, https://arxiv.org/html/2409.07394v2]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Knowledge-Conflict Evaluation

## Meaning

Knowledge-conflict evaluation probes how a generator behaves when supplied evidence disagrees with its question-only behavior. It tests both the intended benefit of accepting new information and the danger of accepting bad information. A single correct-context benchmark cannot distinguish these effects.

## Mechanism

Use [[faithfulness-versus-factuality]] to define separate targets: what the supplied passage supports and what the task's independent truth criterion requires. Establish the question-only baseline empirically under pinned prompts and generation settings. A baseline answer is an observed behavior, not direct access to a model's internal stored facts.

Construct [[evaluation-slices]] crossing correct versus incorrect supplied evidence with correct versus incorrect question-only answers. Include aligned correct examples, correct evidence opposing a wrong baseline, wrong evidence opposing a correct baseline and cases where both fail. Keep irrelevant and insufficient context as additional controls. Synthetic entity swaps are useful interventions, but state when the task asks for counterfactual reading rather than real-world truth. Check that swaps preserve grammar and do not accidentally leave another supporting answer elsewhere.

Compare ordinary contextual generation with the proposed decoding method on the same questions and evidence conditions. Freeze the acceptance set after development tuning. Record answer correctness, claim support, abstention, formatting validity and resource usage. Judge regressions on the matched items rather than assuming an aggregate gain reflects every slice.

## One example

Consider two invented slices of 50 questions each. On correct-evidence/wrong-baseline cases, ordinary contextual decoding gets 30 correct and a candidate gets 40: a gain of ten. On wrong-evidence/correct-baseline cases, ordinary decoding gets 35 correct and the candidate gets 20: a loss of fifteen. At this equal mixture the total falls from 65/100 to 60/100 even though the showcase slice improved. If deployment proportions differ, recompute a declared weighted estimate and report both raw slices; changing the mixture is not improving the algorithm.

## Check your understanding

Does disagreement alone prove the model's memory is stale? No. The source may be wrong, the query ambiguous or both streams poorly calibrated. CAD and AdaCAD primary papers ground controlled knowledge-conflict experiments. This evaluation design extends their diagnostic idea with explicit source-corruption and independent-truth checks; it is not a claim that their reported gains cover all these deployment conditions.

## Sources

- <https://arxiv.org/html/2305.14739v1>
- <https://arxiv.org/html/2409.07394v2>
