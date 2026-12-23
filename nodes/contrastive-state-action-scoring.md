---
id: contrastive-state-action-scoring
title: Contrastive State-Action Scoring
summary: Contrastive state-action scoring ranks a supplied action set by comparing separately learned state and action embeddings, allowing reusable action representations to be cached.
type: concept
tags: [ml/agents]
prereqs: [supervised-contrastive-learning, cosine-similarity, decision-score-action-gate]
sources: [https://github.com/Contrastive-LM/CLM, https://huggingface.co/Contrastive-LM/CLM-v0.1-8B, https://docs.nvidia.com/nemo/automodel/model-coverage/decision-models/contrastive-lm/CLM-v0.1-8B]
status: explained
created: 2026-12-24
updated: 2026-12-24
---

# Contrastive State-Action Scoring

## Meaning

A bounded decision can be formulated as retrieval: given state $s$, question $q$, and a supplied set of actions $A$, rank the actions instead of producing a free-form sequence. A state encoder represents the current context and question; a separate action encoder represents each candidate. The learned score is a compatibility judgment, not an action or proof that the desired action is in $A$.

## Mechanism

Let $u=f(s,q)$ and $v_i=g(a_i)$ be normalized vectors. An action's logit is $z_i=u^	op v_i/	au$, with temperature $	au>0$. For normalized vectors the dot product equals [[cosine-similarity]]. Applying softmax across the declared candidates produces $p_i=exp(z_i)/sum_{jin A}exp(z_j)$. The normalization is conditional on the candidate set.

A contrastive objective rewards matching state-action pairs while penalizing mismatches; [[supervised-contrastive-learning]] supplies the positive/negative learning mechanism. CLM's released model uses two projection heads on a frozen encoder with a bidirectional InfoNCE objective. The separation means action vectors can be computed once and reused across states while their encoding and weights stay unchanged. For a fixed set of $K$ actions and $N$ states, this permits $K$ action encodings plus $N$ state encodings instead of repeating every action encoding for every state; similarity scoring still scales with the candidate count and comparisons still cost memory bandwidth.

## Worked example

For a fictional scheduler selecting among run, wait, and ask, suppose temperature-scaled logits are $2,1,0$. The normalized scores are about $0.665,0.245,0.090$. If an unavailable fourth option with logit $2$ is inserted, the first score becomes about $0.399$ while its own logit stays at $2$. A high score in the original set does not establish calibrated absolute correctness. Missing options, paraphrases and candidate-set changes can affect the decision. A separate [[decision-score-action-gate]] validates eligibility, uncertainty and authorization before execution.

## Boundaries and validation

Pin encoder, tokenizer, action projection, action text and preprocessing as cache dependencies. Recompute cached action vectors when those dependencies change. Separate cold and warm timings, state encoding, action encoding, similarity and network time. Test varied candidate counts, previously unseen actions, hard negatives, omitted correct actions, calibration and abstention at matched task quality. Compare with a conventional classifier, fixed-choice generation and a joint state-action scorer under the same workload; precomputing embeddings does not guarantee a portable speedup. A dual-encoder can also miss dependencies that require joint reasoning over alternatives.

## Prerequisites

- [[supervised-contrastive-learning]]
- [[cosine-similarity]]
- [[decision-score-action-gate]]

## Sources

- [Contrastive Language Models implementation](https://github.com/Contrastive-LM/CLM): released scoring and independent representation reuse.
- [CLM-v0.1-8B model card](https://huggingface.co/Contrastive-LM/CLM-v0.1-8B): encoder, projection heads, contrastive training, and task-specific verifier caveats.
- [NVIDIA NeMo AutoModel CLM recipe](https://docs.nvidia.com/nemo/automodel/model-coverage/decision-models/contrastive-lm/CLM-v0.1-8B): representation and cache compatibility with a frozen encoder.
