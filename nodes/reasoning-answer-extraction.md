---
id: reasoning-answer-extraction
title: "Reasoning and Final-Answer Extraction"
summary: "Reasoning and final-answer extraction defines which provider-supported response fields enter a task validator, preserving malformed and truncated cases instead of hiding them with ad hoc string surgery."
type: concept
tags: [ml/llm/interfaces]
prereqs: [structured-output, termination-aware-evaluation]
sources: [https://qwen.readthedocs.io/en/latest/inference/transformers.html]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Reasoning and Final-Answer Extraction

## Meaning

A generated response can contain intermediate reasoning, tool proposals, final text and completion metadata. A validator needs a declared answer surface. Reasoning/final-answer extraction is that interface contract, not a method for making the underlying answer correct. Different models and providers may expose different channels or tagged text.

## Mechanism

Prefer documented separate final-answer fields. If a model emits tagged text, bind parsing to its specific template and supported mode, define missing or repeated delimiters, and retain the original completion for diagnostics under appropriate privacy controls. [[structured-output]] validates an intended output shape; it cannot decide which arbitrary substring was meant to be the answer. [[termination-aware-evaluation]] keeps extraction and generation completion from collapsing into one score.

Use the same extraction contract when computing training rewards and held-out scores. Otherwise a policy may be trained to satisfy one surface and judged on another. A mode-control directive is model-specific configuration, not a universal token; record the actual template and model revision. Suppressing a reasoning channel may change behavior and cost and needs separate evaluation.

## One example

Suppose a fictional tagged response is `<think>consider amount 17</think>{"amount":19}`. A supported parser may extract the final object, while a regex taking the last integer returns 19 without even checking that an object exists. On `<think>consider amount 17</think>sorry`, that same regex returns 17 and can fabricate a successful extraction from the reasoning. Blindly splitting on a delimiter also needs a policy for a delimiter embedded inside a quoted final string.

Keep cases for absent tags, empty final output, escaped delimiters, repeated tags, tool calls, refusal and truncation. Explicitly reject unsupported layouts rather than silently recovering a convenient number. A parse failure can be counted separately from semantic wrongness while still failing the task acceptance rule.

## Check your understanding

Can stripping everything before the last closing tag establish reliable structured output across providers? No. It is a string rule with assumptions; the provider contract, valid completion state, schema and task values still need checks.

## Prerequisites

- [[structured-output]]
- [[termination-aware-evaluation]]

## Sources

- <https://qwen.readthedocs.io/en/latest/inference/transformers.html>
