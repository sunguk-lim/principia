---
id: fine-tuning
title: Fine-tuning
summary: Fine-tuning continues training an already-trained model on new data so it adapts to a specific task.
type: concept
tags: [ml/deep-learning]
prereqs: [gradient-descent, neural-network, causal-language-model-training, token-sequence-loss-weighting]
sources: [https://arxiv.org/abs/2210.11416, https://huggingface.co/docs/transformers/main/en/chat_templating, https://huggingface.co/docs/trl/sft_trainer]
status: explained
created: 2026-06-18
updated: 2026-12-04
---

# Fine-tuning

## Summary

**Fine-tuning** continues training an already-trained model on new data so it
adapts to a specific task.

## Grounded explanation

Start from a [[neural-network]] whose weights were already learned on a large
general corpus (pretraining). Then run more [[gradient-descent]] steps on
task-specific data, updating the weights. Let theta denote the learned weights, eta a positive step size and L_task the task loss:

$$\theta \leftarrow \theta - \eta\,\nabla \mathcal{L}_{\text{task}}(\theta)$$

*Full* fine-tuning updates **all** the trainable weights. Parameter-efficient alternatives freeze most weights and train a smaller adaptation. This can reduce trainable state but does not eliminate activation, optimizer, data or runtime costs, nor guarantee equal quality.

## Base continuation versus instruction adaptation

A base causal language model learns to continue token sequences. Supervised instruction adaptation continues weight training on examples pairing requests with desired responses. The inference operation is still continuation, but the training distribution now teaches how to render an answer rather than merely continue the request. Instructions are training data in this setting, not a separate decoding primitive.

For an invented training pair, the request is “Rewrite this greeting politely: hey” and the target response is “Hello.” Training encourages the target response under the rendered prompt; a held-out request must test whether that behavior generalizes. A model that simply continues the wording of the request has not fulfilled the task even if its continuation is fluent. Conversely, an instruction label does not guarantee factuality, safety or every requested output format.

Training objective, parameter-update scope and input rendering are separate choices. Full or partial parameter updates can both adapt instruction behavior. A checkpoint's suffix is a naming convention, not proof of its training data; inspect its documentation and use its expected chat template. Compare matched held-out requests for task completion, formatting and capability retention. FLAN's primary experiments establish instruction adaptation as a useful method on evaluated tasks, not universal superiority of every checkpoint named Instruct.

## Supervised continuation objective and masks

For autoregressive supervised fine-tuning (SFT), examples supply desired continuations conditioned on inputs. [[causal-language-model-training]] provides next-token prediction from the target prefix: the previous target tokens are supplied during training rather than sampled from the policy. Model weights change; placing the same examples only in a fixed model's prompt is a different adaptation mechanism.

Render the dataset with the actual tokenizer and chat template, then inspect which tokens contribute to loss. [[token-sequence-loss-weighting]] separates equal-response and equal-token averaging. Completion-only or assistant-only masks can exclude user and system tokens; padding has a separate ignore rule. Including all conversation text, only assistant turns or only a final completion teaches different distributions even when the readable examples look identical.

For an invented receipt, the request supplies a total and the target is `{"total":12}`. Completion-only supervision trains its target tokens without rewarding reproduction of the user's receipt. A mask accidentally covering user tokens changes the objective; dropping the closing brace from labels teaches an incomplete target. Inspect rendered tokens, labels and masks before a large run. Keep train/selection/final-test boundaries and evaluate new receipt layouts rather than duplicates of the training template.

Token likelihood and whole-output validity are different metrics, but that difference does not establish a universal SFT ceiling. SFT can improve formatting without making structurally invalid continuations impossible. Compare prompting, SFT, reward-based adaptation and supported constrained decoding under declared data, compute and acceptance contracts. Score parse validity, schema validity, correct field values and broader capability retention separately; one legal but wrong amount is still an extraction error. Teacher-generated targets are also supervision, with provenance and correctness obligations rather than a requirement for manual annotation.

## Prerequisites

- [[gradient-descent]]
- [[neural-network]]
- [[causal-language-model-training]]
- [[token-sequence-loss-weighting]]

## Sources

- <https://arxiv.org/abs/2210.11416>
- <https://huggingface.co/docs/transformers/main/en/chat_templating>

- <https://huggingface.co/docs/trl/sft_trainer>
