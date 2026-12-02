---
id: sensitivity-aware-mixed-precision-quantization
title: "Sensitivity-Aware Mixed-Precision Quantization"
summary: "Sensitivity-aware mixed-precision quantization allocates different numerical widths across model components under measured quality and executable resource constraints."
type: concept
tags: [ml/llm/inference]
prereqs: [post-training-quantization, quality-cost-model-selection, tensor]
sources: [https://arxiv.org/abs/1911.03852, https://unsloth.ai/docs/basics/dynamic-3.0-ggufs.md]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Sensitivity-Aware Mixed-Precision Quantization

## Meaning

Mixed-precision quantization assigns different numerical representations to different model components. Sensitivity-aware allocation spends scarce precision where reducing it would harm the chosen objective most. It is a budget allocation problem, not a promise that every weight can be rounded equally or that precision changes dynamically during inference.

## Mechanism

Start with candidate representations supported by the intended runtime. [[post-training-quantization]] supplies converted weights and their reconstruction behavior. Estimate the effect of each component's conversion using representative inputs and a stated quality proxy: output discrepancy, held-out task loss or a justified sensitivity estimate. HAWQ-V2 uses second-order sensitivity information and a Pareto-based precision selection method; other recipes can use different signals.

Use [[quality-cost-model-selection]] to choose a complete assignment under storage, memory, latency and quality constraints. Local sensitivity estimates help prioritize search but do not fully capture interactions between simultaneously quantized layers. Re-evaluate the complete converted model. Counting only weight bits misses scale metadata, high-precision exceptions and kernel conversion overhead.

This differs from simply rescaling channels before quantizing them at a common target width. It also differs from using wide arithmetic while storing all weights at one low precision. Declare storage, activation, accumulation and cache formats separately. A precomputed tensor assignment is static at inference even if its product name contains the word dynamic.

## One example

Two invented components each contain one million values. At four bits their code storage is 0.5 MB each; at eight bits it is 1 MB each. A 1.5 MB code budget permits one four-bit and one eight-bit component, not two eight-bit components. On a calibration proxy, converting A to four bits adds 0.08 loss while converting B adds 0.01. Keeping A at eight bits and B at four is the plausible allocation, but the full-model combination still needs independent validation. These toy losses and decimal storage values omit metadata and are not published benchmark results.

## Check your understanding

Does extra precision guarantee faster or better deployment? No. Test held-out tasks, rare behaviors, conversion consistency, actual bytes and target-kernel latency against equal-budget uniform baselines. Vendor methodology can explain an assignment without independently proving its comparative accuracy claims. Preserve calibration provenance and the exact tensor/type map; a naming suffix alone cannot reproduce the allocation.

## Prerequisites

- [[tensor]]

## Sources

- <https://arxiv.org/abs/1911.03852>
- <https://unsloth.ai/docs/basics/dynamic-3.0-ggufs.md>
