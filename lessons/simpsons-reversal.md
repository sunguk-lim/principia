# Simpson's Reversal

## Meaning

Simpson's reversal occurs when group A performs better than group B inside every declared stratum, but worse after pooling the strata, or vice versa. It concerns different population mixtures, not simply rare classes or an impressive score.

## Mechanism

By [[conditional-probability]], a group's overall success rate is a weighted average of its rates within mutually exclusive strata. Its weights are the proportions of those strata in that group. Comparing two pooled groups can therefore change both the within-stratum performance and the population weights.

Different weights can reverse the direction. If both groups instead use the same weights and A is strictly better in every stratum, the sum of weighted A-minus-B differences stays positive. Unequal weights allow a reversal; they do not force one.

## One example

On easy tasks, A succeeds on 9 of 10 and B on 72 of 90: 90% versus 80%. On hard tasks, A succeeds on 27 of 90 and B on 2 of 10: 30% versus 20%. A wins in both strata.

Pooling yields A=36/100=36% and B=74/100=74%. Most A cases were hard, while most B cases were easy. With an equal easy/hard target mix, the rates become 60% for A and 50% for B. Each calculation is valid for its own mixture.

## Check your understanding

Does a high F1 score on a positive-heavy dataset prove Simpson's reversal? No. Show a defined comparison whose direction changes across aggregation. Do not assume F1 itself is a simple population-weighted average of slice F1 values. Nor does conditioning alone prove causation; the relevant strata depend on the question and the data process.
