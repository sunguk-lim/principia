---
id: standard-error
title: "Standard Error"
summary: "The standard error quantifies the sampling variability of an estimator, distinct from the spread of individual observations."
type: concept
tags: [math/statistics]
prereqs: [variance, expectation]
sources: [https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/diffmean.htm, https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm]
status: explained
created: 2027-01-01
updated: 2027-01-01
---

# Standard Error

## Meaning

The standard deviation of a measurement describes how individual observations vary. The standard error is the standard deviation of the sampling distribution of an estimator: how much the estimate itself would change over repeated samples drawn under a specified design. The estimated standard error uses observed data to approximate that unknown quantity.

## Mechanism

Let X1 through Xn be independent identically distributed observations from a population with finite variance σ². Their average X̄ estimates the population mean. By independence, cross-observation covariance vanishes; the [[variance]] of a sum is the sum of variances. Scaling the sum by 1/n therefore gives Var(X̄)=σ²/n, and SE(X̄)=σ/√n. Substitute sample standard deviation s for the unknown σ to estimate the standard error.

For independent sample means Ā and B̄, the estimated standard error of B̄−Ā is √(sA²/nA + sB²/nB). For genuinely matched pairs define Dᵢ=Bᵢ−Aᵢ first; the estimated standard error is sD/√n for independent pairs. Within-pair covariance changes the spread of D. Treating paired measurements as independent can discard that information. Repeated observations within a group may require clustered or other design-aware estimates rather than division by the number of rows.

## Example

In an invented experiment, both systems have sample spread 0.004 on a continuous metric. With 8 independent runs per system the estimated SE of the difference of means is √(2×0.004²/8)=0.002. With 32 each it becomes 0.001 if the underlying spread is unchanged. The individual-run spread has not decreased. An interval requires an appropriate sampling distribution, degrees of freedom, and confidence procedure; a standard error alone is not an interval or a guarantee that an effect is practically valuable.

## Validation

Declare the independent sampling unit, estimator, pairing, missingness, and assumptions. Replicating identical recorded values is not obtaining independent measurements. Compare uncertainty with a practical decision threshold and report the underlying variability alongside it. [[expectation]] and variance concern repeated sampling under the assumed process, not protection against selection bias, leakage or distribution shift.

## Prerequisites

- [[variance]]
- [[expectation]]

## Sources

- <https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/diffmean.htm>
- <https://www.itl.nist.gov/div898/handbook/eda/section3/eda353.htm>
