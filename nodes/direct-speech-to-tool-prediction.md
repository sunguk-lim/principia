---
id: direct-speech-to-tool-prediction
title: Direct Speech-to-Tool Prediction
summary: Direct speech-to-tool prediction conditions a model on audio and current tool definitions to propose structured calls without requiring a transcript between recognition and action selection.
type: concept
tags: [ml/speech]
prereqs: [neural-network, tool-call-execution-contract, sequence-level-reliability]
sources: [https://github.com/neuphonic/neudecide]
status: explained
created: 2026-12-22
updated: 2026-12-22
---

# Direct Speech-to-Tool Prediction

## Meaning

Direct speech-to-tool prediction maps an utterance and the application's currently offered tool definitions to proposed function names and arguments. Unlike a speech-recognition-then-language-model cascade, it need not expose an intermediate transcript. This changes the learned interface, not the authority to execute an action.

## Mechanism

A speech encoder converts waveform samples into learned representations using a [[neural-network]]. A conditioning stage combines those representations with serialized tool names, descriptions and argument schemas. A decoder generates a structured proposal. Tool definitions supplied at inference can change the available choices without a weight update; this does not establish reliable handling of arbitrary unseen tools, names or argument types.

NeuDecide supplies a concrete primary implementation: its documented inference graphs encode audio, condition on the utterance and tool list, then generate output tokens using cached decoder state. Its input/output limits and serialization rules are implementation contracts, not universal properties of the mechanism. Truncated audio, schemas or output can omit a decisive instruction or action. Inspect warnings and reject incomplete decisions rather than treating a parseable prefix as full task completion.

The [[tool-call-execution-contract]] validates the actual tool, arguments, target and permission before any effect. Speech is user input, not proof of identity or approval. Background sound or an ambiguous utterance can produce a plausible call; voice-activity detection is not authorization. A no-action outcome and an explicit confirmation path should be tested, not assumed from model confidence.

## One example

An invented lamp controller offers only setBrightness with an integer percentage and no-action. For the utterance “set the lamp to thirty percent,” accept a proposal only after checking the target lamp, percentage range and caller authority. A proposal for thirteen percent has valid syntax but wrong meaning. A correct thirty-percent proposal still does not prove the lamp changed: inspect the device acknowledgment or observed state.

## Validation and check

Use [[sequence-level-reliability]] to score tool choice, every argument, refusal/no-action and observed effects separately. Compare with a transcript-based cascade on the same utterances, tools and action policy. Include noise, silence, accents, similar numbers, open-ended names, unsupported requests and tool-list changes. Measure complete-path latency, memory and false activations alongside exact-call accuracy; removing a transcript can reduce one interface cost while making errors harder to localize.

**Check:** Does replacing a tool schema teach the model a new physical capability? No. It changes conditioning; the application must implement the tool and validate both model behavior and execution authority.

## Sources

- <https://github.com/neuphonic/neudecide>
