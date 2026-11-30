# Bootstrapped Demonstration Search

## Meaning

A bootstrapped demonstration comes from a program execution that passed an acceptance metric. It can contain module inputs and outputs from a student or teacher run. Searching demonstration configurations varies which accepted examples condition future requests; it does not update the model’s weights.

## Mechanism

Within [[prompt-program-optimization]], execute construction examples, score the outcomes and retain suitable demonstrations. Try bounded combinations of example count, order and selection. Evaluate each resulting complete program on comparable search-validation cases and keep its exact configuration and task-wise outcomes.

DSPy’s random-search bootstrap implementation includes zero-shot, labeled and bootstrapped baselines as well as randomized candidates. Its version-specific randomization changes training-example order and bootstrap count. Omitting a distinct validation set can cause training examples to be reused for selection, so an independent final test remains necessary.

Acceptance quality matters. A correct final answer may follow a flawed intermediate rewrite or accidental retrieval hit. Decide whether final correctness sufficiently validates each retained module trace; otherwise add appropriate local evidence checks. Keep hidden answers and evaluation-only fields out of deployable demonstrations.

## One example

A documentation answerer produces a useful rewritten query and a citation to the correct version. Those input/output pairs become demonstration candidates. Another run guesses the right final answer while citing an obsolete passage. A provenance-aware acceptance rule rejects that second trace rather than teaching its shortcut. Compare two accepted examples with zero-shot and four-example alternatives on separate cases; more context is not automatically more useful.

## Check your understanding

Does a successful teacher demonstration guarantee student success? No. The teacher, student, adapter and task distribution may differ. Test example leakage, order sensitivity, bad acceptance labels, coverage and token overhead. Repeat seeds and compare with ordinary labeled examples under matched search budgets. Count failed executions and evaluator calls, not just the selected program’s final inference cost.
