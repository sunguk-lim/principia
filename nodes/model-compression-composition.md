---
id: model-compression-composition
title: "Composition of Model Compression Methods"
summary: "Model compression composition sequences compatible representation and training changes while measuring their interactions rather than multiplying isolated savings."
type: concept
tags: [ml/model-optimization]
prereqs: [post-training-quantization, knowledge-distillation]
sources: [https://github.com/NVIDIA/Model-Optimizer]
status: explained
created: 2026-12-02
updated: 2026-12-02
---

# Composition of Model Compression Methods

## Meaning

Model compression composition sequences compatible representation and training changes while measuring their interactions rather than multiplying isolated savings.

## Mechanism

[[post-training-quantization]] changes the numerical representation of an already trained model without updating learned parameters. [[knowledge-distillation]] trains a student from teacher behavior. Applying them in sequence creates a new pipeline whose quality and resource use must be measured jointly; neither isolated result predicts the composition.

Order matters. A distilled student has different weights and activation statistics from its teacher, so calibration should reflect the student actually being converted. Quantizing first and then training with teacher guidance is a different recipe: the training must account for the low-precision representation. Structural size changes, if introduced, must also produce shapes the target kernels can exploit. A library offering several techniques establishes available operations, not universal compatibility or multiplicative speedup.

## One example

Suppose the original uses 100 memory units, a student 60, and quantizing that student yields 25 including metadata. Its observed combined saving is100/25=4 times. Multiplying a separately measured teacher quantization ratio by100/60 would mix different objects. Likewise, two isolated quality drops of 2 percentage points need not become 4 when combined; their errors can interact.

## Validation and check

How should the composition be evaluated? Compare the original, each isolated method and supported orders under matched data and training budgets. Recalibrate each resulting artifact as required, test held-out quality and rare slices, and benchmark the exported executable on target hardware. Include search/training cost, unsupported operations and conversion overhead; a smaller checkpoint can still run more slowly.

## Prerequisites

- [[post-training-quantization]]
- [[knowledge-distillation]]

## Sources

- <https://github.com/NVIDIA/Model-Optimizer>
