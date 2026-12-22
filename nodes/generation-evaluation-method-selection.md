---
id: generation-evaluation-method-selection
title: Generation Evaluation Method Selection
summary: Generation evaluation method selection chooses evidence and graders by the task's success contract rather than treating text overlap, semantic similarity, judged quality and observed effects as interchangeable scores.
type: concept
tags: [ml/evaluation]
prereqs: [bleu, rouge, bertscore, llm-as-a-judge, scenario-based-agent-testing]
sources: [https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents, https://arxiv.org/abs/2303.16634]
status: explained
created: 2026-12-22
updated: 2026-12-22
---

# Generation Evaluation Method Selection

## Meaning

A metric is useful only relative to the property it measures. Reference wording, coverage, plausible similarity, human-valued quality, permitted behavior and committed external effects require different evidence. One aggregate score cannot make those contracts equivalent.

## Mechanism

First specify the intended outcome and non-negotiable constraints. Use executable checks for exact fields, arithmetic, state changes and authorization when an independent oracle exists. Keep grader inputs, reference versions, failed attempts and denominators explicit.

[[bleu]] measures clipped wording overlap and length behavior; [[rouge]] measures selected overlap structures with declared precision/recall aggregation. They are useful when a reference's content or wording is meaningful but can penalize valid paraphrases or miss an incorrect claim using familiar words. [[bertscore]] compares learned token representations, adding paraphrase sensitivity without establishing truth or reliable negation handling.

Use [[llm-as-a-judge]] for criteria requiring interpretation, with a concrete rubric, independent calibration and recorded biases. A missing reference is not permission to treat a judge as ground truth. Use [[scenario-based-agent-testing]] when behavior unfolds over several turns or tools. Inspect the trajectory and observed environment state separately: a blocked unsafe attempt and a correct final state can coexist.

## One example

An invented refund assistant writes a fluent message mentioning the right amount. It can earn strong text-similarity scores while issuing no refund, refunding twice or selecting another customer's order. Assert the one permitted ledger change, inspect attempted calls and judge whether the message accurately describes the observed status. These are three tests, not three interchangeable estimates of one property.

## Validation and check

Calibrate each criterion on independently reviewed cases before setting a release gate. Report dimension-level failures, uncertainty, cost and disagreement rather than allowing an average to conceal a hard constraint violation. Test legitimate-success controls as well as refusals. A system that blocks everything is not useful merely because no unsafe write occurs.

**Check:** Should a high semantic-similarity score override a failed authorization check? No. A soft quality proxy cannot grant permission or erase an observed forbidden effect.

## Sources

- <https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents>
- <https://arxiv.org/abs/2303.16634>
