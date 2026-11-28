---
id: quantization-aware-training
title: "Quantization-Aware Training"
summary: "Quantization-aware training optimizes model parameters while simulating the intended low-bit forward numerics, then separately converts and validates the deployed representation."
type: concept
tags: [ml/training]
prereqs: [quantization, neural-network, straight-through-estimator]
sources: [https://docs.pytorch.org/ao/stable/workflows/qat.html, https://arxiv.org/abs/1712.05877]
status: explained
created: 2026-11-29
updated: 2026-11-29
---

# Quantization-Aware Training

## Meaning

Quantization-aware training (QAT) adapts a [[neural-network]] to the numerical errors of its intended low-bit representation during optimization. It is not merely saving a completed floating-point model in a smaller file. The training forward pass simulates selected [[quantization]] boundaries; deployment conversion later produces the actual low-bit storage and supported execution.

## Mechanism

For a scalar x, positive scale s, integer zero point z and allowed integer codes from q_min through q_max, define

$$q=\operatorname{clamp}(\operatorname{round}(x/s)+z,q_{min},q_{max}),\qquad \hat{x}=s(q-z).$$

Clamp limits a code to the permitted interval. Fake quantization returns the reconstructed value x-hat in a floating-point tensor. The numerical values lie on the chosen grid, but their storage need not use fewer bits during training. The parameters being optimized can therefore retain small updates that would disappear if rounded after every update.

Rounding cannot supply a useful ordinary local derivative. A [[straight-through-estimator]] or another declared approximation supplies the backward signal. A training recipe must specify both halves: matching forward numerics does not uniquely determine the gradient rule. Scales may be observed or learned according to the method; their grouping, clipping and update schedule must match the intended conversion.

The workflow has three boundaries: prepare the graph with simulated quantization, train the selected parameters under that simulation, then convert to executable quantized operators. Placement matters. Simulating every intermediate result when deployment quantizes only the output of a fused operation teaches a different numerical problem.

## Worked example

Take one weight w=0.62, input 2, target output 1.5, scale 0.25 and symmetric codes -3 through 3. Fake quantization rounds 0.62/0.25=2.48 to code 2 and reconstructs 0.5. The forward output is 1.0. With loss (output-target)^2/2, an identity STE gives a weight gradient (1.0-1.5)*2=-1. A learning rate of 0.1 updates the retained weight to 0.72. Its next code is round(2.88)=3, reconstructing 0.75 and producing the target 1.5. This toy update illustrates adaptation across a grid boundary, not an accuracy guarantee.

## Validation and alternatives

Compare the original model, post-training conversion without learning, the fake-quantized trained graph and the converted model on the same held-out inputs. The fake and converted paths can diverge through rounding, operator fusion, clipping, excluded layers or unsupported kernels. Check those discrepancies before interpreting task scores. Measure deployed memory, latency and quality separately from training memory and cost. More training data or computation can help, but QAT does not guarantee recovery of every low-bit error. Freezing a low-bit base while learning an adapter is not automatically QAT unless the intended forward quantization effects are part of that training contract.

## Check

Does fake quantization imply that training weights occupy four bits? No. Simulated low-bit values and physical storage are separate choices.

## Sources

- <https://docs.pytorch.org/ao/stable/workflows/qat.html>: fake-quantized preparation, training and conversion.
- <https://arxiv.org/abs/1712.05877>: co-design of simulated training numerics and integer inference boundaries.
