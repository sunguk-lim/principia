# Double Quantization

## Meaning

Double quantization compresses the reconstruction constants of a first quantizer. Low-bit weights still need scales, and those scales can become substantial metadata when blocks are small. The second stage reduces that overhead; it is not simply rounding the same weights twice.

## Mechanism

In [[quantization]], each block of B weights may share a 32-bit scale. That costs 32/B bits per weight in addition to the weight codes. Encode those scale values at lower precision and retain a second level of reconstruction information. Decode the scale first, then use it to reconstruct the weights.

QLoRA describes centering scales, using eight-bit scale codes and sharing a second-level 32-bit constant across 256 scales. Actual layouts also have offsets, padding or fixed metadata. Read the deployed representation rather than assuming the paper’s idealized accounting is total process memory.

## One example

With 64 weights per first-level block, original scale overhead is 32/64=0.5 bits per weight. Eight-bit scale codes plus one 32-bit constant per 256 scales cost 8/64+32/(64×256), approximately 0.127 bits per weight. This saves about 0.373 bits under those assumptions. Four-bit codes plus these scale terms change an idealized total from 4.5 to roughly 4.127 bits, not from four bits to an impossible zero-overhead representation.

## Check your understanding

Can scale compression add numerical error? Yes. If the correct reconstruction is a times c and the reconstructed scale differs by e, its added weight error is e times c, before considering other errors. Compare single- and double-quantized metadata at matched codes, hardware and compute precision. Measure serialized size, peak memory, task quality and runtime. Smaller metadata does not guarantee a faster kernel, and an observed small quality difference does not prove zero error.
