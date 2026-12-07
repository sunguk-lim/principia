---
id: tokenizer-aware-grammar-matching
title: "Tokenizer-Aware Grammar Matching"
summary: "Tokenizer-aware grammar matching advances a grammar with the actual text or bytes represented by each vocabulary token rather than treating tokens as complete words."
type: concept
tags: [ml/llm/inference]
prereqs: [structured-output, model-tokenizer-contract]
sources: [https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/start/workflow_of_xgrammar.md]
status: explained
created: 2026-12-08
updated: 2026-12-08
---

# Tokenizer-Aware Grammar Matching

## Meaning

A language grammar describes permitted text; a model chooses vocabulary tokens. **Tokenizer-aware matching** connects those two representations so every admitted token continues a valid generated prefix. Testing whether a whole word appears on an allowlist is not enough.

## Mechanism

[[structured-output]] supplies prefix-dependent token masking. [[subword-tokenization]] explains why token boundaries need not coincide with words, punctuation or grammar boundaries. A candidate token may contain several characters that advance several grammar steps, or only the beginning of a required string. The matcher must evaluate its decoded continuation under the actual tokenizer representation and current parser state.

Consider an illustrative grammar accepting exactly `{"status":"open"}` or `{"status":"closed"}`. After the prefix `{"status":"cl`, a token containing `osed"}` can finish the second form. A token containing `ose` remains a valid partial continuation, but `oser` cannot reach either permitted value and must be rejected. After the first choice, the same token has a different status: legality depends on the whole accepted prefix, not its spelling in isolation. These invented vocabulary pieces illustrate boundaries; they are not claims about one production tokenizer.

The tokenizer contract includes vocabulary identity, byte/string conversion, special stopping tokens and the size of the model's score vector. A padded model output vocabulary can be larger than the tokenizer's defined vocabulary. Match the mask to the actual score dimension and reject unsupported entries rather than silently shifting rows or token IDs.

## Validation and boundaries

Exercise quoted strings, escapes, whitespace, Unicode, punctuation-spanning tokens and invalid continuations. Compare decoded complete outputs with an independent parser and check tokenizer/model revisions. Stateful matching must terminate under the engine's configured stop contract; accepting a prefix does not establish a complete object or a true field value.

The XGrammar workflow binds compilation to tokenizer information and documents the distinction between tokenizer vocabulary size and model logit width. Its concrete bitset representation is an implementation detail, not the definition of grammar matching. The lesson is that reusable structure and admissible token IDs must share a representation contract.

**Check:** Can a schema be reused unchanged with a different tokenizer's precomputed masks? Not without recompilation or a documented compatible token representation.

## Sources

- <https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/start/workflow_of_xgrammar.md>
