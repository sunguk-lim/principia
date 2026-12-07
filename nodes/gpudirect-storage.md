---
id: gpudirect-storage
title: "GPUDirect Storage"
summary: "GPUDirect Storage provides a supported storage-to-GPU DMA path that can avoid staging payload bytes through host-memory bounce buffers."
type: concept
tags: [gpu/io]
prereqs: [dma, gpu-memory-spaces]
sources: [https://docs.nvidia.com/gpudirect-storage/overview-guide/index.html]
status: explained
created: 2026-12-08
updated: 2026-12-08
---

# GPUDirect Storage

## Meaning

**GPUDirect Storage (GDS)** is a storage I/O path for moving data between storage and GPU memory without the usual host-memory staging buffer when the platform supports the direct path. It is not the same operation as moving bytes between two GPUs or loading an entire model by a particular framework.

## Mechanism

[[dma]] delegates bulk movement to devices. In a staged GPU read, storage first fills host memory and a later transfer copies those payload bytes into device memory. A supported GDS path instead targets GPU memory through the storage stack. The application still manages file handles, buffer registration, transfer requests and completion. Removing host payload staging does not mean the CPU performs no control work.

[[gpu-memory-spaces]] distinguishes device allocations from other accessible storage. NVIDIA's cuFile interface provides explicit reads and writes for eligible buffers. Filesystem support, memory allocation kind, driver configuration, alignment and hardware topology determine whether a particular request uses the intended direct path. Compatibility paths can use internal CPU or GPU bounce buffers; a successful cuFile call alone is not evidence of zero staging.

## One example

For an invented 1 GiB transfer, assume the staged path spends 80 ms obtaining bytes in host memory and 50 ms copying them to the GPU, with no overlap: 130 ms plus setup. A directly supported path measured at 95 ms would save 35 ms before other application work. A different filesystem taking 160 ms would lose despite avoiding host staging. These are hypothetical measured times, not device specifications or proof of GDS performance.

The benefit matters only if the bytes become useful sooner on the actual critical path or release a constrained host resource. A path that improves I/O throughput may leave end-to-end latency unchanged when computation dominates.

## Boundaries and check

Verify actual direct versus compatibility behavior, aligned/unaligned requests, supported allocation types, completion ordering, error handling and concurrent access. Measure storage/network bandwidth, CPU load, GPU availability and whole-job time. Compare a buffered or pinned-host baseline at identical data, quality and concurrency.

A runtime's direct path for saved attention state says nothing about its independent weight-loading implementation. Coarse streaming transfers can amortize overhead differently from many tiny reads. The overview guide establishes the data-path mechanism and its conditions, not universal acceleration for every storage workload.

**Check:** Does calling the GDS API prove that host buffers were bypassed? No; verify the selected path and platform support.

## Sources

- <https://docs.nvidia.com/gpudirect-storage/overview-guide/index.html>
