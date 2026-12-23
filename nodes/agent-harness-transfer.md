---
id: agent-harness-transfer
title: Agent Harness Transfer
summary: Agent harness transfer tests behavioral compatibility when either a model or its surrounding prompts, tools, observations and runtime controls change.
type: concept
tags: [ml/agents]
prereqs: [agent-execution-harness, tool-call-execution-contract, measurement]
sources: [https://docs.langchain.com/oss/python/langchain/overview, https://docs.langchain.com/oss/python/langgraph/overview, https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm, https://docs.vllm.ai/en/v0.32.0/features/tool_calling/]
status: explained
created: 2026-10-08
updated: 2026-12-24
---

# Agent Harness Transfer

## Summary

A model trained on agent trajectories learns conditional behavior under a particular [[agent-execution-harness]], not a harness-independent task policy by definition. The surrounding prompt, tool names and argument schemas, observation encoding, action space, and stop conventions are part of its input/output distribution. Moving the same weights to a different runtime is therefore a transfer test. The inverse test changes the model beneath a retained runtime.

## Grounded explanation

A [[tool-call-execution-contract]] defines how a proposed action becomes an executable call and how its result returns. LangChain's official overview describes an agent as a model plus a harness of prompts, tools, and middleware; LangGraph documents stateful orchestration as a separate layer. Those are interface facts, not evidence for a universal transfer failure rate.

Consider a training trace where the model calls `edit_file(path, patch)` and receives a line-numbered diff. A target harness might offer `apply_patch(diff)` and return a structured JSON error. Even if both solve the same coding task, the first generated call can be invalid, and the next observation can fall outside the training examples. Teacher-forced next-action loss on the original traces does not test recovery after such a mismatch.

Represent a trajectory with explicit task state, observation type, allowed-action schema, action arguments, result, and effect evidence. An intermediate representation can reduce conversion work, but it cannot erase semantic differences: two tools with similar names may have different permissions or side effects. Validate every adapter against real execution contracts. Alternatives include prompt/schema adapters, retraining on diverse harnesses, or retaining the original harness. More varied data costs annotation and may not help when target tools are genuinely different.

Hold task instances and weights fixed while varying one harness feature at a time, then test on a harness excluded from training. Measure schema-valid calls, task completion, invalid actions, recovery after unfamiliar observations, cost, and safety violations with [[measurement]]. Compare against the original harness and a simple adapter baseline. Distinguish model generalization from a stronger target harness's own error handling; no single-source newsletter claim establishes the size or cause of a transfer gap.

## Swapping the model under an evolved harness

Transfer can also run in the other direction: keep a harness artifact while replacing its model. A prompt, retry rule or completion check optimized for one model may interact differently with another model's tool calling, observation handling or stopping behavior. An unchanged schema is not evidence that the behavioral contract still holds. Distinguish portable invariants, such as verified effect completion, from model-specific heuristics added during optimization.

For an invented comparison, model X scores 80 tasks with the original harness and 90 with an evolved version. Model Y scores 85 with the original and 75 with that evolved version. The edit helps X but harms Y; inheriting the 90-task result would hide the interaction. Run both harness versions with each model on the same independent cases before attributing a difference to the harness or model alone. Include schema-valid actions, verified outcomes, premature stopping, loops, permission failures and total cost.

Preserve the exact edit, targeted failure, pre-test prediction, observed fixes and regressions, model and benchmark version. That provenance can help a new optimizer decide what to retest, but it cannot make an old result current. Reject changes that weaken the acceptance oracle or remove an invariant simply to improve the score. Primary harness documentation establishes the runtime boundary; the crossed comparison and record fields here are independent evaluation design, not a claim to reproduce a particular transfer study.


## Changing the objective without keeping every optimization

A different objective can invalidate an evolved harness even when the model and tool schemas do not change. Separate general mechanisms, such as resource validation and bounded recovery, from task-specific scoring shortcuts, stopping rules, ranking preferences and retained plans. Neither accumulated optimization effort nor an unchanged interface establishes that every component still helps. Negative transfer here means worse measured new-objective behavior than the declared baseline after carrying over earlier optimizations; it is not proof that past optimization was useless.

For an invented example, retain one model and compare two harness components: clearer tool errors and an aggressive early-stop rule. On 100 independent new-goal tasks, a clean baseline completes 60, errors-only completes 75, stop-only completes 50 and both complete 58. Carrying everything is worse than baseline even though one component transfers well. Adding the stop rule changes success by minus 10 points without the error improvement and minus 17 with it. These crossed results expose an interaction, not merely two isolated component scores.

Evaluate full carryover, a clean baseline and selective carryover on the same new-goal cases, budgets and acceptance rules. Small component sets permit testing every combination; larger staged ablations must state which interactions were not tested. Freeze non-negotiable permissions and effect checks outside the optimizer. Reevaluate old-goal memory separately from tools: a correct historical plan need not be current guidance. Record exact component versions, assumptions, new-goal outcomes and regressions before promoting a selected harness. The factorial logic is grounded in the NIST design reference; these numbers and the selective-transfer procedure are independent examples, not a reported study.

## Model-specific tool-call rendering and parsing

A tool schema describes an application interface, not the model's textual representation of that interface. The server may render tool definitions through the model's chat template and translate generated tokens into structured calls using a compatible parser. For example, vLLM documents that automatic tool selection requires a configured parser, with model-specific chat templates and distinct constraints for forced versus automatic choice. Some malformed calls may be lost during parsing.

On model migration, record model and tokenizer/template revisions, server and parser versions, and the tool-choice/streaming configuration. Use synthetic goldens for prompt rendering and raw-output parsing independently, then a canary whose acceptance criterion includes a structured call, schema-valid arguments, a permitted dispatch, and an observed tool result. A response that looks like a call in plain content but has no structured call is a diagnostic signal: distinguish incompatible formatting, generation, parsing, validation, and harness termination. It is not proof that the model chose the right action or that a tool ran. Test malformed and interrupted output as well as successful calls; do not dispatch unvalidated raw text to make the canary pass.

## Sources

- [LangChain overview](https://docs.langchain.com/oss/python/langchain/overview): identifies the agent harness's prompt, tools, and middleware.
- [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview): documents stateful orchestration as a runtime concern.

- <https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm>

- [vLLM tool calling (v0.32.0)](https://docs.vllm.ai/en/v0.32.0/features/tool_calling/): version-specific parser, chat template and tool-choice contracts.
