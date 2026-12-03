---
id: pseudo-label-reward-evaluation
title: "Pseudo-Label and Reward Evaluation"
summary: "Pseudo-label correctness and binary reward correctness have different units and denominators, so accurate rejection of wrong answers can hide a wrong target."
type: concept
tags: [ml/evaluation]
prereqs: [confusion-matrix, conditional-probability]
sources: [https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Pseudo-Label and Reward Evaluation

## Meaning

A pseudo-label is a target inferred without a trusted label for that item. An agreement reward gives a candidate credit for matching that target. Label evaluation asks whether the target itself is correct. Reward evaluation asks whether the decision to accept or reject each candidate agrees with its independently assessed correctness. These are different experiments.

## Mechanism

Use a [[confusion-matrix]] for reward decisions. An accepted wrong candidate is a false acceptance; a rejected correct candidate is a false rejection. Rejecting a wrong candidate is a correct reward decision even when the pseudo-label is wrong. Therefore reward accuracy can be high because most candidates are wrong and rejected. [[conditional-probability]] makes the denominator explicit: reward precision conditions on acceptance, while label accuracy conditions on labeled source items.

## One example

For one fictional question, the correct answer is A and the pseudo-label is B. Among ten candidate answers, one is A, three are B and six are other wrong answers. A match reward accepts the three B answers and rejects the other seven. Independent grading says the A candidate should have been accepted, the three B candidates rejected, and the other six rejected.

The target label is wrong: label accuracy for this question is zero. Reward decisions are correct on six of ten candidates, so reward accuracy is 60%. The three accepted candidates are all wrong, giving acceptance precision zero. The one correct candidate was rejected, giving correctness recall zero. A 60% reward-accuracy headline hides a wholly harmful positive signal on this question.

## Boundaries and check

Measure both levels across held-out items, with source-item grouping so repeated candidates do not masquerade as independent questions. Report false acceptance, false rejection, accepted-case precision, correct-case recall, target accuracy and the candidate correctness mix. State answer-equivalence and parsing rules. If there are no accepted or correct candidates, document undefined-denominator conventions.

A frozen or independently sourced judge can reduce shared errors but is not automatically infallible. Recalibrate after a policy update changes the candidate distribution. Does a higher reward accuracy necessarily mean a better learning signal? No: rejecting a larger pool of wrong candidates can raise it while accepting the same erroneous target.

## Prerequisites

- [[confusion-matrix]]
- [[conditional-probability]]

## Sources

- <https://scikit-learn.org/stable/modules/generated/sklearn.metrics.confusion_matrix.html>
