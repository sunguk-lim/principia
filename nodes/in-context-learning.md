---
id: in-context-learning
title: "In-Context Learning"
summary: "In-context learning conditions a fixed language model on task instructions or demonstrations in its input rather than updating its weights for that task."
type: concept
tags: [ml/llm/reasoning]
prereqs: [causal-language-model-training, context-window, measurement, shannon-entropy]
sources: [https://arxiv.org/abs/2005.14165, https://aclanthology.org/2022.acl-long.556/]
status: explained
created: 2026-11-24
updated: 2026-12-22
---

# In-Context Learning

## Meaning

In-context learning changes a model's predictions through information in the current input. Examples can specify a task, label mapping or desired format without a task-time parameter update. This is different from retaining a new skill in the model's weights, and different from proving that a model inferred the intended rule.

## Mechanism

A model trained by [[causal-language-model-training]] predicts a continuation conditional on its prefix. Put task demonstrations in that prefix and then present a new input. The model can use their patterns when predicting the answer. Its parameters remain fixed during this inference call; any adaptation is represented in the computation conditioned on the input, not a separately optimized checkpoint.

The [[context-window]] bounds the demonstrations and evidence available. A later call without those examples need not reproduce their effect. Saving examples in an external store and retrieving them later is an application persistence mechanism, not automatic weight learning. Zero-shot, one-shot and few-shot name the number of task demonstrations; they do not guarantee a particular quality level.

## One example

For an invented formatting task, provide:

| Demonstration input | Desired output |
| --- | --- |
| red, blue | blue / red |
| cat, dog | dog / cat |

Then ask for the output for sun, moon. The intended answer is moon / sun. This checks a narrow order-and-separator rule. It does not show that the model learned a general sorting operation; the examples reversed order rather than sorted alphabetically. Test a new pair whose alphabetical order distinguishes these hypotheses, change the separator and reverse demonstration order.

## Validation and check

Use [[measurement]] to compare no examples, correct examples, shuffled labels and conflicting examples on held-out inputs. Control example selection, order, length and total context budget. Repeat across prompts and seeds, and check contamination or memorization where task novelty matters. More examples can improve coverage but also add distraction, cost and inconsistent instructions. A retrieved demonstration remains untrusted data under the application's authority policy.

Brown et al. evaluate few-shot tasks without gradient updates and discuss methodological limitations. Their results are evidence that the mechanism can be useful, not a universal claim that prompting matches fine-tuning or that every successful completion represents genuine rule induction.

**Check:** If a task demonstration is removed in a new request, must its effect persist? No. Persistence requires it to remain available through the input, memory or a separately trained model change.

## Prerequisites

- [[causal-language-model-training]]
- [[context-window]]
- [[measurement]]

## Sources

- <https://arxiv.org/abs/2005.14165>

## Demonstration order and label-free screening

Holding demonstrations fixed while changing their order can materially change a classifier. Lu et al. study this sensitivity and propose entropy statistics on an artificial development set to select permutations without extra annotated development examples. Their reported good permutations do not transfer reliably between models. Treat order as part of the versioned conditioning artifact and rerun validation when the model or prompt rendering changes; do not assume that adding examples eliminates sensitivity.

For a bounded screening procedure, sample a declared number of permutations and run each on the same representative unlabeled inputs. Record predicted-label counts and [[shannon-entropy]] of their aggregate distribution. A permutation predicting one label for almost everything can indicate collapse. With two labels, ten predictions split five/five have one bit of entropy, while ten/zero have zero. These counts do not reveal which predictions are correct: a confidently wrong balanced classifier can pass the screen.

A balanced prediction distribution is not a universal goal. If the actual deployment population is strongly imbalanced, rejecting every similarly imbalanced prediction pattern can select the wrong behavior. An independently justified expected class mixture can serve as another diagnostic, with uncertainty and shift checked explicitly. This prior-comparison caution is an application-level limitation of entropy screening, not a claim that the paper supplies production priors or a label-free accuracy oracle.

Keep several candidates when the screen cannot distinguish them. Obtain labeled outcomes before making accuracy claims, compare orderings and the baseline on held-out examples, and include minority-label errors and output-format failures. Model-generated probes can repeat model biases, while real unlabeled traffic may omit future rare cases. Document probe origin, permutation budget and model revision. Without labels, the accepted conclusion is that a particular degeneracy was not observed on the probe set—not that the chosen ordering is best.

- <https://aclanthology.org/2022.acl-long.556/>
