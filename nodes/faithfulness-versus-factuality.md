---
id: faithfulness-versus-factuality
title: "Context Faithfulness versus Factual Correctness"
summary: "Context faithfulness asks whether a response is supported by supplied evidence, while factual correctness asks whether it agrees with the independently declared truth criterion."
type: concept
tags: [ml/evaluation]
prereqs: [retrieval-augmented-generation, measurement]
sources: [https://arxiv.org/html/2305.14739v1, https://arxiv.org/html/2409.07394v2]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Context Faithfulness versus Factual Correctness

## Meaning

A response can repeat its context accurately while repeating a falsehood. Context faithfulness measures support from the supplied material; factual correctness measures agreement with an independently specified truth criterion. Keeping these axes separate prevents a stronger source-following method from being mistaken for a general truth detector.

## Mechanism

In [[retrieval-augmented-generation]], the system chooses an evidence set before producing claims. For each claim, ask whether that evidence entails it, contradicts it or is insufficient. Then assess correctness against the task's independent reference, including its date and scope. [[measurement]] requires naming the denominator: supported claims among all generated claims is not the same metric as correct answers among attempted questions.

The truth contract is task-dependent. A fictional-world question may explicitly ask what an invented document says; an application decision may require current approved policy. Do not score a counterfactual reading task as failed merely because its stipulated world differs from reality. Conversely, a real-world question cannot obtain truth just by citing the counterfactual text. Support judges can also err, so use adjudicated examples and inspect disagreements.

The original CAD experiments include swapped-answer contexts to test whether a model follows supplied evidence. Such a result demonstrates contextual influence under that benchmark's target contract. It does not show that arbitrary retrieved documents are accurate or authoritative.

## One example

In an invented inventory system, an obsolete sheet says a box holds 12 parts while a current audited record says it holds 10. The question asks for the current count, but only the obsolete sheet is retrieved. Answering 12 is faithful to the provided sheet and factually wrong under the current-record criterion. Answering 10 from recollection can be factually correct but unsupported by that retrieved sheet. A third answer, 11, is neither. An answer that flags the discrepancy can be safer than silently selecting either source.

## Check your understanding

Does improving a support score necessarily improve correctness? No. Track both, with counts and confidence, alongside abstention and relevance. Include accurate context, stale context, missing evidence and deliberate contradictions. Evaluate the reliability of the reference and effective date separately from entailment. Cite primary experiments as evidence about their tested contract, not as universal proof that either context or model memory is more trustworthy.

## Sources

- <https://arxiv.org/html/2305.14739v1>
- <https://arxiv.org/html/2409.07394v2>
