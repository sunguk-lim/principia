---
id: rouge
title: ROUGE
summary: ROUGE evaluates overlap between generated and reference summaries using declared n-gram or ordered-subsequence variants, with precision and recall boundaries that must be reported.
type: concept
tags: [ml/evaluation]
prereqs: [word-ngram-features, precision-recall, measurement]
sources: [https://github.com/google-research/google-research/tree/master/rouge]
status: explained
created: 2026-12-22
updated: 2026-12-22
---

# ROUGE

## Meaning

ROUGE is a family of reference-based summary measures, not one universal score. Its recall orientation asks which reference content is represented in an output; implementations can also report precision and their harmonic combination. Neither lexical overlap nor a high coverage score establishes factual support.

## Mechanism

ROUGE-N compares [[word-ngram-features]] at a chosen order. For a simple single-reference count contract, let m be the sum of clipped matching n-gram counts, R the reference n-gram count and C the candidate count. Recall is m/R and precision is m/C, following the denominator distinction in [[precision-recall]]. An implementation may return F1 rather than recall, so inspect the named output instead of assuming the acronym fixes it.

ROUGE-L uses the longest matching token subsequence whose order is preserved; its tokens need not be adjacent. This differs from contiguous bigram matching. The Google Research implementation distinguishes sentence-level rougeL from summary-level rougeLsum, where sentence boundaries and union matching matter. Newline handling, stemming, normalization, tokenization, multiple references and aggregation can change scores.

## One example

For reference “red fox runs” and candidate “red fox runs quickly,” unigram matches are three. Recall is 3/3=1 and precision is 3/4=0.75. Appending unrelated words preserves this recall while lowering precision. For candidate “red runs,” both words form an ordered matching subsequence, although the contiguous reference bigram “red fox” is absent. The variants measure different overlap structures.

## Validation and check

Use [[measurement]] to preserve example identity and score the same references and preprocessing across systems. State whether results are recall, precision or F1, which variant is aggregated, and how empty or failed outputs are handled. Bootstrap intervals require an appropriate independent unit; do not count several summaries from the same source as automatically independent.

A paraphrase can express missing literal words correctly, and an incorrect statement can reuse all reference terms. Validate factuality and critical omissions separately. **Check:** Does recall one mean a summary contains no unsupported additions? No. Recall's denominator is reference content, not the generated assertions.

## Sources

- <https://github.com/google-research/google-research/tree/master/rouge>
