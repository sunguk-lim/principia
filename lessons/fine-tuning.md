# Fine-tuning

## Meaning

Fine-tuning continues weight training from an already learned neural network to adapt its behavior to new data. Full fine-tuning changes all trainable weights; parameter-efficient variants update selected components. Neither scope determines the training objective by itself.

## Mechanism

[[gradient-descent]] changes parameters in response to a chosen task loss. In supervised autoregressive adaptation, [[causal-language-model-training]] predicts desired response tokens from their given prefixes. The actual chat template and loss mask determine what is supervised. [[token-sequence-loss-weighting]] distinguishes equal-response and equal-token aggregation. Padding, user messages and system messages need explicit inclusion or exclusion rules; a readable request/response pair alone does not specify them.

Pretraining encourages continuation on a broad corpus. Instruction examples adapt continuation toward answers to requests. The same model still generates token by token, but its weights have changed. Merely placing demonstrations in a fixed model's prompt changes conditioning instead.

## One example

An invented receipt task supplies a request and target `{"total":12}`. Completion-only loss trains the target tokens rather than the user's receipt text. If the mask includes user tokens, or the target drops its final brace, the training task changes. Check rendered tokens and labels before launching a long run. Evaluate on new receipt layouts, not duplicates of training examples.

## Check your understanding

Does a lower supervised token loss guarantee schema-valid, correct invoices? No. Token likelihood, completed syntax and semantic values are different acceptance checks. SFT can improve formatting without forbidding every illegal continuation. Compare unchanged-model prompting, fine-tuning and supported constraints at matched budgets; inspect parse failures, wrong values and unrelated capability regressions. Generated teacher answers may supply targets, but their provenance and correctness still need review. An Instruct checkpoint name alone proves none of these properties.
