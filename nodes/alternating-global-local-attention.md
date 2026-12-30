---
id: alternating-global-local-attention
title: "Alternating Global and Local Attention"
summary: "A layer schedule that periodically includes full attention among local-window layers trades fewer quadratic layers for direct long-range communication at selected depths."
type: concept
tags: [ml/llm/architecture]
prereqs: [sliding-window-attention]
sources: [https://arxiv.org/abs/2412.13663, https://huggingface.co/blog/modernbert]
status: explained
created: 2026-12-31
updated: 2026-12-31
---

# Alternating Global and Local Attention

## Meaning

Rather than giving every attention layer the same receptive field, an alternating design uses local attention in most layers and full sequence attention in selected layers. The two layers can retain the same basic query-key-value mechanism; the allowed key set differs.

## Mechanism

[[sliding-window-attention]] limits a query to neighboring keys. A stack of purely local layers transmits distant information through successive hops. A global layer instead gives every query access to all permitted keys, so a distant signal can reach that query in one layer. For a bidirectional encoder the global layer can connect both directions; a causal decoder may only connect to earlier positions. The mask definition, not the word global, controls which edges are legal.

For a simple bidirectional encoder with L layers, g global layers, sequence length n, and at most w permitted keys per local query, approximate attention score-pair count per head is g*n^2 + (L-g)*n*w. This omits edges at boundaries, projection and MLP costs, kernel details and tensor shapes. A fixed positive fraction of global layers therefore still has quadratic asymptotic attention work; the saving is a smaller coefficient, not proof of linear complexity.

ModernBERT illustrates this schedule: the authors describe a full-attention layer every third layer and local windows in intervening layers, along with other architecture and implementation changes. Its efficiency results cannot be attributed solely to this schedule without matched ablations.

## Example

Consider six layers, two global and four local, n=1024 and w=128. All-global attention would examine about 6*1024^2 pairs per head. Alternating attention examines roughly 2*1024^2+4*1024*128, or 42% of that count. Actual runtime need not fall proportionally.

## Validation

Inspect masks for both directions, local boundary cases and the actual global-layer schedule. Compare all-local, all-global and periodic variants with the same training and evaluation setup. Test retrieval and long-range dependency quality as well as wall-time, peak memory and sequence length; direct connectivity does not guarantee useful attention weights.

## Prerequisites

- [[sliding-window-attention]]

## Sources

- <https://arxiv.org/abs/2412.13663>
- <https://huggingface.co/blog/modernbert>
