---
id: gaussian-mixture-model
title: Gaussian Mixture Model
summary: A Gaussian mixture model represents a density as a weighted sum of Gaussian components, yielding soft component assignments and covariance-dependent cluster shapes.
type: concept
tags: [ml/training]
prereqs: [probability-distribution, likelihood, expectation, expectation-maximization, variance]
sources: [https://scikit-learn.org/stable/modules/mixture.html]
status: explained
created: 2026-09-10
updated: 2026-12-05
---

# Gaussian Mixture Model

## Summary

A **Gaussian mixture model** (GMM) is a latent-variable [[probability-distribution]] formed from a finite weighted sum of Gaussian component densities.

## Grounded explanation

For $K$ components,

$$p(x)=\sum_{k=1}^K \pi_k\,\mathcal N(x\mid\mu_k,\Sigma_k),$$

where $\pi_k\ge0$ and $\sum_k\pi_k=1$. The posterior responsibility

$$r_{nk}=\frac{\pi_k\mathcal N(x_n\mid\mu_k,\Sigma_k)}{\sum_j\pi_j\mathcal N(x_n\mid\mu_j,\Sigma_j)}$$

is a soft assignment of point $n$ to component $k$.

[[expectation-maximization]] uses an [[expectation]] step for responsibilities and alternates between computing them and updating weights, means, and covariances to increase the data [[likelihood]]. Convergence is to a stationary point, often a local optimum, so initialization and multiple restarts matter.

Covariance restrictions determine geometry and parameter cost. Spherical covariance gives round equal-variance contours per component; diagonal covariance allows axis-aligned ellipses; tied covariance shares one matrix; full covariance permits rotated ellipses but requires more data and computation.

K-means is related but not simply identical to every GMM. It makes hard nearest-centroid assignments and corresponds to a limiting equal spherical-variance view under particular assumptions. A GMM can model density and uncertainty, but it does not guarantee that components equal meaningful real-world clusters.

Maximum likelihood can become singular when a component collapses onto too few points. Regularize covariances, inspect component weights, and compare several initializations. Choose component count with held-out likelihood or an information criterion while acknowledging its assumptions; validate stability and usefulness on the downstream task.


## Selecting covariance and component count together

Treat covariance structure and component count as joint model choices, not an automatic upgrade from k-means. Full covariance can rotate each component but fits more quantities; diagonal covariance restricts coordinate interactions; tied covariance shares one shape; spherical covariance uses one [[variance]] per component. A flexible shape can need fewer components to describe one elongated cloud, while a restrictive shape may approximate it with several components. Neither count is automatically the number of meaningful categories.

For an invented two-dimensional dataset, compare spherical and full covariance with two and three components: four candidate configurations, each fitted with several initializations. Fit on the construction data, rank using held-out log likelihood or a declared penalized criterion, and estimate the selected choice on untouched data. Do not choose the largest training likelihood without a complexity or generalization check. Keep preprocessing, data splits and restart budget comparable; inspect tiny components, singular covariance estimates and fit instability.

Scikit-learn documents covariance alternatives and Bayesian Information Criterion selection. Its asymptotic component-count justification assumes data from the stated mixture family and sufficient independent data; it does not guarantee recovery of real-world cluster labels in a small or misspecified dataset. Posterior responsibilities quantify membership under the fitted model, not externally calibrated confidence that a point has a true semantic class. Validate downstream usefulness and stability separately.

## Prerequisites

- [[variance]]
- [[probability-distribution]]
- [[likelihood]]
- [[expectation]]
- [[expectation-maximization]]

## Sources

- [scikit-learn User Guide, “Gaussian Mixture Models”](https://scikit-learn.org/stable/modules/mixture.html): defines finite Gaussian mixtures, EM fitting, covariance options, soft assignments, singularities, and component-selection limits.
