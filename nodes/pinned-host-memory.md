---
id: pinned-host-memory
title: "Pinned Host Memory for Device Transfers"
summary: "Pinned host memory keeps a bounded host buffer resident for eligible direct device transfers while leaving ordering, completion and mutation safety to the transfer contract."
type: concept
tags: [gpu/memory]
prereqs: [page, dma, cuda-stream]
sources: [https://docs.pytorch.org/tutorials/intermediate/pinmem_nonblock.html]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Pinned Host Memory for Device Transfers

## Meaning

Pinned, or page-locked, host memory is host memory kept resident for a registered use such as a device transfer. It is not GPU memory and does not itself make a transfer complete or concurrent. Its value is a stable host-memory backing for eligible direct transfer paths, at the cost of restricting the host memory manager.

## Mechanism

Ordinary host memory is managed in [[page]] units and can be pageable. A device's [[dma]] transfer path needs valid, stable backing while the operation accesses it. A runtime may stage pageable data through a pinned buffer; explicitly pinning reusable host buffers can avoid some staging and enable eligible asynchronous transfer overlap. Exact behavior depends on transfer direction, device and runtime.

Separate memory eligibility from scheduling. A nonblocking call may release the host before transfer completion. Pinning does not remove the need to wait before consuming device results or mutating a host source still being read. A separate [[cuda-stream]] and available copy resources are also needed for the intended copy/compute overlap. Pinning a fresh buffer on every hot-path call can add blocking host work and negate the expected benefit.

Bound the pinned pool and reuse it only after its users complete. Excessive locked host memory can reduce memory available to the rest of the system. Registration, allocation, data preparation and teardown costs belong in an end-to-end comparison, even if a warm transfer microbenchmark excludes them.

## One example

Suppose a toy loader reuses two 8 MiB pinned host buffers. Its pinned pool is 16 MiB, not a new 8 MiB allocation for every batch. While buffer A is being read by a host-to-device transfer, the loader may prepare the next batch in B if B's previous transfer has completed. Overwriting A immediately after enqueue can race with the device's read and corrupt that batch. Pinning made A eligible for the path; it did not grant safe ownership back to the loader.

## Check your understanding

Does pinned mean faster in every program? No. Compare reused pinned buffers, pageable transfers and the real preparation path at representative sizes. Check content integrity, completion dependencies, peak locked bytes and actual device overlap. PyTorch's primary tutorial explicitly distinguishes host nonblocking behavior, pinned-memory eligibility and device overlap, and warns that manual pinning can itself be costly. No latency multiplier follows from the memory label alone.

## Sources

- <https://docs.pytorch.org/tutorials/intermediate/pinmem_nonblock.html>
