# Tensor-Memory Accumulator Handoff

## Meaning

Tensor-memory handoff separates asynchronous matrix completion, epilogue reads and accumulator-buffer reuse.

## Mechanism

Some matrix engines place accumulators in dedicated tensor memory instead of the general register file. A [[warp-specialized-gemm-pipeline]] can then separate matrix issuance from the epilogue, the stage that reads completed values and prepares output. Tensor memory is a named hardware resource here, not ordinary global memory or a software tensor object.

Maintain an ownership cycle for each accumulator buffer: empty, being written by the matrix engine, full and readable, being read, then empty again. An asynchronous completion signal announces full only after matrix writes finish. The epilogue returns empty after its last tensor-memory read, not necessarily after the final global store. Output staging must itself remain valid until its stores complete.

## One example

Use accumulator buffers X and Y. The matrix engine computes tile 0 into X, signals X full, then starts tile 1 in Y. The epilogue copies tile 0 from X into registers and releases X; global stores of those register-derived values may still be in flight. Tile 2 can now accumulate into X without corrupting the independent output data.

## Check your understanding

Why not always allocate more accumulators? Dedicated storage is finite; larger tiles and extra buffers can reduce the number of resident groups. Validate ordering, phase reuse and the one-buffer case, then profile tile-boundary gaps. No instruction issue or output-store completion should be mistaken for a universal reuse signal.
