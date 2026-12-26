---
id: lora
title: LoRA (Low-Rank Adaptation)
summary: LoRA (Low-Rank Adaptation) adapts a large pretrained model to a new task by freezing the original weight matrix W and learning only a small low-rank update ΔW = B·A.
type: concept
tags: [ml/deep-learning]
prereqs: [low-rank-factorization, fine-tuning, transformer-attention]
sources: [arxiv:2106.09685, https://arxiv.org/abs/2312.03732, https://arxiv.org/abs/2404.02948, https://arxiv.org/abs/2310.08659]
status: explained
created: 2026-06-18
updated: 2026-12-27
---

# LoRA (Low-Rank Adaptation)

## Summary

LoRA (Low-Rank Adaptation) adapts a large pretrained model to a new task by
*freezing* the original weight matrix `W` and learning only a small low-rank
update `ΔW = B·A`. At inference the model uses `W + B·A`. Because only `B` and
`A` are trained, the number of trainable parameters drops by orders of magnitude.

## Grounded explanation

The whole idea rests on [[low-rank-factorization]]: instead of updating all `d²`
entries of `W`, LoRA assumes the *change* needed to adapt the model is itself
low-rank, so it represents `ΔW` as `B·A` with a tiny `r`. Training touches only
`2dr` parameters while `W` stays fixed.

Where these weight matrices live inside the model is grounded in
[[transformer-attention]] — the original LoRA study applies updates to attention projection matrices, while later implementations can target other linear layers. [[fine-tuning]] supplies the adaptation objective.

### Rank, scaling, and initialization are different design choices

The rank $r$ limits the number of independent directions in the update to a
particular weight. If the desired change has higher rank, a low-rank product
cannot represent it exactly. This is a capacity constraint, not a claim that
LoRA necessarily fails for domain adaptation: the target layers, task, data,
optimization, and allowed rank all matter.

**Rank-stabilized LoRA (rsLoRA)** changes the usual multiplier $\alpha/r$ to
$\alpha/\sqrt{r}$. With a fixed $\alpha$, multiplying rank by four divides the
original multiplier by four, but divides the new multiplier by only two.
This addresses the attenuation of adapter updates at larger ranks under the
paper's assumptions. It does not remove the rank bound or guarantee better
accuracy. Compare rank and scale sweeps at matched training budgets; larger
unmerged adapters can also cost more to serve.

Initialization is a separate axis. Standard LoRA starts with one zero factor
so the initial effective weight is $W$. **PiSSA** instead factors the dominant
singular components of $W$ into an initial adapter and freezes the complementary
residual, $W_{res}=W-\Delta W_0$. At initialization the sum
$W_{res}+\Delta W_0=W$, but both adapter factors can start nonzero. **LoftQ**
addresses a different problem: when the frozen base is quantized, it chooses a
low-rank initial correction together with the quantized weight to reduce the
initial reconstruction error. It is not simply another name for PiSSA.

Before claiming a variant closes a full fine-tuning gap, compare original and
new-domain quality, initial effective-weight error, learning curves, memory,
and training cost under controlled settings. Check export and reloading:
a variant that changes the frozen residual cannot be treated as an ordinary
zero-initialized adapter over the untouched original base without conversion.

## Prerequisites

- [[low-rank-factorization]]
- [[fine-tuning]]
- [[transformer-attention]]

## Visual

**1 · Symbols** — 🟦 scalar · 🟩 vector · 🟧 matrix

| Symbol | Type | Shape | Meaning |
|--------|------|-------|---------|
| $W$ | 🟧 matrix | $d\times d$ | frozen pretrained weight (never trained) |
| $\Delta W$ | 🟧 matrix | $d\times d$ | the learned update, forced to be low-rank |
| $B$ | 🟧 matrix | $d\times r$ | trainable factor, initialized to $0$ |
| $A$ | 🟧 matrix | $r\times d$ | trainable factor, initialized random |
| $x$ | 🟩 vector | $d$ | input activation |
| $h$ | 🟩 vector | $d$ | output activation |
| $r$ | 🟦 scalar | — | rank of the update; $r \ll d$ |
| $\alpha$ | 🟦 scalar | — | scaling constant (update scaled by $\alpha/r$) |
| $d$ | 🟦 scalar | — | model dimension |

**2 · Equation**

$$\Delta W = B\,A \qquad \text{(the update is low-rank)}$$


$$h = W x + \tfrac{\alpha}{r}\,B\,A\,x \qquad \text{(forward pass — only } B,\,A \text{ are trained)}$$

**3 · Shape**

![LoRA: the effective weight W-prime equals the frozen W plus the low-rank update B times A](lora.svg)

Trainable parameters: $2dr$ (just $B$ and $A$) instead of $d^2$ — $W$ never
moves. At inference the update **can be merged** into the frozen weight as $W' = W + (\alpha/r) B A$, yielding the same linear operation without an extra adapter matrix multiplication. This requires materializing or serving a merged weight for that adapter. An **unmerged** adapter route computes the low-rank update at request time and may add latency, memory traffic, or runtime overhead; the size depends on implementation, batch shape, and adapter switching. A shared base model serving many adapters may deliberately keep them separate to avoid duplicating full merged weights. Benchmark both routes at matched precision and workload rather than assuming zero overhead for every deployment.

## Sources

- arxiv:2106.09685
- [Rank stabilization](https://arxiv.org/abs/2312.03732): rank-dependent adapter scaling.
- [PiSSA](https://arxiv.org/abs/2404.02948): principal-component adapter initialization with a frozen residual.
- [LoftQ](https://arxiv.org/abs/2310.08659): joint quantization and low-rank initialization.
