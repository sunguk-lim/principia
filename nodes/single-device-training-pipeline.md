---
id: single-device-training-pipeline
title: "Single-Device Training Input Pipeline"
summary: "A single-device training input pipeline overlaps preparing and transferring future batches with current device computation while preserving batch dependencies and buffer lifetimes."
type: concept
tags: [ml/systems]
prereqs: [cuda-stream, pipeline-bottleneck-localization, tensor, pinned-host-memory]
sources: [https://docs.pytorch.org/tutorials/intermediate/pinmem_nonblock.html]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Single-Device Training Input Pipeline

## Meaning

A single-device training input pipeline overlaps work for different batches: prepare and transfer a future batch while the accelerator computes the current batch. It is a scheduling architecture across host and device stages, not model-layer partitioning across several GPUs. Adding streams supplies an ordering mechanism but does not by itself create a correct or faster pipeline.

## Mechanism

Separate host preparation, host-to-device copy and device computation. Use a [[cuda-stream]] for ordered transfers and another execution stream when overlap is eligible. The compute stream must wait for the event marking its input copy complete. Do not overwrite or recycle the source/destination [[tensor]] buffers until their users finish. Bounded double buffering can alternate storage while keeping memory consumption predictable.

For CUDA host-to-device overlap, [[pinned-host-memory]], an eligible separate stream and available device copy resources matter. A nonblocking host call means the host may continue; it does not establish overlapping device activity. Pinning memory on the hot path can add blocking work, and too much pinned storage consumes a limited resource. Rely on measured preparation and transfer behavior rather than a flag name.

Use [[pipeline-bottleneck-localization]] to inspect the combined timeline. A pipeline can hide transfer behind computation only when dependencies allow it and preparation keeps up. More buffering may increase throughput while increasing latency, memory and wasted work on cancellation. Preserve batch order and training semantics; overlapping optimizer updates without analyzing their dependencies changes a different part of the algorithm.

## One example

In an invented three-batch workload, each transfer takes 4 ms and each compute stage 10 ms, with all host preparation already complete. Serial execution takes 3×(4+10)=42 ms. With an independent copy engine and two valid buffers, copy batch 1 during 0–4 ms, compute it during 4–14, and copy batch 2 during 4–8. Compute batch 2 during 14–24 while copying batch 3 during 14–18, then compute batch 3 during 24–34. The elapsed time is 34 ms, not 30: the initial transfer remains. These are idealized times, not a hardware benchmark.

## Check your understanding

Can the next batch replace a buffer as soon as its copy is enqueued? No. Ownership follows completed consumers, not enqueue timestamps. Verify outputs, training order, data lifetimes and actual overlap; compare warm steady-state throughput and finite-job completion with a serial baseline. Include host preparation, startup/drain, synchronization and peak memory in the declared measurement.

## Sources

- <https://docs.pytorch.org/tutorials/intermediate/pinmem_nonblock.html>
