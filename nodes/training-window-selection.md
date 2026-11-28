---
id: training-window-selection
title: "Training-Window Selection"
summary: "Training-window selection chooses how far into the past training examples extend, balancing recent relevance against historical coverage under time-ordered validation."
type: concept
tags: [ml/evaluation]
prereqs: [temporal-data-leakage, measurement]
sources: [https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html, https://developers.google.com/machine-learning/guides/rules-of-ml]
status: explained
created: 2026-11-29
updated: 2026-11-29
---

# Training-Window Selection

## Meaning

A training window selects historical examples available at a training cutoff. Window length is different from how often a model is retrained: a daily job can repeatedly fit the last thirty days, while a weekly job can use several years. Choosing one does not determine the other.

## Mechanism

An expanding window includes all eligible observations before a cutoff. A rolling window keeps only the most recent declared interval. Longer history can supply rare examples and seasonal coverage, but also includes older relationships and consumes more processing. Shorter history can adapt to a changed task while dropping important low-frequency cases. Neither direction universally improves quality.

Use [[temporal-data-leakage]] discipline to construct each cutoff. A record belongs in training only when both its features and required outcome were available then. Label delay can require a gap between the last eligible training example and the evaluation interval. Chronological order alone does not make future-computed features valid.

Compare window lengths at several historical cutoffs with the same future evaluation intervals. Fit preprocessing anew inside each training partition. Record example count, training cost and relevant slices with [[measurement]]. A fixed sample-count window does not necessarily cover a fixed duration when event arrival rates vary; an equally spaced library split and a calendar-based production policy must not be silently treated as identical.

## Worked example

At a fictional July 1 cutoff, compare a thirty-day window covering June 1–30 with a ninety-day window covering April 2–June 30. If labels arrive two days after each event, only events through June 28 are eligible under a policy that waits for complete labels. Evaluate both candidate models on the same July 1–7 decisions after their labels arrive. Repeat at earlier cutoffs rather than selecting from that one week.

Suppose the short-window model has lower aggregate error but fails on a rare category represented mainly in April. That is evidence of a coverage trade-off, not proof that old data is always harmful or that three months is sufficient. Inspect rare-category counts, age slices and whether the category's relationship actually changed.

## Boundaries and validation

Keep a later untouched period for the final choice; repeatedly selecting a window using the same future block overfits the evaluation. Compare expanding, rolling and, when justified, age-weighted history under declared data and compute budgets. Retraining more often does not repair a stale feature cache, and including older IDs does not give an unseen catalog item useful metadata. A window policy must coexist with an explicit serving representation and freshness contract. Record cutoff time, label availability, window semantics, data revision and the evaluated deployment horizon so the experiment can be replayed.

## Check

Does retraining every day imply that a model uses only yesterday's data? No. Cadence and history extent are separate parameters.

## Sources

- <https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html>: time-ordered folds, bounded training size and gaps; equally spaced samples are required for comparable time-duration folds.
- <https://developers.google.com/machine-learning/guides/rules-of-ml>: measure task freshness requirements instead of assuming a universal update policy.
