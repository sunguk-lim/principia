---
id: attention-time-series-classification
title: "Attention-Based Time-Series Classification"
summary: "Attention-based time-series classification mixes information across observed time steps and aggregates it into a representation for a whole-series label."
type: concept
tags: [ml/deep-learning]
prereqs: [transformer-attention, neural-network, temporal-data-leakage, positional-encoding]
sources: [https://keras.io/examples/timeseries/timeseries_classification_transformer/, https://keras.io/api/layers/attention_layers/multi_head_attention/]
status: explained
created: 2026-11-30
updated: 2026-11-30
---

# Attention-Based Time-Series Classification

## Meaning

Attention-based time-series classification predicts a label for an observed sequence by letting time-step representations exchange information before aggregation. Classification of a complete recorded window differs from forecasting future samples: later positions inside an already observed window need not be hidden, but observations beyond the decision time must remain unavailable.

## Mechanism

Represent a batch by B sequences, each with T time steps and F measured features, giving input shape B by T by F. A [[neural-network]] projects and transforms these measurements. [[transformer-attention]] computes data-dependent mixtures across positions; a feed-forward transformation refines each position. A pooling operation reduces the time axis, for example by averaging the T output representations, and a classification head predicts the sequence label.

The Keras primary example stacks attention and feed-forward blocks and then uses global average pooling. This is one concrete construction, not a claim that every time-series classifier requires a Transformer. If temporal order matters, provide [[positional-encoding]] or another explicit order-sensitive mechanism. Attention followed by order-invariant pooling without position or order features can miss the distinction between differently ordered samples with the same values. Do not infer order sensitivity merely from an array's storage order.

For variable-length sequences, exclude padding in attention and in the final aggregation. Masking only the attention scores does not automatically make an ordinary average ignore padded outputs. Fitting normalization or splitting overlapping windows must respect [[temporal-data-leakage]] and the deployment unit, such as subject or recording session.

## One example

Suppose an invented window yields three two-feature representations [2,0], [0,4] and [4,2]. Average pooling gives [(2+0+4)/3,(0+4+2)/3]=[2,2]. A fourth padded zero vector would incorrectly change the average to [1.5,1.5] if included. The attention encoder can make those representations depend on other observed steps, but the final pooling contract still controls which positions contribute.

## Check your understanding

Does a large attention weight identify a causal time point? No. It is an internal mixing coefficient, not a causal intervention. Compare with simple summary-feature, recurrent and convolutional baselines under matched splits and tuning. Measure class-sensitive errors, shifted subjects, window lengths, missing data, memory and latency. Ordinary dense attention has pairwise sequence-length cost, so longer windows can change feasibility without improving useful classification.

## Prerequisites

- [[transformer-attention]]
- [[neural-network]]
- [[temporal-data-leakage]]
- [[positional-encoding]]

## Sources

- <https://keras.io/examples/timeseries/timeseries_classification_transformer/>
- <https://keras.io/api/layers/attention_layers/multi_head_attention/>
