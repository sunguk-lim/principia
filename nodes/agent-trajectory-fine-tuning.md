---
id: agent-trajectory-fine-tuning
title: "Agent Trajectory Fine-Tuning"
summary: "Agent trajectory fine-tuning imitates validated next actions from the information available at each interaction step, transferring procedural behavior without turning tool observations into policy authority."
type: concept
tags: [ml/agents]
prereqs: [fine-tuning, causal-language-model-training, tool-call-execution-contract, temporal-data-leakage]
sources: [https://developers.openai.com/api/docs/guides/supervised-fine-tuning, https://huggingface.co/docs/trl/sft_trainer, https://arxiv.org/abs/2306.06070, https://arxiv.org/abs/2307.13854, https://proceedings.mlr.press/v15/ross11a.html]
status: explained
created: 2026-11-25
updated: 2026-12-31
---

# Agent Trajectory Fine-Tuning

## Meaning

A trajectory is an ordered episode of available information, proposed actions and observed results. **Trajectory fine-tuning** converts curated episodes into examples of what the model should propose next. The objective is procedural behavior: selecting tools, constructing arguments, sequencing work and responding to failures. It is not merely copying a final answer or memorizing every document encountered during an episode.

## Mechanism

[[fine-tuning]] updates a pretrained model using task demonstrations. At each decision, serialize the permitted task, earlier actions and observations, and current tool definitions as the input prefix. The approved next assistant action is the target. Under [[causal-language-model-training]], score only designated assistant target tokens when that is the training contract; tool results can be conditioning context without being outputs the model is trained to fabricate. Preserve call identifiers, message order and schema versions. A loss mask selects training targets; an attention mask separately controls what positions can read.

The boundary established by [[temporal-data-leakage]] is essential. An action at step two cannot use a result first observed at step three. Splitting one episode into many prefixes does not produce independent tasks: keep related episodes, templates and near-duplicates together when constructing train and test splits. Generated demonstrations need an acceptance policy just as human demonstrations do.

The [[tool-call-execution-contract]] still applies after training. A well-formed call can be unauthorized or wrong. Execution code must validate identity, arguments and effects; imitation does not grant permissions. Demonstrations should distinguish a successful response, an independently verified task outcome and an unknown outcome after interruption. Do not teach unsafe retries just because the final episode eventually succeeded.

## Capture observations at the action boundary

For a browser demonstration, record the observation the deployed policy could receive immediately before each target action. A clicked coordinate is ambiguous if the layout, viewport or element changes; bind the action to a stable semantic target or observation-scoped element identifier, keep the time and action schema, and store the minimum permitted evidence needed to validate that mapping. A demonstration whose choice depends on a color cue cannot train an accessibility-tree-only policy as though that cue were in its observation. Check alignment and supported information before converting a trace into a training prefix; redact unnecessary sensitive data at capture time.

A full browser or VM snapshot does not capture every external service's state. Replay against authorized, reproducible fixtures or mocked remote effects where appropriate, and mark external-state mismatches explicitly. Mind2Web supplies real web action sequences and element-oriented observations; WebArena illustrates reproducible functional websites. These support the distinction between action grounding and environment replay, not an assurance that live sites remain unchanged.

## One example

In an invented scheduling sandbox, the observed prefix says slot A is unavailable and slot B is free. The approved action proposes reserving B. A second example ends earlier, before the availability query; its target is the query, not the reservation. Supplying the future availability result to that earlier example would train a different, leaked task.

Include a recovery episode in which a reservation returns an unknown outcome. Its approved continuation checks reservation status before proposing another write. Blindly repeating the write would be an invalid demonstration even if duplicate suppression happened to hide the mistake in one run.

## Boundaries and validation

Behavioral imitation observes demonstrated states. A small earlier error may expose the deployed model to states absent from those demonstrations. Retain adjudicated recovery and refusal cases, and evaluate complete closed-loop episodes rather than only next-action token accuracy. Successful traces alone can overrepresent easy tasks; failed traces require corrected targets or explicit failure labels, not indiscriminate copying.

Compare prompting, a fixed workflow and the tuned model on held-out task families using the same tools and initial state. Measure verified completion, unauthorized effects, argument validity, recovery, total cost and broader capability retention. Tool-schema drift and changed business rules require revalidation. The primary SFT documentation grounds demonstration-based training and tool-call examples, not a guarantee that one training run will generalize to a new workflow.

## Policy-induced state distribution

The learner's executed actions change the states it sees next. An offline synthetic plan can suggest useful procedures but cannot certify the current page observation, environment transition or terminal outcome. This is a particular source of distribution shift: expert demonstrations and learner rollouts need not visit the same states. Ross, Gordon and Bagnell's DAgger method tackles sequential imitation by collecting expert-labeled decisions on states visited by the evolving learner. In a tool agent, analogous collection requires an authorized safe environment and adjudicated recovery labels, not blindly imitating the learner's errors or executing unapproved actions.

As an illustrative independence model, if each of n indispensable decisions succeeds with identical probability p, and failures cannot be repaired, all-correct success is p^n. For p=0.97 this is about 86% at five steps and 54% at twenty. Real decisions are correlated, lengths vary, and agents can recover, so this is not an estimator for production success. Measure actual closed-loop completion across task-length and failure-state slices, replay a representative sample against reproducible permitted fixtures, and allocate scarce execution budget to high-impact uncertain states and validated corrective actions. Retain a held-out distribution and evaluate against identical authority constraints.

## Check your understanding

If a trace ends successfully, is every earlier action a good training target? No. An unsafe, redundant or hindsight-dependent action can occur inside a successful episode.

## Sources

- <https://developers.openai.com/api/docs/guides/supervised-fine-tuning>
- <https://huggingface.co/docs/trl/sft_trainer>
- <https://arxiv.org/abs/2306.06070>
- <https://arxiv.org/abs/2307.13854>
- [Ross, Gordon and Bagnell (2011)](https://proceedings.mlr.press/v15/ross11a.html): dataset aggregation under learner-induced states.
