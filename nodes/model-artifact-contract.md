---
id: model-artifact-contract
title: "Model Artifact Contract"
summary: "A model artifact contract binds checkpoint identity, configuration, preprocessing, numerical encoding and executable compatibility instead of treating a filename as a complete specification."
type: concept
tags: [ml/model-portability]
prereqs: [neural-network, subword-tokenization, post-training-quantization, tensor]
sources: [https://huggingface.co/docs/hub/model-cards, https://github.com/ggml-org/ggml/blob/master/docs/gguf.md]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Model Artifact Contract

## Meaning

A model download is a collection of learned values and interpretation rules, not just a name ending in a parameter count. A model artifact contract records which checkpoint was obtained, how it was transformed and what a runtime must know to execute it consistently. Human-readable labels help discovery; they do not replace that contract.

## Mechanism

For a [[neural-network]], bind an immutable source revision and file hashes to architecture/configuration, tensor names, shapes and numeric types. Record preprocessing and the [[subword-tokenization]] vocabulary, special tokens and rendering rules. Include the training variant, permitted use/license information and any [[post-training-quantization]] recipe or calibration identity required to interpret the converted weights. A model card documents origin and limitations; its presence alone does not verify every statement in it.

Keep identity, compatibility and performance separate. A matching hash establishes the same bytes as the trusted reference, not that the reference is safe or accurate. A runtime recognizing a file header does not prove support for every architecture or tensor encoding in that file. A successful load does not prove equivalence after conversion or adequate task quality.

Names may encode family, release, instruction adaptation and numerical encoding, but conventions differ. GGUF's specification explicitly describes filenames as human-oriented rather than perfectly parseable in the field. Derive actionable dimensions and types from authoritative metadata and inspect inconsistencies rather than guessing from a suffix.

## One example

Two invented files both contain the label Model-R-8B. File A is revision 7 in full precision with tokenizer revision 3. File B is a converted low-bit checkpoint based on revision 6 with tokenizer revision 2. Equal family and rounded parameter count do not make them interchangeable. A deployment record should distinguish all four source/transform identities and check the runtime accepts B's tensor types before testing representative outputs. Renaming B cannot upgrade its weights or tokenizer.

## Check your understanding

Is the smaller file necessarily faster? No. Packing, reconstruction, kernels, context and quality all matter. Validate hashes and configuration, exact tokenizer rendering, load compatibility, deterministic smoke outputs and held-out task quality. Preserve source revision and conversion evidence so a later mismatch can be diagnosed. A filename is a clue; the contract is the evidence needed to reproduce and review the deployment.

## Prerequisites

- [[tensor]]

## Sources

- <https://huggingface.co/docs/hub/model-cards>
- <https://github.com/ggml-org/ggml/blob/master/docs/gguf.md>
