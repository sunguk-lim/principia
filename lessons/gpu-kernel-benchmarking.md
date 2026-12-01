# GPU Kernel Benchmarking

## Meaning

A GPU kernel benchmark measures one operation under a declared correctness and timing contract, not application speed in general. First fix inputs, shapes, layouts, numerical tolerances, device and software revision. The same API call can execute differently on another shape.

## Mechanism

Device work is asynchronous. Place device events around the intended work on its execution stream and wait for completion, or synchronize an explicitly end-to-end host interval. Warm the actual candidate before repeated steady-state timing. Record compilation and tuning separately; excluding them from a warm-kernel number does not remove them from a deployment budget.

Interleave paired comparisons so one candidate is not measured only before a temperature or clock change. Define cache policy and background load. Preserve per-shape results, uncertainty and correctness failures rather than selecting only the lowest observed time. A versioned workload suite can gate correctness, runtime and compilation regressions independently.

## One example

Baseline times for two shapes are [100,100] microseconds and candidate times [50,200]. Speedups are [2,0.5], so their geometric mean is 1, while the maximum is 2. Calling this “up to 2x” is true only about the best shape and hides the other regression. One call of each takes 250 rather than 200 microseconds, so total-workload timing answers another question.

For model-memory comparisons, a 12 GiB model and a 5 GiB model coexisting can yield a 17 GiB peak. That is not either model's isolated footprint. Peak resets and cache clearing do not delete live model tensors.

## Check your understanding

Does faster host enqueueing prove faster device execution? No. Verify the completion boundary, equal outputs and representative workloads. Does an allocation-free result mean zero device-memory use? No. Distinguish live tensors, reserved allocator memory and other process allocations, then measure the intended deployment configuration.
