# Recursive Language Model

## Meaning

A recursive language model handles a long input by keeping it outside the root model's prompt. The model can inspect and manipulate it through a program environment. Each model call still has a bounded [[context-window]]; the method changes how the available input is accessed rather than making the neural attention window unlimited.

## Mechanism

A code [[interpreter]] holds the input and intermediate results. The root model writes operations to examine a sample, filter records, divide data into parts, or send a bounded subproblem to a child model. It can examine results and revisit the input rather than committing to a single initial summary. A child can be a normal model call or another instance of the scaffold.

An [[agent-execution-harness]] governs the environment and cumulative resource limits. Limit child calls, token usage and execution time. Distinguish deterministic transformations from uncertain model predictions, and preserve evidence coverage when combining results.

## One example

An invented dataset has 20,000 incident records. To count delayed shipments during a particular month, filter by the date field in code, partition the matching IDs, ask child models to classify ambiguous descriptions, and count distinct positive IDs. Track which selected records actually received a label. Exact counting does not repair a missing relevant record or an incorrectly classified description.

## Check your understanding

If the root prompt uses only 2,000 tokens, does that prove the recursive approach is cheaper or more accurate than reading a long prompt directly? No. All child tokens, code execution, retries and elapsed time contribute to total cost. The decomposition may miss evidence distributed across partitions. Compare against direct processing and nonrecursive chunking using the same task and budget.
