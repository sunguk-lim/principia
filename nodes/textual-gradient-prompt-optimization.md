---
id: textual-gradient-prompt-optimization
title: "Textual Gradient Prompt Optimization"
summary: "Textual-gradient prompt optimization propagates model-generated diagnostic feedback through a workflow to propose reusable prompt edits, without treating that feedback as a numerical derivative."
type: concept
tags: [ml/llm/programming]
prereqs: [prompt-program-optimization, agent-workflow-graph]
sources: [https://arxiv.org/abs/2501.16673, https://adalflow.sylph.ai/]
status: explained
created: 2026-12-04
updated: 2026-12-04
---

# Textual Gradient Prompt Optimization

## Meaning

A textual gradient is a model-generated diagnosis of how an instruction or other editable text might contribute to a task error. An optimizer uses that diagnosis to propose revised text, executes the resulting program and measures it again. The word gradient is an analogy: the feedback is not a mathematically exact derivative of discrete prompt strings.

## Mechanism

Within [[prompt-program-optimization]], identify editable text parameters separately from fixed tool code, metrics and final test data. Preserve an [[agent-workflow-graph]] of the actual execution, including repeated calls and intermediate outputs. A frozen backward language model receives task errors and bounded execution context, then proposes component-specific feedback. A text optimizer uses that feedback to create candidate instructions. Candidate execution and independent scoring, not feedback eloquence, determine acceptance.

LLM-AutoDiff describes this approach for multi-component and potentially cyclic workflows, including functional nodes. Time order matters: feedback for the second retrieval call should not silently assume its input was available at the first call. A parser or retriever can transmit diagnostic information without possessing an ordinary differentiable numeric mapping through its external operations.

## One example

An invented two-step program retrieves passages and extracts an invoice amount. The final answer wrongly returns a subtotal. A trace shows the correct payable-total passage was retrieved, so a backward diagnosis proposes clarifying the extraction instruction rather than changing search. Execute that candidate on the same selection tasks and an untouched final split. If another case lacked the total passage entirely, the same extraction edit would not solve its retrieval failure.

Keep the original trace, proposed edit and measured outcomes. A persuasive diagnosis can misattribute the error, and two simultaneous edits can hide which caused a change. Compare with score-only or random proposal baselines at matched program and model-call budgets.

## Boundaries and check

Separate proposal data, selection feedback and final evaluation. Protect graders and tool permissions from the editable prompt surface. Account for backward-engine calls, optimizer calls, candidate executions and deployed inference cost. Does a textual backward pass imply model weights were trained or that task score must improve? No. It proposes conditioning changes, and its generalization and cost need empirical evidence.

## Prerequisites

- [[prompt-program-optimization]]
- [[agent-workflow-graph]]

## Sources

- <https://arxiv.org/abs/2501.16673>
- <https://adalflow.sylph.ai/>
