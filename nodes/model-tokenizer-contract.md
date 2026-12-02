---
id: model-tokenizer-contract
title: "Model–Tokenizer Compatibility Contract"
summary: "A model–tokenizer compatibility contract binds vocabulary IDs, preprocessing, special tokens and prompt rendering to the checkpoint that learned their meaning."
type: concept
tags: [ml/llm/inference]
prereqs: [subword-tokenization, embedding, causal-language-model-training]
sources: [https://huggingface.co/docs/transformers/main/en/main_classes/tokenizer, https://huggingface.co/docs/transformers/main/en/chat_templating]
status: explained
created: 2026-12-03
updated: 2026-12-03
---

# Model–Tokenizer Compatibility Contract

## Meaning

A tokenizer and checkpoint are compatible only when their token identities and input conventions match the model's learned interface. Matching vocabulary size or model-family labels is not enough. The contract includes normalization, segmentation, ID mapping, special tokens and conversation rendering as well as output decoding.

## Mechanism

[[subword-tokenization]] maps text pieces to integer IDs. An [[embedding]] table associates each input ID with a learned vector, and an output row supplies the score for that same token identity in [[causal-language-model-training]]. The number of rows can match while their meanings differ. Replacing a vocabulary without the corresponding learned mapping changes the effective input/output semantics.

Pin tokenizer files and model revision together. Check normalization and byte handling, token-to-ID mapping, padding and stop IDs, vocabulary extensions, truncation policy and any chat template. Two models adapted from the same base can expect different role delimiters. Templates may already add beginning/end markers; adding them a second time changes the actual input. A new vocabulary entry also requires appropriately sized model rows and suitable training or initialization; registering a string alone does not teach its meaning.

A text round trip is necessary for many uses but insufficient for model compatibility: two tokenizers can decode their own IDs back to the original text while assigning different IDs to every piece. Test the actual rendered token sequence and model behavior, not just restored text.

## One example

In an invented vocabulary A, ID 2 means red and ID 3 means blue. Vocabulary B swaps them but keeps the same size. Encoding red with B sends ID 3, which the unchanged checkpoint associates with blue. Decoding that ID with B returns red, so a local encode/decode round-trip test passes while the model received the wrong learned representation. Likewise, an end marker assigned to an ordinary piece can terminate generation early even though all IDs fit the matrix dimensions.

## Check your understanding

Can two contrastive score vectors be subtracted because their lengths match? No: entries must refer to the same next-token events, and their conditioned histories must implement the intended algorithm. Test representative bytes, special-token sequences, prompts, stopping and cached-versus-uncached output. Transformers documents token-ID handling and model-specific chat templates; those interfaces ground the compatibility checks without proving every third-party artifact is correctly packaged.

## Sources

- <https://huggingface.co/docs/transformers/main/en/main_classes/tokenizer>
- <https://huggingface.co/docs/transformers/main/en/chat_templating>
