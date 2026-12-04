---
id: simpsons-reversal
title: "Simpson's Reversal"
summary: "Simpson\u2019s reversal occurs when an association within every declared stratum reverses after aggregation because the compared groups use different stratum weights."
type: concept
tags: [math/statistics]
prereqs: [conditional-probability]
sources: [https://plato.stanford.edu/entries/paradox-simpson/]
status: explained
created: 2026-12-05
updated: 2026-12-05
---

# Simpson's Reversal

## Meaning

Simpson's reversal is a change of direction between a comparison made within each population stratum and the comparison after those strata are pooled. It is not another name for class imbalance or any surprisingly high aggregate score. The central question is which populations and weights each comparison actually uses.

## Mechanism

Use [[conditional-probability]] to separate performance within a stratum from the fraction of that stratum in each compared group. Let S denote success, G denote a group (A or B), and Z denote one of a finite set of mutually exclusive, exhaustive strata. For every group with nonzero counts,

$$P(S\mid G)=\sum_z P(S\mid G,Z=z)P(Z=z\mid G).$$

The first factor in each summand is that group's success rate inside stratum z. The second is its stratum weight. The identity follows by partitioning the group's successful cases across the strata and dividing by its total cases. A can have a higher success rate in every stratum while having a lower pooled success rate if A has more cases in difficult strata. The two pooled rates then use different weights.

If both groups use exactly the same nonnegative stratum weights summing to one, strict within-stratum superiority everywhere cannot reverse: each weighted difference is positive, so their sum is positive. Unequal weights permit reversal but do not guarantee one.

## One example

All counts are invented. Two systems are evaluated on different mixes of easy and hard tasks:

| Stratum | System A successes / tasks | System B successes / tasks |
| --- | --- | --- |
| Easy | 9/10 = 90% | 72/90 = 80% |
| Hard | 27/90 = 30% | 2/10 = 20% |

A wins by 10 percentage points in both strata. Yet A's pooled rate is (9+27)/(10+90)=36%, whereas B's is (72+2)/(90+10)=74%. A's easy-task weight is only 10%; B's is 90%. With a common half-easy, half-hard mix, A scores 0.5×90%+0.5×30%=60%, and B scores 0.5×80%+0.5×20%=50%. The reversal came from the evaluation mix, not arithmetic inconsistency.

## Boundaries and validation

A high F1 score from a majority-heavy dataset does not demonstrate this pattern. A reversal claim needs a stated comparison, strata, denominators and direction before and after aggregation. Not every metric is an ordinary population-weighted average of its per-stratum values; derive its actual aggregation rule rather than importing this identity blindly.

Choose strata using the question and data-generating process. Stratification is not automatically a causal correction, and association alone does not identify an intervention effect. For model comparison, report within-stratum counts, uncertainty and a justified common target mix; use matched task cases where possible. Neither the pooled nor the conditional number is universally the right answer: each answers a different population question.

## Prerequisites

- [[conditional-probability]]

## Sources

- <https://plato.stanford.edu/entries/paradox-simpson/>
