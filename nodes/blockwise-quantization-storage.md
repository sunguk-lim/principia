---
id: blockwise-quantization-storage
title: "Blockwise Quantization Storage"
summary: "Blockwise quantization stores packed low-bit values together with reconstruction metadata, so effective bits per weight exceed the nominal code width."
type: concept
tags: [ml/llm/inference]
prereqs: [post-training-quantization, tensor]
sources: [https://github.com/ggml-org/llama.cpp/blob/master/ggml/src/ggml-common.h]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Blockwise Quantization Storage

## Meaning

A four-bit code does not imply a complete model occupies exactly four bits per weight. Blockwise quantization stores several low-bit values with shared information needed to reconstruct approximate numbers. Effective storage includes those shared fields, tensor-specific precision and container overhead.

## Mechanism

[[post-training-quantization]] replaces trained values with a lower-precision representation. For a block containing N values, let b be bits per packed code and H be metadata bytes per block. Ignoring alignment, block bytes are N×b/8+H, and effective bits per value are b+8H/N. Define the reconstruction rule and metadata layout together; a scale, zero point or minimum is useful only if the runtime interprets it consistently.

The reference ggml layout defines a Q4_0 block with 32 values, 16 code bytes and a two-byte scale. Q4_K uses a larger structure with additional scale/minimum fields. These are distinct concrete layouts, not proof that every format using a Q4 label has identical overhead. Mixed tensor types, trailing dimensions, alignment, headers and tokenizer metadata further change whole-file size. A nominal scheme or preset can select multiple tensor encodings.

Reducing block size can improve local range fitting while increasing metadata overhead. Enlarging it can save metadata while worsening reconstruction on heterogeneous values. Storage, numerical error and executable speed therefore need separate measurements. A compact code still requires a compatible unpacking or low-bit compute path.

## One example

For the documented Q4_0 block, N=32, b=4 and H=2. The code payload is 32×4/8=16 bytes; adding its scale gives 18 bytes. Effective precision is 18×8/32=4.5 bits per value. For 1,024 values in 32 complete blocks, the payload is 32×18=576 bytes rather than the code-only estimate of 512. The additional 64 bytes are required scales, not unexplained extra parameters. This example excludes the outer model container.

## Check your understanding

Does 4.5 effective bits establish the size of every Q4 model? No. Inspect the exact block structure, tensor mix, alignment and container. Sum encoded tensor sizes and compare against file bytes; report resident runtime allocations separately. Primary source layout assertions ground the arithmetic here. They do not certify any publisher's particular file-size comparison or a universal speed gain from smaller blocks.

## Prerequisites

- [[tensor]]

## Sources

- <https://github.com/ggml-org/llama.cpp/blob/master/ggml/src/ggml-common.h>
