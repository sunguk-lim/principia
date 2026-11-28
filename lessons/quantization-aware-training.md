# Quantization-Aware Training

## Meaning

Quantization-aware training teaches a model under simulated low-bit numerical effects before converting it to a deployed quantized representation. It differs from converting fixed parameters after training: the model can change its learned parameters in response to the simulated errors.

## Mechanism

Prepare selected operations with fake quantization. For each selected value, divide by a positive scale, round to a code, limit it to the allowed range and reconstruct a value on the grid. The returned tensor can still be stored in floating point. Low-bit numerical values and low-bit physical storage are different properties.

Training keeps parameters that can accumulate small updates and uses an approximate backward rule, such as a straight-through estimator, through rounding. After training, convert the simulated operations to actual supported low-bit operators. Match grid choices, grouping, clipping and operation boundaries between training and deployment; a fake-quantized graph is not itself evidence that a converted kernel behaves identically.

## One example

Take weight 0.62, input 2 and scale 0.25. Rounding 0.62 divided by 0.25 gives code 2, reconstructed as 0.5; output is 1.0. For target 1.5 and half-squared-error loss, an identity straight-through backward rule gives weight gradient -1. A learning rate of 0.1 updates the retained weight to 0.72. Its next code is 3, reconstructed as 0.75, so output becomes 1.5. This is a mechanism demonstration, not a general accuracy promise.

## Check your understanding

Does simulating four-bit values make training memory four-bit? No. Validate the original, fake-quantized and converted models separately. Compare held-out quality, deployment memory and actual latency, and account separately for added training cost. Successful simulation does not establish kernel compatibility or universal recovery of accuracy.
