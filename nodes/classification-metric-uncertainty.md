---
id: "classification-metric-uncertainty"
title: "Classification Metric Uncertainty"
summary: "Classification metric uncertainty estimates variation in declared scores from sampled labeled outcomes while preserving dependence, metric definitions and the scope of model fitting."
type: "concept"
tags: [ml/evaluation]
prereqs: [f1-score, paired-benchmark-uncertainty]
sources: [https://docs.scipy.org/doc/scipy-1.15.3/reference/generated/scipy.stats.bootstrap.html, https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html]
status: "explained"
created: "2026-12-06"
updated: "2026-12-06"
---

# Classification Metric Uncertainty

## Meaning

Classification metric uncertainty asks how a measured score would vary over repeated sampling under an explicit target population and dependence model. It concerns a score estimate, not confidence in each individual prediction. A single F1 value cannot show whether a small apparent gain exceeds the evaluation's sampling variability.

## Mechanism

[[f1-score]] depends jointly on counts and the chosen label, threshold and averaging convention. Apply the resampling logic of [[paired-benchmark-uncertainty]] to whole labeled outcomes: sample suitable evaluation units with replacement and recompute the complete statistic. Keep labels and all compared predictions attached to the same sampled unit. If several observations share an entity, resample the independent entities and retain their observations together rather than splitting the dependence. For a fixed fitted model this estimates evaluation-sampling variation, not uncertainty from fitting a new model.

## One example

For an invented evaluation, TP=18, FP=2 and FN=6 give F1=36/(36+2+6)=36/44, approximately 0.818. A resampled evaluation with TP=16, FP=4 and FN=8 gives 32/(32+4+8)=32/44, approximately 0.727. These are two illustrative outcomes, not an interval. Repeat the declared resampling procedure, retain its score distribution and choose a stated interval method; do not average separately resampled precision and recall and call that an F1 interval.

## Validation and check

Does more resampling repair an unrepresentative test set? No. It reduces simulation noise around that empirical set, not population shift or leakage. Report independent-unit count, prevalence, zero-denominator behavior, resample count, random seed, interval method and failed resamples. Rare or absent classes and degenerate resampling distributions require explicit limitations.

## Scope and limitations

SciPy documents percentile, basic and bias-corrected accelerated intervals, paired sampling and degenerate-distribution warnings. Different methods can disagree, and no interval has universal finite-sample coverage. Keep the fitted threshold fixed when evaluating a fixed model; uncertainty for a procedure that selects thresholds must include selection in the appropriate outer evaluation design. For comparisons, use paired score differences from the same resamples. For time-dependent or clustered data, justify the chosen blocks or groups rather than assert row independence.

## Sources

- <https://docs.scipy.org/doc/scipy-1.15.3/reference/generated/scipy.stats.bootstrap.html>
- <https://scikit-learn.org/stable/modules/generated/sklearn.metrics.f1_score.html>
