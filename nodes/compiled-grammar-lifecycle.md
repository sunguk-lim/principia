---
id: compiled-grammar-lifecycle
title: "Compiled Grammar Lifecycle"
summary: "A compiled grammar lifecycle shares tokenizer-bound immutable grammar artifacts while isolating each active sequence's mutable matching state."
type: concept
tags: [ml/llm/inference]
prereqs: [tokenizer-aware-grammar-matching]
sources: [https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/using_xgrammar/engine_integration.md, https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/start/workflow_of_xgrammar.md]
status: explained
created: 2026-12-08
updated: 2026-12-08
---

# Compiled Grammar Lifecycle

## Meaning

Repeated requests may use the same output schema while generating different prefixes. **Compiled grammar reuse** avoids rebuilding common constraint machinery without making those requests share their changing parser position. The important distinction is artifact lifetime versus sequence lifetime.

## Mechanism

[[tokenizer-aware-grammar-matching]] binds grammar processing to the actual vocabulary. Compile reusable structure once for the appropriate tokenizer/model configuration and keep the compiler alive long enough to preserve its cache. The compiled artifact can serve many sequences using that grammar. Each sequence still owns a matcher whose state advances only with that sequence's accepted tokens.

For invented requests A and B, the schema allows either an integer field or a completed object delimiter at the appropriate position. A has just emitted the field name and needs a value; B has already emitted its value and needs the closing delimiter. Both can consult the same compiled grammar, but applying B's matcher state to A would permit the wrong next token. Sharing immutable preprocessing is safe only because stateful progress remains separate.

Key reuse by the actual compilation contract: grammar source, tokenizer/vocabulary, supported semantics and implementation version. XGrammar's compiler is bound to tokenizer information and caches its source input. Application-level caches spanning models or process versions must preserve those boundaries rather than assuming a schema string alone identifies an interchangeable compiled object.

## Operations and validation

Compilation can run away from the main engine loop and, where dependencies allow, overlap prompt processing. Define a bounded queue and memory policy: many unique schemas can consume more preprocessing and cache capacity than repeated ones. Release completed matcher state; resetting it for reuse must remove every sequence-specific position and stopping state. Concurrent batching must preserve the mapping between request, matcher and score row.

Compare cold-schema preparation with warm-cache requests, then separately measure token-generation latency. Test two different prefixes under one schema, cancellation, batch reordering, resets, changed tokenizers and cache eviction. A faster warm request does not prove that cold compilation is absent, and a compilation cache is not a response cache.

**Check:** Can a whole matcher be shared because two requests use the same schema? No. They may share the compiled structure while requiring different legal continuations.

## Sources

- <https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/using_xgrammar/engine_integration.md>
- <https://raw.githubusercontent.com/mlc-ai/xgrammar/main/docs/start/workflow_of_xgrammar.md>
