---
id: agent-computer-interface
title: "Agent-Computer Interface"
summary: "An agent-computer interface defines the actions and observations through which a model perceives and changes a computing environment."
type: concept
tags: [ml/agents]
prereqs: [agent-execution-harness]
sources: [https://swe-agent.com/latest/background/aci/, https://arxiv.org/abs/2405.15793]
status: explained
created: 2026-11-30
updated: 2026-11-30
---

# Agent-Computer Interface

## Meaning

An agent-computer interface (ACI) is the model-facing set of environment actions and observation formats. It determines what an agent can ask for, what evidence comes back, and which errors are visible before the next decision. It is broader than a file-edit command: search, navigation, execution results and failure messages all participate. A human-friendly command is not automatically a useful agent interface.

## Mechanism

Start with the [[tool-call-execution-contract]]: a proposed action has arguments, application-owned execution and a correlated result. Specify the observation too. A file viewer can return a bounded window with current line numbers; a search tool can first return matching filenames rather than overwhelming the model with every match. Empty output needs an explicit interpretation so the model need not guess whether execution failed.

The [[agent-execution-harness]] enforces permissions and budgets; the ACI exposes those boundaries and outcomes in a usable form. Better descriptions cannot grant missing authority, and attractive output cannot establish that the underlying command ran. Return denied, stale, ambiguous and failed outcomes distinctly. Bound observation size while preserving enough evidence to choose the next action. Extra context can reduce uncertainty or bury the decisive line, depending on the task.

## One example

A search finds 40 files. Interface A returns every matching paragraph, consuming the available observation budget before the relevant filename appears. Interface B returns the 40 paths with a bounded count, then lets the agent inspect a chosen file and navigate nearby lines. B changes the decision sequence, not the model weights. It can still fail if its filename-only view hides the fact needed to choose a file, so provide an explicit next-step expansion path.

SWE-agent documents bounded file viewing, succinct search results and edit-time lint rejection as one researched ACI. Its reported window size is an experimental choice, not a universal optimum.

## Check your understanding

Does a cleaner tool name prove a better interface? No. Use [[measurement]] to compare the same model and tasks across interfaces, tracking completion, unintended effects, missing observations, repair steps and total cost. Hold tool authority fixed. Different observation or argument formats can interact with model training, so neither model size nor one successful example explains a regression by itself.

## Prerequisites

- [[agent-execution-harness]]

## Sources

- <https://swe-agent.com/latest/background/aci/>
- <https://arxiv.org/abs/2405.15793>
