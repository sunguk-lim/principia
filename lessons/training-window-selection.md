# Training-Window Selection

## Meaning

A training window specifies which historical examples a model may learn from at a cutoff. It is independent of retraining cadence: daily training can use years of history, while weekly training can use only the latest month.

## Mechanism

An expanding window retains all eligible past examples. A rolling window retains only a declared recent interval. More history can preserve rare cases and seasonal coverage, but also includes old relationships and costs more processing. Less history can adapt faster while losing coverage. Choose using time-ordered experiments, not the assumption that older data is always redundant.

At every cutoff, require that features and labels were actually available then. Delayed outcomes may leave a gap before evaluation. Fit encoders and other preprocessing only within each training partition. Compare different windows on the same future evaluation periods and preserve an untouched later period for the final decision.

## One example

At July 1, compare the preceding thirty and ninety calendar days. If labels arrive two days after each event, events through June 28 are eligible under a complete-label policy; later events cannot be treated as already labeled. Evaluate both models on July 1–7 after outcomes arrive, then repeat at earlier cutoffs. A lower average error can hide a rare category lost by the shorter window, so inspect category and item-age slices as well as aggregate quality.

## Check your understanding

Does retraining daily solve an unseen category or stale feature cache? Not by itself. Training history, serving representation and downstream freshness have different contracts. Record cutoff, label delay, window semantics, data revision, cost and future evaluation horizon. A sample-count window also need not represent a fixed calendar duration when arrival rates change.
