---
id: llm-program-signature
title: "LLM Program Signature"
summary: "An LLM program signature declares a prompted module\u2019s named inputs, outputs and task meaning separately from its model-specific instructions and demonstrations."
type: concept
tags: [ml/llm/programming]
prereqs: [in-context-learning]
sources: [https://dspy.ai/current/getting-started/expanding-signatures/]
status: explained
created: 2026-12-01
updated: 2026-12-01
---

# LLM Program Signature

## Meaning

A signature states what a model-driven module receives and must return. It is a reusable interface, not a particular prompt sentence. For example, `question, passages -> answer, evidence_ids` names the information available to an answering module and the fields later code expects. An implementation can change wording or demonstrations without changing that interface.

## Mechanism

In [[in-context-learning]], instructions and examples condition a fixed model. A signature separates the intended transformation from those adjustable conditioning choices. Field names, descriptions and types can help an adapter construct a model request and parse its response. DSPy supports string signatures and richer class-based fields; exact validation and retry behavior depend on its adapter and configuration.

Composition then becomes explicit: a rewrite module returns a query, ordinary retrieval code returns passages, and an answer module consumes the question and passages. Preserve field identity and provenance through each handoff. An interface change, such as replacing a list of passages with one merged string, can invalidate a downstream module even when both values look like readable text.

Types and descriptions are different checks. A list of strings can be parsed successfully while every string names a nonexistent source. A signature is neither a universal constrained-decoding guarantee nor a correctness, authorization or truth guarantee. Validate shape at the program boundary and meaning against the task’s independent evidence.

## One example

An invented document answerer receives two passages with IDs `p1` and `p2`. It returns a grammatical answer and `evidence_ids=["p9"]`. The response may satisfy the declared string/list types, but fails the application rule that cited IDs must exist and support the claim. Reject or repair that handoff rather than treating successful parsing as successful answering. Retain the original allowed passages so verification can inspect the association.

## Validation and check

Exercise missing inputs, empty collections, unsupported types, truncation, parser errors and semantically wrong but well-shaped values. Compare alternative instructions while keeping the signature and evaluator fixed. Record module, model, adapter and prompt versions. Is a better-named field guaranteed to improve every model? No: naming is a testable conditioning choice, while the interface remains an application contract.
