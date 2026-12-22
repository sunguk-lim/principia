---
id: llm-as-a-judge
title: LLM as a Judge
summary: LLM-as-a-judge evaluation asks a language model to score or compare generated outputs against a rubric, providing scalable but biased proxy labels that require human calibration.
type: concept
tags: [ml/evaluation]
prereqs: [transformer-attention, measurement, model-calibration]
sources: [https://arxiv.org/abs/2306.05685, https://arxiv.org/abs/2303.16634]
status: explained
created: 2026-09-09
updated: 2026-12-22
---

# LLM as a Judge

## Summary

**LLM-as-a-judge** evaluation uses one language model to score, rank, or critique outputs from another system. It scales qualitative evaluation beyond manual review, but its verdict is a proxy [[measurement]], not ground truth.

## Grounded explanation

A judging record should contain the task input, candidate output or pair, rubric, reference answer when available, judge model and version, prompt, decoding settings, and structured verdict. The judge processes these tokens through [[transformer-attention]] and may return a scalar score, categorical label, or pairwise preference.

Pairwise evaluation asks whether A or B is better. Reversing their order exposes position bias: if the verdict changes frequently, the evaluator is not stable enough for that use. Single-answer scoring avoids direct ordering but can drift in scale across judge versions and rubrics. Repeating evaluations can estimate variance but does not remove systematic bias.

Known failure modes include preference for longer answers, self-enhancement toward outputs resembling the judge, limited reasoning on difficult tasks, susceptibility to text inside candidates, and contamination from benchmark familiarity. Treat candidate text as untrusted data and delimit it from evaluator instructions.

Calibrate the judge against blinded human labels on the target task. Report agreement and confusion by rubric dimension, model family, length, language, and difficulty; [[model-calibration]] matters when numeric judge confidence is used as a probability. Keep a human-reviewed sentinel set and revalidate whenever prompts, judge versions, or candidate distributions change.

Use deterministic rules or executable tests where correctness can be checked directly. Use judge models for dimensions such as helpfulness or style that require interpretation, ideally alongside references and human audits. Never let a high aggregate agreement conceal a slice where the judge systematically rewards the wrong behavior.

## Measuring dependence rather than counting votes

Several judge calls can share the same systematic error. On an independently labeled item set, record an error indicator for each judge and inspect joint failures by task slice, not only overall agreement. Shared pretraining, rubric and reference errors can induce dependence even across different vendors. Different family names are a diversity intervention, not proof of statistical independence.

For an invented hundred-item set, judges A and B each make twenty errors. If all twenty are the same items, the two judges' agreement provides no rescue on those cases. If their error sets are disjoint, disagreement exposes forty cases for further checking, but choosing the right judge still requires evidence. A unanimous ensemble can therefore be less informative than its vote count suggests.

Calibrate against blinded expert decisions and executable checks, rotate output order, control verbosity and model-origin cues, and retain per-item labels. When writers optimize repeatedly against the judge, reserve a separate hidden evaluation and refresh it under an explicit protocol. Never infer that an independent human or model exists merely because a second verdict was generated.

## Prerequisites

- [[transformer-attention]]
- [[measurement]]
- [[model-calibration]]

## Sources

- [Zheng et al., “Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena”](https://arxiv.org/abs/2306.05685): pairwise and single-answer judging, human-agreement evaluation, and position, verbosity, self-enhancement, and reasoning biases.

## Rubric construction and branching evaluators

G-Eval is a primary example of generating evaluation steps from task criteria and then using a structured form-filling judgment. Its probability-weighted scoring variants require the relevant token probabilities; a system without them must not label an ordinary sampled score as the same estimator. Treat generated criteria as a rubric proposal to inspect, version and calibrate, not a new ground truth. Report whether the rubric is fixed before comparing candidate systems.

A decision graph can route a response through narrow checks and deterministic aggregation. Deterministic control flow does not make model judgments at its nodes deterministic or correct. One false early branch can suppress later evidence. Put reliable cheap checks first where appropriate, retain branch outcomes and test both accepted and rejected paths against independent labels. A high quality average must not compensate for a failed mandatory safety or permission condition; keep hard gates and graded preferences distinct.

- <https://arxiv.org/abs/2303.16634>
