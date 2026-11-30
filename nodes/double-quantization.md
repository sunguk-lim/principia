---
id: double-quantization
title: "Double Quantization"
summary: "Double quantization compresses block-wise quantization scales with a second quantizer, reducing metadata storage while adding a second reconstruction error."
type: concept
tags: [ml/llm/inference]
prereqs: [quantization]
sources: [https://arxiv.org/html/2305.14314, https://huggingface.co/docs/transformers/quantization/bitsandbytes]
status: explained
created: 2026-12-01
updated: 2026-12-01
---

# Double Quantization

## Meaning

A quantized tensor stores more than low-bit weight codes: it also needs scales or other reconstruction constants. Double quantization applies another [[quantization]] stage to those constants. It is metadata compression, not simply applying the same four-bit weight rounding twice.

## Mechanism

Suppose each block of B weights shares a 32-bit scale. The scale alone costs 32/B bits per weight. Smaller blocks can improve the first quantizer’s fit while increasing this overhead. Encode the scale values with a second low-bit quantizer and retain the second level’s reconstruction information. Reconstruct the scales first, then use them to reconstruct weight values.

QLoRA describes centering the first-level scale values and encoding them with an eight-bit representation, with a second-level 32-bit constant for each group of 256 scales. Exact layouts, offsets, code tables and padding are implementation-specific; inspect the representation actually used. Its memory saving is conditional on the block sizes and accounting convention, not a constant for every quantized model.

## One example

With B=64 and one 32-bit scale per block, the first-level metadata costs 32/64=0.5 bits per weight. Replacing each scale by an eight-bit code and adding one 32-bit constant per 256 such codes costs

$$8/64 + 32/(64\cdot256) = 0.126953125$$

bits per weight, before offsets, padding and other fixed overhead. The reduction is approximately 0.373 bits per weight under these assumptions. For four-bit weight codes, these scale terms change the idealized total from 4.5 to about 4.127 bits per weight. This arithmetic is not a promise about total process memory, which also includes activations, other tensors and runtime buffers.

## Error and validation

If a weight reconstruction is a times c[j] and the reconstructed scale is a+e, the additional weight error is e times c[j], on top of the original code-selection error. Thus a second quantizer can save memory while changing numerics. A reported negligible task difference in one experiment is not a universal zero-error guarantee.

Compare single- and double-quantized metadata with the same base codes, hardware and compute dtype. Record actual serialized size, peak allocated and reserved memory, scale error, held-out quality and latency. Does smaller metadata necessarily make the deployed kernel faster? No. Reconstruction overhead, memory traffic and supported kernels determine the realized trade-off.
