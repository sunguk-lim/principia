---
id: react-agent-loop
title: "ReAct Agent Loop"
summary: "A ReAct agent loop interleaves model-directed reasoning and external actions with returned observations so later decisions can respond to the environment."
type: concept
tags: [ml/agents]
prereqs: [agent-execution-harness]
sources: [https://react-lm.github.io/, https://arxiv.org/abs/2210.03629]
status: explained
created: 2026-11-30
updated: 2026-11-30
---

# ReAct Agent Loop

## Meaning

ReAct interleaves reasoning and acting: the model chooses a useful next action, the application obtains an environment observation, and that observation informs the next decision. The defining mechanism is this feedback loop, not merely appending a critique to an answer or giving a model a tool list. The original work demonstrates reasoning/action/observation trajectories; operational systems need not expose private internal reasoning to users.

## Mechanism

Begin with the objective and observations currently available. The model identifies an information need or action, and proposes a tool request. A [[tool-call-execution-contract]] validates and executes the request or returns an explicit failure. The model then chooses another action or a final answer using the new observation. Evidence can change the plan rather than merely decorating an answer already assumed correct.

An [[agent-execution-harness]] bounds calls, permissions, observation size and termination. A model's rationale cannot authorize a write, and retrieved text cannot grant the next tool call broader authority. Distinguish a search with no results from a failed search. If an external action's outcome is uncertain, reconcile it rather than repeatedly assuming it failed.

The ReAct authors compare reasoning-only and acting-only approaches in particular tasks. These experiments motivate the loop but do not guarantee improvement for every tool or model. Additional calls can introduce distracting evidence, unnecessary expense and repeated errors.

## One example

A fictional inventory task asks whether part P is available at a specified site. The model proposes a read of the site's inventory. The tool returns “available quantity 0, incoming quantity 8.” The next decision distinguishes present availability from future delivery rather than reporting eight available units. A follow-up may ask for an arrival date if that matters to the objective. If the tool instead times out, the observation supports neither zero nor eight.

## Check your understanding

Is an answer with several tool calls necessarily grounded? No. Each observation must support the relevant claim, and the final answer can still misread it. Use [[measurement]] to compare reason-only, action-only and interleaved systems under matched budgets. Check task success, unsupported conclusions, invalid calls, recovery and cost. Repeating the same unsuccessful action without new evidence is a failure mode of the loop, not evidence of persistence or learning.

## Prerequisites

- [[agent-execution-harness]]

## Sources

- <https://react-lm.github.io/>
- <https://arxiv.org/abs/2210.03629>
