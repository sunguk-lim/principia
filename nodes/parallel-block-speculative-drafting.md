---
id: parallel-block-speculative-drafting
title: "Parallel Block Speculative Drafting"
summary: "A conditional block drafter predicts several future positions in one pass, reducing draft serial work while target verification and inter-token dependence determine useful progress."
type: concept
tags: [ml/llm/inference]
prereqs: [block-diffusion-language-model, speculative-decoding]
sources: [https://arxiv.org/abs/2602.06036, https://arxiv.org/abs/2607.06763]
status: explained
created: 2026-12-31
updated: 2026-12-31
---

# Parallel Block Speculative Drafting

## Meaning

A traditional draft decoder in [[speculative-decoding]] proposes a chain one token at a time. A parallel block drafter instead predicts a set of future positions together. The target remains authoritative: draft outputs are tentative, not an alternative model output contract.

## Mechanism

A [[block-diffusion-language-model]] can denoise masked positions jointly. DFlash specializes the idea for drafting: a lightweight adapter consumes a block with masked future positions, conditioned on hidden features from the target model's already processed context, then predicts multiple token candidates in one forward pass. It avoids running a small autoregressive model separately at every proposed position. The paper describes target-feature injection into draft-layer attention state; that is not a claim that the target's own KV cache is interchangeable with the draft's.

Conditioning every position on the same prefix does not make future sampled tokens conditionally coherent. Write p_j(v | h) for the position-j marginal given fixed accepted history h. A factorized approximation to a k-token proposal is the product of these marginals. The target joint distribution uses conditionals that depend on the intervening selected tokens. The distinction is especially important when more than one continuation is plausible. A draft can propose a syntactically inconsistent combination that individually scores well. Later chain positions are wasted if the first mismatch prevents accepting them.

The cost objective is useful emitted tokens per wall-clock time. If one cycle takes time D to draft and V to verify, plus overhead O, and emits A accepted or target-correction tokens, mean time per emitted token over many cycles is approximately (D + V + O)/E[A] under a stable workload. Increasing the block length can decrease draft overhead per proposal while increasing verification work and reducing later acceptance. Target verification must use the sampling rule appropriate to the proposal mechanism, not assume factorized marginals are target conditionals.

## Example

After an accepted prefix, a drafter assigns plausible continuations “New York” and “San Francisco.” Position-wise top candidates can create “New Francisco”; both tokens are plausible marginals but the combination need not be a plausible conditional sequence. Verification can reject that combination. A learned conditional proposal selector or an explicitly budgeted tree can prefer coherent chains, but adds cost and may need different verification state handling.

## Validation

Compare a fixed target and precision with ordinary decoding, serial speculation and parallel drafting at matched sampling contracts. Measure wall time, draft and verify latency, accepted-length distribution, output agreement, memory and batch throughput. Evaluate varied prompts, block lengths, context and concurrency. Neither a higher proposed-token rate nor an isolated result on one accelerator establishes serving goodput.

## Prerequisites

- [[block-diffusion-language-model]]
- [[speculative-decoding]]

## Sources

- <https://arxiv.org/abs/2602.06036>
- <https://arxiv.org/abs/2607.06763>
