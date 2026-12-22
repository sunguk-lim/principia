---
id: bleu
title: BLEU
summary: BLEU combines clipped n-gram precision with a brevity penalty to compare generated text with reference wording at a declared corpus and tokenization boundary.
type: concept
tags: [ml/evaluation]
prereqs: [word-ngram-features, logarithm, measurement]
sources: [https://aclanthology.org/P02-1040/, https://github.com/mjpost/sacrebleu]
status: explained
created: 2026-12-22
updated: 2026-12-22
---

# BLEU

## Meaning

BLEU is a reference-based text-generation measure originally developed for translation. It measures overlap with acceptable reference wording, not factual accuracy or the probability that a response is correct. Several different correct phrasings can receive different scores.

## Mechanism

Use [[word-ngram-features]] to count contiguous token sequences of each selected order. Clip a candidate n-gram's match count to the maximum count found in any corresponding reference, so repeating one matching word cannot earn unlimited credit. For each order, aggregate matched counts and candidate counts across the declared corpus before dividing to obtain modified precision p_n.

Combine those precisions with a weighted geometric mean: exp(sum_n w_n log p_n), with weights summing to one. The [[logarithm]] expresses the product stably. Multiply by a brevity penalty: one when candidate corpus length c exceeds effective reference length r, otherwise exp(1-r/c), for c greater than zero. Reference-length selection, tokenization, smoothing, maximum order and empty-input handling are part of the metric contract. A zero unsmoothed precision can zero the whole product.

## One example

Consider a one-order illustration with reference “red fox runs” and candidate “red red red.” Clipped unigram matches equal one, not three, so precision is 1/3. Candidate “red fox” has unigram precision one but is shorter: with c=2 and r=3 its penalty is exp(-0.5), approximately 0.607. These are explicitly unigram illustrations, not default four-order corpus BLEU results.

## Validation and check

Corpus BLEU is not the arithmetic average of sentence BLEU: aggregate counts and length terms according to the implementation. [[measurement]] requires the same data, references and preprocessing when comparing systems. Record a reproducibility signature, preserve failed/empty outputs and quantify comparison uncertainty at the correct sampling unit. More references change matching opportunities and therefore the experiment.

BLEU can penalize a good paraphrase and reward an incorrect sentence sharing words with a reference. Pair it with task-specific correctness, human review or another justified measure rather than use it as a universal release gate. **Check:** Does a high BLEU score establish that a reported number is supported by evidence? No; overlap does not verify the number's meaning or source.

## Sources

- <https://aclanthology.org/P02-1040/>
- <https://github.com/mjpost/sacrebleu>
