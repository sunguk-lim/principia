---
id: gguf
title: "GGUF Model Container"
summary: "GGUF is a self-describing binary tensor-and-metadata container whose numerical tensor encodings and runtime architecture support remain separate compatibility questions."
type: concept
tags: [ml/model-portability]
prereqs: [model-artifact-contract, tensor]
sources: [https://github.com/ggml-org/ggml/blob/master/docs/gguf.md]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# GGUF Model Container

## Meaning

GGUF is a binary container used to distribute tensors and metadata for model inference, especially in the GGML ecosystem. It describes how model data is stored and located. It is not itself a quantization algorithm, a model architecture or a guarantee that every runtime can execute every enclosed model.

## Mechanism

A [[model-artifact-contract]] binds learned data to its interpretation. GGUF supplies a file-level part of that contract: a versioned header, typed key-value metadata, tensor descriptors and aligned tensor data. A [[tensor]] descriptor identifies its name, dimensions, stored type and offset. Metadata can describe architecture parameters and tokenizer information. The runtime uses those records to interpret the data rather than inferring everything from the filename.

Separate three layers. The container specifies serialization. Each tensor's encoding specifies how stored bytes represent numbers, whether full precision or a block-quantized type. The runtime implements architecture operations and compatible arithmetic kernels. A reader can recognize the container while lacking support for a new architecture or encoding. Extensible metadata supports evolution, not automatic execution of every future model.

The specification's naming convention is intended for human recognition and is not perfectly parseable across existing filenames. A suffix may suggest a preset containing multiple tensor types, so inspect actual descriptors. A GGUF file can hold full-precision tensors too; the extension alone says nothing about effective bits per parameter or output quality.

## One example

Imagine two files using the same GGUF container version and the same small architecture. Both describe a tensor with 32 learned values. One stores them as 16-bit values: its tensor payload is 32×2=64 bytes. The other stores a four-bit block with 16 code bytes and a two-byte scale: 18 bytes. Both files also require descriptors, metadata and alignment. The container did not change the learned parameter count; the tensor representation changed its payload and possible reconstruction error. The 46-byte difference is illustrative, not a whole-file size estimate.

## Check your understanding

Does successfully loading the header establish equivalent inference? No. Validate architecture and type support, tokenizer/configuration, file integrity, shapes and output behavior. Measure resident memory and speed independently of file bytes. Retain source and conversion identities for reproducibility. The GGUF specification grounds the serialization structure; any particular model's numerical accuracy remains a separate empirical question.

## Sources

- <https://github.com/ggml-org/ggml/blob/master/docs/gguf.md>
