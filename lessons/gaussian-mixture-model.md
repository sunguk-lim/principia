# Gaussian Mixture Model

## Meaning

A Gaussian mixture model represents a density as a weighted sum of Gaussian component densities. It assigns each observation a probability of membership under that fitted model rather than only selecting the nearest center. Components need not correspond to real semantic classes.

## Mechanism

The mixture is a [[probability-distribution]]. Each component has a nonnegative weight, a center and a covariance structure; weights sum to one. For one observation, multiply each component density at that observation by its weight. Divide each product by the sum of all products to obtain posterior responsibilities, which sum to one.

[[expectation-maximization]] alternates responsibility calculation with parameter updates using those fractional assignments. [[expectation]] and [[likelihood]] ground this fitting procedure. Initialization matters, and small components can develop pathological spread unless constrained or regularized.

## One example

Suppose two components have weights 0.6 and 0.4. Their densities at a particular observation are 0.3 and 0.1. The weighted values are 0.18 and 0.04, and their sum is 0.22. Responsibilities are therefore 0.18/0.22≈0.818 and 0.04/0.22≈0.182. Hard assignment would retain only the first component; soft assignment keeps both probabilities. These are conditional on the fitted mixture, not verified confidence in an external true class.

## Model choice and check

Spherical covariance uses one [[variance]] per component; diagonal, tied and full covariance impose different geometric restrictions. Compare covariance structure and component count together using held-out likelihood or a justified penalized criterion, comparable preprocessing and several initializations. Estimate the chosen configuration on untouched data and inspect small components, unstable fits and downstream usefulness.

Does a more flexible covariance guarantee better clustering? No. It fits more quantities and can overfit or become unstable. Neither the largest training likelihood nor the number of fitted components certifies meaningful real-world groups.
