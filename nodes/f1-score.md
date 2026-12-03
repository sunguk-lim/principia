---
id: f1-score
title: "F1 Score and Prevalence Baselines"
summary: "F1 is the harmonic mean of precision and recall for a declared label and averaging rule, with prevalence-dependent baselines that prevent a large score from certifying useful discrimination."
type: concept
tags: [ml/evaluation]
prereqs: [expectation, precision-recall, confusion-matrix]
sources: [https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# F1 Score and Prevalence Baselines

## Meaning

F1 combines precision and recall into one score for a declared classification convention. It does not use true negatives directly, select an operating threshold or encode arbitrary error costs. A high positive-class score can be achieved by a weak classifier when positives dominate.

## Symbols and equation

| Symbol | Meaning |
| --- | --- |
| TP, FP, FN | True-positive, false-positive and false-negative counts |
| P, R | Precision and recall |
| p | True positive prevalence |
| q | Probability of predicting positive in an independent random baseline |

Using [[precision-recall]] and a [[confusion-matrix]], F1 = 2PR/(P+R) = 2TP/(2TP+FP+FN), when denominators are defined. Specify zero-denominator behavior rather than turning an absent class into a silent success.

## One example

Consider 1,000 examples with 900 positives. A label-independent baseline predicting positive at rate 0.9 has [[expectation]] gives counts TP=810, FP=90 and FN=90. Substituting those expected counts gives 1620/(1620+90+90)=0.9. This is the large-sample population score, not an assertion that the expectation of a finite-sample ratio equals the ratio of expected counts.

An always-positive classifier instead has TP=900, FP=100 and FN=0, so F1=1800/1900≈0.947. Its score is larger despite no ability to distinguish individual cases. In general, the independent random baseline has population precision p and recall q, yielding 2pq/(p+q) when p+q is positive. The expected-count argument explains the baseline without proving any particular finite test result.

## Boundaries and check

Declare positive label, threshold and averaging. Binary F1 reports one label; macro averaging weights label scores equally, weighted averaging uses label support, and micro averaging pools counts. These do not repair every imbalance problem. Report class counts and relevant subgroup results alongside the baseline. Mere class imbalance is not evidence of a Simpson reversal; that requires an actual change in an aggregated versus conditional comparison.

Compare with operational alert volume, missed-case cost and independent held-out performance at deployment prevalence. Can a 0.90 F1 alone establish useful individual-level predictions? No. It must beat relevant baselines under the same population and scoring convention.

## Prerequisites

- [[expectation]]
- [[precision-recall]]
- [[confusion-matrix]]

## Sources

- <https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html>
