# Contrastive State-Action Scoring

## Meaning

A decision model can rank actions supplied by the application instead of generating an answer. A state encoder maps the current situation and question to a vector. A separate action encoder maps each available option to a vector in the shared space. The comparison estimates how well the option matches the current state.

## Mechanism

[[supervised-contrastive-learning]] rewards correct state-action pairs and penalizes competing pairs in training. Normalize the state vector $u$ and action vector $v_i$, then score each with their [[cosine-similarity]], $u^	op v_i$, optionally divided by a temperature. Softmax turns these scores into a distribution over the provided options. Neither the choice set nor the numerical distribution guarantees that an appropriate action is present.

If the same options recur, encode them once and keep their vectors. Recompute the state vector on each new decision; computing the dot products still incurs a cost. Rebuild the action vectors if their text, model or preprocessing changes. Compare warm and cold performance at matched quality instead of treating a cache as a universal latency guarantee.

## One example

A fictional scheduler chooses among run, wait and ask. Its logits are 2, 1 and 0, yielding scores near 0.665, 0.245 and 0.090. Add a fourth option with logit 2 and run now receives about 0.399 even though its own compatibility score hasn't changed. The probabilities are normalized within the set, not an absolute certificate of correctness. The [[decision-score-action-gate]] must filter forbidden or inapplicable options and handle uncertainty independently.

## Check your understanding

Can this scorer invent a missing option or authorize an action from the highest score? No. Selection is conditional on the supplied set; action eligibility, calibration and authorization need separate validation.
