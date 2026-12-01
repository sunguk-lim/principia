# Cache-Aware GEMM Tile Ordering

## Meaning

Cache-aware tile ordering schedules matrix-output tiles so nearby work reuses operand panels within the useful cache lifetime.

## Mechanism

An output tile in [[gpu-tile-programming]] consumes one row panel of A and one column panel of B. Neighboring tiles may share one of those panels. Changing the logical order in which tiles are assigned can keep a shared panel in a level of the [[memory-hierarchy]] long enough for several consumers, reducing repeated lower-level traffic.

The operation and tile ownership do not change. Only the mapping between workgroup order and logical tile coordinates changes. Grouping several row tiles for one column panel favors reuse of B; traversing columns for one row panel favors A. Which is useful depends on panel sizes, cache capacity and contention. Physical dispatch order is not guaranteed to match a simple increasing program index.

## One example

A 2 by 3 grid of output tiles has row indices 0,1 and column indices 0,1,2. The order (0,0),(1,0),(0,1),(1,1),(0,2),(1,2) keeps each B column panel near its two row consumers. Row-major traversal instead places the three A-panel consumers together. These are different locality choices over the same six outputs.

## Check your understanding

Does a bijective reordering prove a speedup? It proves only that no logical tile is duplicated or omitted. Test that invariant separately from cache hits, memory traffic and runtime. Compare shape families and concurrent load; overly restrictive ordering can hurt balance or expose unstable cache interactions.
