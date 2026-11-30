# NF4 Codebook Quantization

## Meaning

NF4 stores each scalar weight as a four-bit index into sixteen nonuniform reconstruction levels. The table is designed around a [[normal-distribution]] reference, not a uniformly spaced integer grid. Four bits select a code; they are not a conventional floating-point sign/exponent/mantissa layout.

## Mechanism

Apply block-wise [[quantization]]. For a nonzero block, divide weights by its absolute maximum a, select nearby table entries and store the indices plus block reconstruction metadata. Reconstruct a value as a times its selected level. Treat an all-zero block separately so normalization does not divide by zero.

NF4 places more levels near the dense center of its normal reference and includes exact zero through its asymmetric arrangement. It is neither a learned vector codebook nor an empirical-quantile fit repeated for every new request. The assumed density and each block’s actual values may differ.

An outlier can enlarge a and compress many other normalized values toward the center. Reconstruction error also interacts with model sensitivity, so a normal-looking histogram cannot establish negligible task-quality loss. Distribution-specific optimality language is not a guarantee for every model or task.

## One example

In a simplified illustration, a block’s absolute maximum is 2. A normalized weight near 0.5 selects a nearby NF4 table level c[j], then reconstructs as 2 times c[j]. It does not reconstruct as an integer code times one uniform step. The sixteen levels fit four-bit indices, but scale metadata means total storage exceeds exactly four bits per weight.

## Check your understanding

Must four-bit stored weights use four-bit arithmetic everywhere? No. An implementation can reconstruct into a higher compute precision. Compare formats at fixed blocks, compute dtype, model and task data; measure reconstruction error, held-out quality, metadata bytes, peak memory and actual runtime separately.
