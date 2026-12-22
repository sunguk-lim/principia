---
id: llm-serving-metric-triangulation
title: LLM Serving Metric Triangulation
summary: LLM serving metric triangulation correlates queueing, first-token, inter-token, token-volume, and scheduler measures to localize a serving bottleneck before changing capacity or batching.
type: concept
tags: [ml/llm/inference]
prereqs: [prefill-vs-decode, inference-request-scheduling, telemetry-metric]
sources: [https://github.com/vllm-project/vllm/blob/main/docs/usage/metrics.md, https://docs.vllm.ai/en/latest/cli/bench/serve/]
status: explained
created: 2026-10-04
updated: 2026-12-22
---

# LLM Serving Metric Triangulation

## Summary

**LLM serving metric triangulation** compares several measurements from the same workload rather than treating GPU utilization or one latency number as a diagnosis. The phase, queue, and token mix determine which intervention might help.

## Grounded explanation

Time to first token (TTFT) spans the user's wait until the first streamed token; it may include queueing and [[prefill-vs-decode]] costs. Inter-token latency and time per output token describe the decode experience after the first token. Prompt and generation token counts describe workload mix, while request queue time and tokens per engine iteration help explain how the [[inference-request-scheduling]] layer is using capacity. In vLLM these are separately exposed metric families; confirm exact names and semantics against the version deployed.

Suppose TTFT rises with queue time while inter-token latency stays stable. Admission pressure or insufficient serving capacity is a candidate explanation. If queue time is stable but inter-token latency rises, investigate decode batch mix, memory bandwidth, KV-cache pressure, or contention instead. These patterns are hypotheses, not proofs: long prompts can raise TTFT without a queue, and changed output lengths can distort aggregate latency. Join signals by time window, model, request mix, and concurrency, then compare controlled traces.

Use [[telemetry-metric]] histograms to inspect p50 and tail latency alongside throughput, error and preemption rates, cache use, and token volume. Establish a baseline, change one scheduling or capacity parameter, and check task quality and cost as well as speed. A high GPU utilization reading alone cannot tell whether the service is meeting user latency objectives.

## Prerequisites

- [[prefill-vs-decode]]
- [[inference-request-scheduling]]
- [[telemetry-metric]]

## Sources

- [vLLM production metrics](https://github.com/vllm-project/vllm/blob/main/docs/usage/metrics.md): request-phase latency, token-volume, and engine-iteration metric families.

## Measurement boundaries and useful completed work

Record timestamps for each request rather than adding independently aggregated stage percentiles. End-to-end p95 is the percentile of per-request total times, not queue p95 plus prefill p95 plus decode p95: the slowest stages need not belong to the same request. State whether client-side waiting, transport, retries and completion parsing are included. A server can produce text promptly while a proxy buffers it; a streamed event can contain several tokens, so client event gaps are not necessarily server token gaps.

For a response with N output tokens, N greater than one, define average time per output token after the first as (last-token time minus first-token time)/(N−1). A four-token example arriving at 100, 140, 220 and 250 milliseconds has gaps 40, 80 and 30 milliseconds and an average of 50. The average hides the 80-millisecond stall. Report single-token responses separately under a declared convention rather than dividing by zero. Record whether final transport termination occurs after the last token when computing end-to-end time.

Request throughput counts successful completed requests per declared interval. Output-token throughput counts generated output tokens per interval; identical request rates can produce very different token rates when answer lengths differ. Goodput counts only successful requests satisfying every declared service objective. In an invented two-second measurement window, four successful completions give two requests per second. If only three meet both the first-token and completion deadlines, goodput is 1.5 requests per second. State window and boundary handling; excluding unfinished or rejected attempts from reporting can conceal overload.

vLLM's benchmark interface exposes percentile selection and request-level goodput objectives such as TTFT, TPOT and end-to-end latency. Pin the installed interface rather than assuming every version accepts identical flags. These latency objectives do not independently establish semantic answer quality: add a separate task-quality gate when the application requires it. Sweep arrival rate at a fixed workload, retain failed and incomplete attempts, and inspect where goodput stops following throughput. A faster answer achieved only by shortening outputs or weakening quality is not a matched improvement.

- <https://docs.vllm.ai/en/latest/cli/bench/serve/>
