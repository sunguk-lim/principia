---
id: bertscore
title: BERTScore
summary: BERTScore compares contextual token representations in a candidate and reference using best-match cosine similarities, producing model-dependent precision, recall and F1 proxies.
type: concept
tags: [ml/evaluation]
prereqs: [embedding, cosine-similarity, f1-score, measurement]
sources: [https://github.com/Tiiiger/bert_score, https://arxiv.org/abs/1904.09675]
status: explained
created: 2026-12-22
updated: 2026-12-22
---

# BERTScore

## Meaning

BERTScore is a learned-representation reference measure for generated text. It can recognize similarity missed by exact word overlap, but it does not perform a proof that two statements have identical meaning or that either is true.

## Mechanism

Encode candidate and reference tokens in context as [[embedding]] vectors. Build pairwise [[cosine-similarity]] values. In the unweighted form, precision averages, over candidate tokens, the largest similarity to a reference token. Recall averages, over reference tokens, the largest similarity to a candidate token. Their harmonic combination follows [[f1-score]]. These are soft matching scores, not ordinary counts of verified true statements.

Matching is not necessarily one-to-one: several tokens can choose the same best counterpart. Optional inverse-document-frequency weighting changes which tokens contribute most. Model checkpoint, selected layer, tokenizer, language, weighting corpus, reference handling and baseline rescaling all belong to the executable metric definition. Context limits can truncate the evidence being compared.

## One example

An invented two-by-two similarity table has candidate-to-reference rows [0.9,0.2] and [0.3,0.8]. Candidate maxima average to (0.9+0.8)/2=0.85. Reference-column maxima also average to 0.85, so the unweighted F1 is 0.85. This toy number illustrates the matching computation, not 85 percent factual correctness or a typical model score.

## Validation and check

The primary implementation records a model/layer/configuration signature. Keep that signature with [[measurement]] results; switching a tokenizer or encoder can change the scale. Rescaling against a baseline changes interpretability and must not be silently mixed with raw scores. Do not presume every implementation's transformed values have identical bounds or calibration.

Compare systems on identical examples, inspect negation, numbers, entity swaps, unrelated additions and domain/language shifts, and validate against independently reviewed quality labels. A semantically wrong statement can remain close in embedding space. **Check:** Does a high similarity between “approve” and “do not approve” establish permission? No. Meaning and authorization require separate checks.

## Sources

- <https://github.com/Tiiiger/bert_score>
- <https://arxiv.org/abs/1904.09675>
