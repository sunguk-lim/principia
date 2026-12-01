---
id: cluster-launch-control
title: "Cluster Launch Control Tile Scheduling"
summary: "Cluster launch control assigns pending GPU work to available running clusters instead of relying only on a static tile assignment."
type: concept
tags: [gpu/programming-models]
prereqs: [persistent-kernel-execution, cuda-thread-hierarchy]
sources: [https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Cluster Launch Control Tile Scheduling

## Meaning

Cluster launch control assigns pending GPU work to available running clusters instead of relying only on a static tile assignment.

## Mechanism

A static persistent grid gives each resident worker a predetermined sequence of tiles. If workers finish at different times, some may become idle while others retain work. Cluster launch control is a hardware-supported way for a running cluster to obtain still-pending launch work, which it can process itself. A cluster is a cooperating group of thread blocks within the [[cuda-thread-hierarchy]].

This changes work ownership, not matrix arithmetic. A successful acquisition transfers one pending unit so that it is processed exactly once. The implementation must distinguish successful acquisition, unavailable work and termination, and maintain the device's supported cancellation/acquisition protocol. [[persistent-kernel-execution]] supplies the long-lived worker; dynamic assignment supplies its next item.

## One example

Consider six independent tiles with costs [1,1,1,1,1,5] in arbitrary time units and two workers. A static partition can leave one worker idle near the end. Letting each available worker acquire the next pending tile reduces avoidable assignment imbalance, although the final five-unit tile remains indivisible and can still dominate the tail.

## Validation and check

Does this remove every scheduling tail? No: acquisition overhead, cluster resource limits and indivisible long tiles remain. Validate no missing/duplicate tile ownership, empty-queue termination and supported architectures; compare against a static persistent baseline using complete launch latency, not only time between two matrix instructions.

## Prerequisites

- [[persistent-kernel-execution]]
- [[cuda-thread-hierarchy]]

## Sources

- <https://pytorch.org/blog/tlx-ops-bridging-kernel-research-and-real-world-performance/>
