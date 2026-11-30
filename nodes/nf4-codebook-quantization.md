---
id: nf4-codebook-quantization
title: "NF4 Codebook Quantization"
summary: "NF4 codebook quantization stores each normalized scalar weight as a four-bit index into a fixed nonuniform table designed around a normal-distribution reference."
type: concept
tags: [ml/llm/inference]
prereqs: [quantization, normal-distribution]
sources: [https://arxiv.org/html/2305.14314, https://huggingface.co/docs/transformers/quantization/bitsandbytes]
status: explained
created: 2026-12-01
updated: 2026-12-01
---

# NF4 Codebook Quantization

## Meaning

NormalFloat 4, or NF4, represents a scalar weight by one of sixteen nonuniform reconstruction levels. Its four stored bits identify a table entry; they are not an ordinary IEEE-style sign/exponent/mantissa layout. The reference table is designed using a [[normal-distribution]] rather than equally spaced integer levels.

## Mechanism

Start with block-wise [[quantization]]. For a nonzero block, compute its absolute maximum a, normalize each weight w by a and map the normalized scalar to a nearby table value c[j]. Store the four-bit index j and enough block metadata to reconstruct approximately as a times c[j]. Handle an all-zero block explicitly rather than divide by zero.

NF4 allocates more reconstruction levels around the dense center of a normal reference distribution and fewer in the tails. The QLoRA construction also includes an exact zero by using an asymmetric arrangement of positive and negative levels. It is not the same as learning a vector codebook from training examples, nor is it a fresh empirical-quantile fit for each inference request.

The block’s distribution and scale still matter. An outlier increases a and can compress many other values toward central levels. Weight blocks need not actually follow the assumed reference, and quantized model quality depends on downstream sensitivity as well as scalar reconstruction error. Do not turn the paper’s distribution-specific optimality language into a claim that NF4 minimizes every model’s task loss.

## One example

For a deliberately simplified illustration, a block has absolute maximum 2 and a normalized weight is near 0.5. The stored index selects the table level c[j] nearest that normalized value; reconstruction is 2 times c[j], not an integer code multiplied by one uniform step. Four bits select among sixteen levels, but block scales add storage. The example explains the lookup and rescaling, not the exact NF4 table or an accuracy prediction.

Low-bit storage also does not require all arithmetic to execute natively at four bits. QLoRA-style implementations can reconstruct weights into a higher compute precision while retaining compact storage.

## Validation and check

Compare NF4 with uniform integer and other low-bit formats using identical blocks, compute precision, model and task data. Measure reconstruction error, outlier slices, held-out quality, metadata bytes, peak memory and runtime. Does a normal weight histogram prove negligible quality loss? No: block normalization, task sensitivity and kernel behavior remain separate checks.
