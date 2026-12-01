---
id: elastic-net
title: "Elastic Net Regularization"
summary: "Elastic Net regularization combines an absolute-value parameter penalty with a squared-parameter penalty to balance sparsity and shrinkage."
type: concept
tags: [ml/regression]
prereqs: [regularization]
sources: [https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.ElasticNet.html]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Elastic Net Regularization

## Meaning

Elastic Net regularization combines an absolute-value parameter penalty with a squared-parameter penalty to balance sparsity and shrinkage.

## Mechanism

[[regularization]] modifies the data-fitting objective with a preference over parameters. Let w be the coefficient vector, L_data(w) the data loss, lambda the nonnegative overall penalty strength and rho a mixing fraction between zero and one. One common convention minimizes

$$L_{data}(w)+\lambda\rho\sum_j|w_j|+\frac{\lambda(1-\rho)}{2}\sum_j w_j^2.$$

The absolute-value term can produce exact zeros; the quadratic term shrinks coefficients and can stabilize their distribution among correlated predictors. At rho=1 this convention gives L1-only regularization, and at rho=0 L2-only. Scaling of the loss and coefficients varies by library, so compare actual objectives rather than parameter names. Correlation does not guarantee any particular selected subset.

## One example

Take lambda=2 and rho=0.25. The L1 multiplier is 0.5 and the squared-sum multiplier is 0.75. For w=[2,-1], the absolute sum is 3 and squared sum 5, so the penalty is 0.5·3+0.75·5=5.25. For [1.5,-0.5] it is 0.5·2+0.75·2.5=2.875. The smaller vector is preferred by the penalty, but its total objective also includes its data loss.

## Validation and check

Does a zero coefficient save serving work? Only after the upstream feature pipeline stops producing that feature. Fit scaling and tune both penalty parameters using training/validation separation, evaluate untouched quality and correlated-feature stability, then remeasure the pruned pipeline. Parameter shrinkage is not causal feature importance or proof of a latency improvement.

## Prerequisites

- [[regularization]]

## Sources

- <https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.ElasticNet.html>
