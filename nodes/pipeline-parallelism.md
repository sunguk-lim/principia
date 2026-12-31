---
id: pipeline-parallelism
title: Pipeline parallelism
summary: Pipeline parallelism splits a neural-network by layers — each GPU holds a contiguous block of layers (a stage) — and pushes the data through the stages like an assembly line.
type: concept
tags: [ml/llm/training]
prereqs: [neural-network, message-passing, gradient]
sources: [https://arxiv.org/abs/1811.06965, https://arxiv.org/abs/2104.04473]
status: explained
created: 2026-06-19
updated: 2027-01-01
---

# Pipeline parallelism

## Summary

**Pipeline parallelism** splits a [[neural-network]] by **layers** — each GPU holds a
contiguous block of layers (a *stage*) — and pushes the data through the stages like an
assembly line. To keep every stage busy, the batch is cut into **micro-batches** that
flow through the pipeline one after another. Stages exchange only **activations**
(forward) and **gradients** (backward), passed **point-to-point** via [[message-passing]]
within the simple pipeline stage-to-stage exchange; a combined parallelism strategy can still use collectives. The unavoidable idle time while the pipeline fills
and drains is the **bubble**.

![Pipeline parallelism: 4 stages × time GPipe schedule; micro-batches cascade diagonally, idle cells are the bubble](pipeline-parallelism.svg)

## Grounded explanation

Where data parallelism replicates the model and tensor parallelism shards each weight,
pipeline parallelism splits the model **depth-wise**:

1. **Layers → stages.** Cut the [[neural-network]]'s layers into `P` contiguous blocks,
   one per GPU. Forward activations flow `stage 0 → 1 → 2 → 3`; the backward pass sends
   [[gradient]]s the other way, `3 → 2 → 1 → 0` (chain rule).
2. **The dependency problem.** Stage `i+1` cannot start until stage `i` has produced its
   activations. Run a single batch and only **one** GPU is busy at a time — the rest
   idle. That defeats the point.
3. **Micro-batches fill the pipe.** Split the batch into `M` micro-batches. As soon as
   stage 0 finishes micro-batch 0 it hands the activations to stage 1 (a point-to-point
   [[message-passing]] send) and immediately starts micro-batch 1. Now every stage works
   on a *different* micro-batch at once — the diagonal cascade in the figure (follow one
   colour through `G0→G1→G2→G3`).
4. **The bubble.** At the start (fill) and end (drain) some stages have nothing to do —
   the empty triangles in the schedule. For a balanced fill/drain schedule with negligible communication and equally timed stages, that idle fraction is `(P-1)/(M+P-1)`,
   so **more micro-batches → proportionally smaller bubble** and higher utilization.
5. **Communication at stage boundaries.** Activation tensors and their backward gradients usually move between adjacent stages point-to-point. That does not make communication negligible: tensor sizes, links, synchronization and transfer overlap matter. Data and tensor parallel groups may still use collectives; tied weights or other cross-stage constraints can add exchanges.

## Placement versus scheduling

Partitioning layers determines where parameters and compute reside. Execution scheduling separately determines what stages do at each time. A serial pass through the partitioned model can fit a larger model but leave most devices idle; overlapping different microbatches is what gives a pipeline concurrency.

For a simplified forward-only timeline with P equal-time stages, M independent microbatches and stage duration t, elapsed time is (M+P−1)t and useful busy slots across all devices are MP. The ideal utilization is M/(M+P−1). With P=4 and M=8, utilization is 8/11≈73%, not 100%. GPipe's fill/drain training schedule applies the same idea to forward and backward phases; the expression assumes balanced stage times and negligible transfers, not arbitrary training throughput.

In a fill/drain training schedule, all forward microbatches complete before the backward wave. Retaining their activations until backward can be expensive. A one-forward/one-backward (1F1B) schedule alternates work after warmup, reducing the number of activations held on earlier stages; exact occupancy depends on stage and schedule. Interleaving multiple model chunks per device changes bubble and communication trade-offs. Neither scheduling choice replaces gradient accumulation and the optimizer's update boundary.

Measure actual stage times, transfer time, activation memory, step duration and throughput. At fixed batch size, increasing microbatch count makes individual microbatches smaller and can reduce GPU kernel efficiency; increasing the batch size instead changes the training comparison. Bottleneck stages, host overhead and link contention can invalidate the ideal timeline.

## Prerequisites

- [[neural-network]]
- [[message-passing]]
- [[gradient]]

## Sources

- [GPipe](https://arxiv.org/abs/1811.06965)
- [Megatron-LM pipeline scheduling](https://arxiv.org/abs/2104.04473)
