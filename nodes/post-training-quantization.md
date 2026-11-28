---
id: post-training-quantization
title: Post-Training Quantization
summary: Post-training quantization converts a trained neural network to lower-bit weights, activations, or both without updating learned parameters, then accepts the conversion only if measured task quality stays within a declared tolerance.
type: concept
tags: [ml/llm/inference]
prereqs: [quantization, neural-network, loss-function, tensor]
sources: [https://arxiv.org/abs/2306.00978, https://developer.nvidia.com/blog/model-quantization-post-training-quantization-using-nvidia-model-optimizer/, arxiv:1712.05877, https://docs.pytorch.org/ao/stable/workflows/inference.html, https://arxiv.org/abs/2211.10438]
status: explained
created: 2026-09-02
updated: 2026-11-29
---

# Post-Training Quantization

## Summary

Post-training quantization (PTQ) converts an already trained [[neural-network]] to lower-bit weights, activations, or both without updating its learned parameters. It applies [[quantization]] after training, then accepts the conversion only if the measured task quality remains within an explicit tolerance under the original [[loss-function]] or another task metric.

## Grounded explanation

### The problem PTQ solves

A trained [[neural-network]] stores many parameter values and repeatedly moves them into arithmetic units during inference. Wide values consume memory and transfer bandwidth. Re-training the network in a low-bit representation may recover quality, but it requires training data, compute, and another optimization run. PTQ asks a narrower question:

> Can the fixed trained parameters be mapped to a smaller set of representable values, with no parameter-learning step, while keeping the deployed model's error within a declared budget?

The phrase **post-training** fixes the boundary. Training has already produced the parameters. The conversion may inspect those parameters and may run representative inputs to observe activation ranges, but it does not use [[loss-function]] gradients to update the parameters. If gradients update them to adapt to the low-bit representation, the procedure is no longer PTQ.

### The conversion

PTQ is an application of [[quantization]] to selected [[tensor]]s in the trained network. For one group of real values $x$, choose a scale $s$, map each value to an integer code,

$$q = \operatorname{round}(x/s),$$

and recover the value used by arithmetic as

$$\hat{x} = q s.$$

The scale may be shared by a whole tensor, a channel, or a smaller group. A coarse group stores fewer scales and is simpler to execute, but one large outlier can enlarge $s$ for every value in the group. That spreads the available codes too thinly around the many smaller values. Finer groups isolate outliers and usually reduce error, but store more scale metadata and may have less efficient hardware support.

PTQ therefore makes three coupled choices:

1. **Scope:** quantize weights only, or weights and intermediate activations. Weight-only conversion is simpler because the fixed weights reveal their ranges directly. Activation conversion can reduce more memory traffic, but activation ranges depend on inputs.
2. **Bit width and grouping:** fewer bits save more storage and bandwidth but increase rounding error; finer groups reduce that error but add metadata and execution complexity.
3. **Range selection:** make the scale wide enough to preserve rare extreme values, or deliberately clip extremes so the common values receive finer spacing. Preserving every outlier avoids clipping error but can increase rounding error for most values.

These choices are not interchangeable with the mathematical act of [[quantization]] itself. Quantization defines the mapping. PTQ is the deployment procedure that chooses where and how to apply that mapping to a completed model, then measures whether the converted model is still acceptable.


### Weight-only and joint operand contracts

Weight-only quantization leaves activation values in a wider format while storing selected weights as codes and scale metadata. For a linear map with input x and original weights W, let W-hat be reconstructed low-bit weights. The converted output is W-hat times x. This reduces weight traffic, not necessarily every arithmetic operand or the memory used by activations and cached states. A kernel may reconstruct small weight tiles just before multiplication; storing four-bit weights does not imply native four-bit multiplication. Account for reconstruction, scale loads and supported shapes in the measured benefit.

Joint weight-and-activation quantization additionally reconstructs a low-bit input x-hat. Its output becomes W-hat times x-hat. Write weight error as delta-W and activation error as delta-x. The output error relative to W times x contains three terms: delta-W times x, W times delta-x, and delta-W times delta-x. A successful weight-only experiment therefore says nothing by itself about the activation terms. Input-dependent activation ranges need representative testing; a runtime scale policy and an offline calibrated policy have different costs and failure cases. An outlier can either be clipped or enlarge a shared grid, reducing resolution for other values.

For an invented one-row layer, W=[1,2] and x=[3,0.4] produce 3.8. If W-hat=[1,1.5], weight-only output is 3.6. If the activation grid also reconstructs x-hat=[3,0], the joint output is 3.0. The error increased from -0.2 to -0.8 because the second input disappeared as well as its weight changing. This example fixes the grids for illustration; it is not a calibration recommendation.

Weight-only versus joint is a scope choice, while post-training versus quantization-aware training describes whether parameters learn under the target numerics. These axes are independent: either scope can be prepared after training or used in a compatible training recipe. Record weight, activation, accumulation and output formats separately, including layers that remain wide. Evaluate converted full-model behavior, activation outlier slices and actual executable kernels rather than inferring speed or accuracy from a W/A bit-width label.

### Worked instance

Suppose one trained layer contains the weights

$$x = [-1.0,\ -0.6,\ 0.2,\ 0.9].$$

Use signed 3-bit symmetric codes $q \in [-3,3]$. The largest magnitude is $1.0$, so a scale that covers the full range is

$$s = 1.0/3 \approx 0.333.$$

The stored codes are

$$q = \operatorname{round}(x/s) = [-3,\ -2,\ 1,\ 3],$$

and dequantization gives

$$\hat{x} = [-1.000,\ -0.667,\ 0.333,\ 1.000].$$

The layer has not learned new parameters; the four original values were projected onto a seven-level grid. Their absolute errors are $[0, 0.067, 0.133, 0.100]$. Those local errors do not by themselves decide whether the model is usable: a small perturbation in a sensitive layer can matter more than a larger perturbation elsewhere. PTQ must therefore validate the complete converted network, not merely report average weight error.

### Diagnostics and alternatives

When quality falls, isolate the mechanism before changing the entire recipe:

- compare weight-only conversion with weight-plus-activation conversion;
- restore one layer at a time to the original representation to locate sensitive layers;
- compare per-tensor with finer grouping to test whether outliers are wasting the code range;
- compare clipping and non-clipping ranges to separate clipping error from rounding error;
- inspect several input slices, because activation ranges and model errors can differ by domain.

A mixed representation is a valid outcome: leave sensitive layers wide and quantize the rest. If PTQ still misses the quality target, alternatives are a wider bit width or training that explicitly adapts parameters to simulated quantization. The latter can recover accuracy but gives up PTQ's main advantage—no training pass—and adds data, compute, and optimization risk.

### Validation contract

Choose the acceptance contract before conversion. Keep the original network as the baseline, evaluate both versions on the same representative examples, and compare the original [[loss-function]] plus the deployment metric that users actually experience. Record model size, peak memory, latency, throughput, and any hardware-specific conversion overhead alongside quality. Warm up execution, hold batching and input shapes fixed, and report multiple workload slices rather than one aggregate.

PTQ succeeds only when the lower-bit model meets both sides of the contract: a measured resource improvement and a quality change inside the declared tolerance. A smaller file without faster supported kernels is not an inference win, and a speedup whose quality cost was never measured is not a validated conversion.

Deployment co-design matters: quantized weight bytes, activation format, integer-matrix support, dequantization work, and kernel fusion all influence speed. A smaller checkpoint can save memory yet lose throughput if a device must repeatedly unpack or convert values. Benchmark the actual target kernel with identical model quality and batch shape.

### Distillation after quantization

If conversion loses task quality, a separate training stage can use a higher-precision teacher to guide a quantized student. That is quantization-aware distillation, not pure post-training quantization: gradients update the student or its adapters. Compare equal-bit PTQ, fine-tuning without teacher targets, and distillation with the same data and compute budget. Measure held-out quality, quantization error, memory traffic, and runtime; a smaller loss during training does not establish an inference-speed gain.

## Calibration is a separate evidence boundary

Representative inputs used to choose ranges, clipping or channel scales are calibration data, not proof of generalization. Keep calibration separate from held-out acceptance, and test rare channels, long contexts and shifted domains. Weight-only methods can also need activations: minimizing raw weight error is not the same as minimizing output distortion. For a layer with matrix W and input x, a weight perturbation E changes its exact output by Ex. A weight error of 0.02 on an input of magnitude 10 contributes 0.2, while the same error on magnitude 0.1 contributes 0.002. Correlated contributions can reinforce or cancel.

State weight, activation, accumulation and cache precision separately. Weight-only compression can leave activation arithmetic wide; weight-and-activation conversion has a different input-distribution contract. Calibration statistics, grouping, packed layout and actual kernels must travel with the checkpoint. Evaluate the original and converted networks on untouched examples, including failure slices, and measure the executable deployment rather than only reconstructed weight error. A more sophisticated conversion is not automatically better than a simple equal-bit baseline.

## Prerequisites

- [[quantization]]
- [[neural-network]]
- [[loss-function]]
- [[tensor]]

## Sources

- NVIDIA Technical Blog, “Model Quantization: Post-Training Quantization Using NVIDIA Model Optimizer” — deployment workflow and PTQ configuration choices. The saved Raindrop snapshot supplied metadata only; source-specific claims were not relied on beyond this topic boundary.
- Jacob et al., “Quantization and Training of Neural Networks for Efficient Integer-Arithmetic-Only Inference” (2018), arXiv:1712.05877 — scale and integer-mapping foundation.

- <https://arxiv.org/abs/2306.00978>

- <https://docs.pytorch.org/ao/stable/workflows/inference.html>: distinct weight-only and activation-plus-weight configuration contracts.
- <https://arxiv.org/abs/2211.10438>: activation outliers and joint low-bit conversion.
