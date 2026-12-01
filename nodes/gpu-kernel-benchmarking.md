---
id: gpu-kernel-benchmarking
title: "GPU Kernel Benchmarking"
summary: "GPU kernel benchmarking measures a fixed operation and correctness contract under explicit shapes, timing boundaries and execution state rather than extrapolating a best-case speedup."
type: concept
tags: [gpu]
prereqs: [measurement, cuda-stream, roofline-model]
sources: [https://docs.pytorch.org/docs/2.15/benchmark_utils.html, https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html, https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html]
status: explained
created: 2026-11-09
updated: 2026-12-02
---

# GPU Kernel Benchmarking

## Meaning

A kernel benchmark measures one operation under declared conditions. It answers a narrower question than application throughput: a faster attention kernel does not by itself establish a faster serving system. Correctness, inputs and timing boundaries define what is being compared.

## Mechanism

Specify shapes, strides, masks, dtype, device, software revision and tolerances. Establish correctness against a suitable independent reference, then perform warmup and repeated timings. [[cuda-stream]] execution is asynchronous: a host call can return before device work ends. Synchronize the measured boundary or use correctly placed device events, stating whether dispatch, data transfer, compilation and allocation are included. PyTorch's benchmark Timer documents warmup, thread control, accelerator synchronization and repeated measurements.

Use [[measurement]] to preserve replicates and variation rather than only the minimum. Distinguish warm-cache from cold-cache conditions and report the clock, thermal and concurrent-load context when relevant. The [[roofline-model]] can guide whether traffic or arithmetic plausibly limits performance, but a claimed bottleneck needs profiling evidence at the actual shape. Different attention phases and batch sizes can have different limits.

## One example

A fictional host timer reports 8 microseconds for enqueueing kernel A and 6 for B. Device-completion timings instead show 80 and 120 microseconds. B enqueues faster but computes more slowly; the two boundaries answer different questions. If a first invocation adds 5 ms of compilation, excluding it is reasonable for a steady-state benchmark only when that exclusion is explicit. A cold-start application must still account for it.

## Check your understanding

Can the maximum speedup over a shape sweep describe all requests? No. Publish per-shape results, numerical failures and a workload-weighted comparison, including shapes with regressions. Compare equally capable baselines and distinguish kernel time from end-to-end time. A valid local result establishes neither universal memory-boundedness nor a guaranteed application speedup.


## Controlled comparisons across streams, caches and time

Record start and stop events on the stream whose work is measured, wait for completion of the stop event, and read the device elapsed interval. If the operation dispatches work into other streams, make the measured completion depend on that work or explicitly exclude it. A synchronized host interval instead measures a declared end-to-end boundary. Device events do not remove contention, and profiler replay can change concurrency, cache state and clocks; do not treat profiler-instrumented host timing as an unperturbed application measurement.

Warmup must match the shapes and implementation, not merely initialize any kernel once. Define hot-cache, cold-cache or production-like reuse before comparing. For an invented pair, A takes 40 microseconds hot and 90 cold, while B takes 60 hot and 70 cold. A wins the hot experiment; B wins the cold one. Neither row can represent production without its reuse distribution. Buffer rotation or explicit eviction can test different conditions, but flushing is not automatically the realistic policy. Inspect a benchmark helper's version and cache policy rather than assuming its name guarantees eviction. Nsight documents replay cache controls and explains why profiler defaults can differ from natural execution.

Interleave or randomize paired A/B trials so all of A is not compared with B after a temperature or clock shift. Preserve the pair, trial order, elapsed times and contemporaneous load. A toy pair with A=100 and B=90 microseconds and a later pair with A=200 and B=180 both favor B by 10%, despite a twofold environment shift. Pairing helps temporal comparability but does not eliminate noisy neighbors or correlations across trials. Prefer an isolated device where available, report median and relevant tails with uncertainty, and choose repetitions based on the precision needed rather than a universal 100-run rule. If the measured difference is unresolved at the experiment's noise level, report that limitation instead of selecting the lower sample mean.

## Workload contracts and regression budgets

Treat the shape suite as a versioned performance contract, not a showcase selected after optimization. Cover important shape, stride, precision and device families; gate correctness, warm runtime and compilation cost separately. Preserve baseline revisions and explain intentional changes to the suite. A kernel can improve the common cases while making a cold-start or rare layout unusable. Track specialization eligibility and fallback frequency so the benchmark population remains comparable.

For an invented suite of two equally weighted shapes, baseline times are [100,100] microseconds and candidate times [50,200]. Per-shape speedups are [2,0.5]. Their geometric mean is the square root of 2 times 0.5, which is 1: no geometric-mean gain. The maximum is 2, so an “up to 2x” statement hides the second shape's twofold slowdown. Total time for one call of each changes from 200 to 250 microseconds, a different aggregate again. State whether aggregation is per-shape, workload-frequency weighted or end-to-end; none substitutes for the underlying rows.

Keep compile and tuning measurements outside the warm-kernel number but inside the deployment budget. If a revised specialization adds 40 milliseconds of compilation and saves 2 microseconds per invocation, 20,000 invocations are needed merely to recover that compile difference under a simplified serial accounting. Regression thresholds should reflect measurement uncertainty and actual use rather than a universal percentage. Record hardware, power/clock policy and software versions; author-reported results are not independently reproduced measurements.

## Isolated memory and generation comparisons

For compressed-model comparisons, separate checkpoint bytes, live tensor allocation, allocator-reserved memory and process-wide device use. A peak allocation statistic is relative to its reset interval, not the size of the model just loaded. Resetting that statistic does not delete live tensors; releasing unused cached blocks does not evict a model that still has references. Use separate processes or explicitly verify teardown when comparing mutually exclusive deployment configurations. If two models coexist, report that as the tested workload rather than attributing the process peak to one model.

For example, an invented baseline run peaks at 12 GiB when it is the only loaded model. A second model alone peaks at 5 GiB. Reloading the baseline while the second stays resident can produce a 17 GiB combined peak; it is not evidence that the baseline grew to 17 GiB. Measure prompt processing and generation separately, synchronize the actual completion boundary, and hold prompt, output budget, stopping and sampling policy fixed. Five attractive stochastic outputs do not establish unchanged task quality or a statistically resolved latency difference.

## Prerequisites

- [[measurement]]
- [[cuda-stream]]
- [[roofline-model]]

## Sources

- <https://docs.pytorch.org/docs/2.15/notes/cuda.html#cuda-memory-management>: live allocation, caching allocator and reserved-memory distinctions.

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>: versioned workload targets and disclosed aggregate definitions.

- <https://docs.pytorch.org/docs/2.15/benchmark_utils.html>

- <https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html>

- <https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html>
